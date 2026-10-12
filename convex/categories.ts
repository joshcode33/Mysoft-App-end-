import { mutation, query } from "./_generated/server";
import { ConvexError, v } from "convex/values";
import { requirePermission } from "./lib/auth";
import { logAudit } from "./lib/audit";
import { assertSlug, clampText } from "./lib/validation";

export const list = query({
  args: {},
  handler: async (ctx) => {
    const rows = await ctx.db.query("categories").take(200);
    return rows.sort((a, b) => a.name.localeCompare(b.name, "fr"));
  },
});

export const create = mutation({
  args: { name: v.string(), slug: v.string() },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "content.write");
    const name = clampText("Nom", args.name, 2, 60);
    const slug = assertSlug(args.slug);
    const clash = await ctx.db
      .query("categories")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .unique();
    if (clash) throw new ConvexError("Cette catégorie existe déjà.");
    const id = await ctx.db.insert("categories", { name, slug });
    await logAudit(ctx, actor, "category.create", "categories", id, name);
    return id;
  },
});

export const remove = mutation({
  args: { id: v.id("categories") },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "content.delete");
    const cat = await ctx.db.get(args.id);
    if (cat === null) throw new ConvexError("Catégorie introuvable.");
    // Retire la catégorie des articles qui l'utilisent (pas de référence cassée).
    const articles = await ctx.db.query("articles").take(1000);
    for (const a of articles) {
      if (a.categoryIds.includes(args.id)) {
        await ctx.db.patch(a._id, { categoryIds: a.categoryIds.filter((c) => c !== args.id) });
      }
    }
    await ctx.db.delete(args.id);
    await logAudit(ctx, actor, "category.delete", "categories", args.id, cat.name);
    return null;
  },
});
