import { query } from "./_generated/server";
import type { QueryCtx } from "./_generated/server";
import { requireUser } from "./lib/auth";
import { hasPermission } from "./lib/permissions";

const CAP = 2000; // plafond de comptage : au-delà on affiche « 2000+ »

async function countUpTo(rows: Promise<unknown[]>) {
  const found = await rows;
  return { value: Math.min(found.length, CAP), capped: found.length > CAP };
}

async function countContacts(ctx: QueryCtx, status: "new" | "in_progress" | "completed" | "archived") {
  return countUpTo(
    ctx.db
      .query("contacts")
      .withIndex("by_status_createdAt", (q) => q.eq("status", status))
      .take(CAP + 1),
  );
}

/** Statistiques calculées sur les données réelles, selon les droits de l'appelant. */
export const dashboard = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);

    const contacts = hasPermission(user.role, "stats.contacts")
      ? {
          new: await countContacts(ctx, "new"),
          in_progress: await countContacts(ctx, "in_progress"),
          completed: await countContacts(ctx, "completed"),
          archived: await countContacts(ctx, "archived"),
        }
      : null;

    const content = hasPermission(user.role, "stats.content")
      ? {
          publishedArticles: await countUpTo(
            ctx.db
              .query("articles")
              .withIndex("by_status_updatedAt", (q) => q.eq("status", "published"))
              .take(CAP + 1),
          ),
          draftArticles: await countUpTo(
            ctx.db
              .query("articles")
              .withIndex("by_status_updatedAt", (q) => q.eq("status", "draft"))
              .take(CAP + 1),
          ),
          publishedProjects: await countUpTo(
            ctx.db
              .query("projects")
              .withIndex("by_published_order", (q) => q.eq("published", true))
              .take(CAP + 1),
          ),
          publishedServices: await countUpTo(
            ctx.db
              .query("services")
              .withIndex("by_published_order", (q) => q.eq("published", true))
              .take(CAP + 1),
          ),
        }
      : null;

    let recent: Array<{ _id: string; action: string; summary?: string; at: number }> | null = null;
    if (hasPermission(user.role, "audit.read")) {
      const rows = await ctx.db.query("auditLogs").withIndex("by_at").order("desc").take(8);
      recent = rows.map((r) => ({ _id: r._id, action: r.action, summary: r.summary, at: r.at }));
    }

    return { contacts, content, recent };
  },
});
