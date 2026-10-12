import { mutation, query } from "./_generated/server";
import { ConvexError, v } from "convex/values";
import { requirePermission } from "./lib/auth";
import { logAudit } from "./lib/audit";
import { consumeRateLimit } from "./lib/rateLimit";
import { clampText, isValidEmail } from "./lib/validation";

const HOUR = 60 * 60 * 1000;

/**
 * Inscription publique. Réponse identique que l'adresse soit déjà inscrite ou non
 * (on ne révèle pas qui est abonné). Anti-spam : champ piège + limites par adresse et globale.
 * NB : aucun e-mail de confirmation n'est envoyé (pas de fournisseur configuré).
 */
export const subscribe = mutation({
  args: { email: v.string(), website: v.optional(v.string()) },
  handler: async (ctx, args) => {
    if (args.website !== undefined && args.website.trim() !== "") return null; // robot

    const email = clampText("E-mail", args.email, 1, 254).toLowerCase();
    if (!isValidEmail(email)) throw new ConvexError("L'adresse e-mail n'est pas valide.");

    const okEmail = await consumeRateLimit(ctx, `newsletter:email:${email}`, 3, HOUR);
    const okGlobal = await consumeRateLimit(ctx, "newsletter:global", 100, HOUR);
    if (!okEmail || !okGlobal) {
      throw new ConvexError("Trop de tentatives. Veuillez réessayer plus tard.");
    }

    const now = Date.now();
    const existing = await ctx.db
      .query("newsletterSubscribers")
      .withIndex("by_email", (q) => q.eq("email", email))
      .unique();
    if (existing === null) {
      await ctx.db.insert("newsletterSubscribers", {
        email,
        status: "subscribed",
        createdAt: now,
        updatedAt: now,
      });
    } else if (existing.status !== "subscribed") {
      await ctx.db.patch(existing._id, { status: "subscribed", updatedAt: now });
    }
    return null;
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requirePermission(ctx, "contacts.read");
    const rows = await ctx.db
      .query("newsletterSubscribers")
      .withIndex("by_createdAt")
      .order("desc")
      .take(1000);
    return rows;
  },
});

export const setStatus = mutation({
  args: {
    id: v.id("newsletterSubscribers"),
    status: v.union(v.literal("subscribed"), v.literal("unsubscribed")),
  },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "contacts.write");
    const row = await ctx.db.get(args.id);
    if (row === null) throw new ConvexError("Abonné introuvable.");
    await ctx.db.patch(args.id, { status: args.status, updatedAt: Date.now() });
    await logAudit(ctx, actor, "newsletter.status", "newsletterSubscribers", args.id, args.status);
    return null;
  },
});

export const remove = mutation({
  args: { id: v.id("newsletterSubscribers") },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "contacts.delete");
    const row = await ctx.db.get(args.id);
    if (row === null) throw new ConvexError("Abonné introuvable.");
    await ctx.db.delete(args.id);
    await logAudit(ctx, actor, "newsletter.delete", "newsletterSubscribers", args.id);
    return null;
  },
});
