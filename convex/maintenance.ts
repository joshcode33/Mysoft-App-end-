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
    return { orphans, expired };
  },
});
