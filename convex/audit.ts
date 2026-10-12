import { query } from "./_generated/server";
import { paginationOptsValidator } from "convex/server";
import { requirePermission } from "./lib/auth";

export const list = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    await requirePermission(ctx, "audit.read");
    const result = await ctx.db
      .query("auditLogs")
      .withIndex("by_at")
      .order("desc")
      .paginate(args.paginationOpts);
    const names = new Map<string, string>();
    const page = await Promise.all(
      result.page.map(async (row) => {
        let actorName: string | undefined;
        if (row.actorId) {
          if (!names.has(row.actorId)) {
            const u = await ctx.db.get(row.actorId);
            names.set(row.actorId, u?.name ?? u?.email ?? "Utilisateur");
          }
          actorName = names.get(row.actorId);
        }
        return { ...row, actorName };
      }),
    );
    return { ...result, page };
  },
});
