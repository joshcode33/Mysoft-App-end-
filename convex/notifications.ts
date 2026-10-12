import { internalAction, internalMutation, internalQuery } from "./_generated/server";
import { internal } from "./_generated/api";
import { v } from "convex/values";

const MAX_ATTEMPTS = 3;

/**
 * Envoi d'e-mail via Resend, UNIQUEMENT si ces variables existent sur le
 * déploiement Convex : RESEND_API_KEY, NOTIFY_FROM_EMAIL, NOTIFY_TO_EMAIL.
 * Sinon la notification est journalisée "skipped" (aucun faux succès).
 */
export const send = internalAction({
  args: {
    kind: v.string(),
    key: v.string(),
    subject: v.string(),
    text: v.string(),
    attempt: v.number(),
  },
  handler: async (ctx, args): Promise<null> => {
    const alreadySent: boolean = await ctx.runQuery(internal.notifications.isSent, {
      key: args.key,
    });
    if (alreadySent) return null; // anti-doublon

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.NOTIFY_FROM_EMAIL;
    const to = process.env.NOTIFY_TO_EMAIL;
    if (!apiKey || !from || !to) {
      await ctx.runMutation(internal.notifications.record, {
        key: args.key,
        kind: args.kind,
        status: "skipped",
        attempts: args.attempt,
        error: "Fournisseur d'e-mail non configuré.",
      });
      return null;
    }

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": args.key.slice(0, 250),
        },
        body: JSON.stringify({
          from,
          to: to.split(",").map((s) => s.trim()).filter(Boolean),
          subject: args.subject.slice(0, 200),
          text: args.text.slice(0, 10000),
        }),
      });
      if (!response.ok) throw new Error(`Réponse HTTP ${response.status}`);
      await ctx.runMutation(internal.notifications.record, {
        key: args.key,
        kind: args.kind,
        status: "sent",
        attempts: args.attempt,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erreur inconnue";
      await ctx.runMutation(internal.notifications.record, {
        key: args.key,
        kind: args.kind,
        status: "failed",
        attempts: args.attempt,
        error: message.slice(0, 200), // jamais de clé API dans le journal
      });
      if (args.attempt < MAX_ATTEMPTS) {
        await ctx.scheduler.runAfter(args.attempt * 60_000, internal.notifications.send, {
          ...args,
          attempt: args.attempt + 1,
        });
      }
    }
    return null;
  },
});

export const isSent = internalQuery({
  args: { key: v.string() },
  handler: async (ctx, args): Promise<boolean> => {
    const row = await ctx.db
      .query("notificationLogs")
      .withIndex("by_key", (q) => q.eq("key", args.key))
      .unique();
    return row !== null && row.status === "sent";
  },
});

export const record = internalMutation({
  args: {
    key: v.string(),
    kind: v.string(),
    status: v.union(v.literal("sent"), v.literal("failed"), v.literal("skipped")),
    attempts: v.number(),
    error: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const row = await ctx.db
      .query("notificationLogs")
      .withIndex("by_key", (q) => q.eq("key", args.key))
      .unique();
    if (row === null) {
      await ctx.db.insert("notificationLogs", { ...args, createdAt: now, updatedAt: now });
    } else {
      await ctx.db.patch(row._id, {
        status: args.status,
        attempts: args.attempts,
        error: args.error,
        updatedAt: now,
      });
    }
    return null;
  },
});
