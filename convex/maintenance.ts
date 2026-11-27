import { internalMutation } from "./_generated/server";

const DAY = 24 * 60 * 60 * 1000;

/** Nettoyage horaire : fichiers envoyés mais jamais validés, anciens compteurs anti-spam. */
export const cleanup = internalMutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();

    const stored = await ctx.db.system.query("_storage").take(200);
    let orphans = 0;
    for (const file of stored) {
      if (now - file._creationTime < DAY) continue;
      const known = await ctx.db
        .query("files")
        .withIndex("by_storageId", (q) => q.eq("storageId", file._id))
        .unique();
      if (known === null) {
        await ctx.storage.delete(file._id);
        orphans++;
      }
    }

    const limits = await ctx.db.query("rateLimits").take(2000);
    let expired = 0;
    for (const row of limits) {
      if (now - row.windowStart > DAY) {
        await ctx.db.delete(row._id);
        expired++;
      }
    }
    let viewEventsRemoved = 0;
    const viewEvents = await ctx.db.query("articleViews").take(2000);
    for (const row of viewEvents) {
      if (now - row.lastViewedAt > 90 * DAY) {
        await ctx.db.delete(row._id);
        viewEventsRemoved++;
      }
    }
    let inactiveSessionsRemoved = 0;
    const activities = await ctx.db.query("adminActivity").take(2000);
    for (const row of activities) {
      if (now - row.lastActivityAt > DAY) {
        await ctx.db.delete(row._id);
        inactiveSessionsRemoved++;
      }
    }
    return { orphans, expired, viewEventsRemoved, inactiveSessionsRemoved };
  },
});

/** Migration rétrocompatible : initialise les compteurs sans écraser les valeurs existantes. */
export const backfillArticleDefaults = internalMutation({
  args: {},
  handler: async (ctx) => {
    const articles = await ctx.db.query("articles").take(5000);
    let updated = 0;
    for (const article of articles) {
      const patch: { views?: number } = {};
      if (article.views === undefined) patch.views = 0;
      if (Object.keys(patch).length > 0) {
        await ctx.db.patch(article._id, patch);
        updated++;
      }
    }
    return { updated };
  },
});
