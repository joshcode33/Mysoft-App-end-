import { mutation, query } from "./_generated/server";
import { ConvexError, v } from "convex/values";
import { requirePermission } from "./lib/auth";
import { logAudit } from "./lib/audit";
import { ALLOWED_SETTING_KEYS, assertSafeUrl, clampText } from "./lib/validation";

/** Paramètres publics du site (coordonnées, liens). Ne jamais y stocker de secret. */
export const getPublic = query({
  args: {},
  handler: async (ctx) => {
    const rows = await ctx.db.query("siteSettings").take(100);
    return Object.fromEntries(rows.map((r) => [r.key, r.value]));
  },
});

export const set = mutation({
  args: { key: v.string(), value: v.string() },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "settings.write");
    if (!(ALLOWED_SETTING_KEYS as readonly string[]).includes(args.key)) {
      throw new ConvexError("Paramètre inconnu.");
    }
    let value = args.value.trim();
    if (value.length > 500) throw new ConvexError("Valeur trop longue (500 caractères maximum).");
    if (/Url$/.test(args.key) && value !== "") value = assertSafeUrl(args.key, value);
    if (args.key === "contactEmail" && value !== "") value = clampText("E-mail", value, 3, 254);

    const row = await ctx.db
      .query("siteSettings")
      .withIndex("by_key", (q) => q.eq("key", args.key))
      .unique();
    if (value === "") {
      if (row) await ctx.db.delete(row._id);
    } else if (row) {
      await ctx.db.patch(row._id, { value });
    } else {
      await ctx.db.insert("siteSettings", { key: args.key, value });
    }
    await logAudit(ctx, actor, "settings.set", "siteSettings", args.key);
    return null;
  },
});
