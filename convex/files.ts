import { action, internalMutation, internalQuery, mutation } from "./_generated/server";
import { internal } from "./_generated/api";
import { ConvexError, v } from "convex/values";
import { requirePermission } from "./lib/auth";
import { logAudit } from "./lib/audit";
import { consumeRateLimit } from "./lib/rateLimit";
import { MAX_IMAGE_BYTES, detectImageType } from "./lib/validation";

/** Étape 1 : URL de téléversement (réservée aux rôles ayant « files.write »). */
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const actor = await requirePermission(ctx, "files.write");
    const ok = await consumeRateLimit(ctx, `upload:${actor._id}`, 60, 60 * 60 * 1000);
    if (!ok) throw new ConvexError("Trop de téléversements. Réessayez plus tard.");
    return await ctx.storage.generateUploadUrl();
  },
});

export const assertUploader = internalQuery({
  args: {},
  handler: async (ctx) => (await requirePermission(ctx, "files.write"))._id,
});

export const record = internalMutation({
  args: {
    storageId: v.id("_storage"),
    contentType: v.string(),
    size: v.number(),
    uploadedBy: v.id("users"),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("files", { ...args, createdAt: Date.now() });
    const actor = await ctx.db.get(args.uploadedBy);
    await logAudit(ctx, actor, "file.upload", "files", args.storageId, `${args.contentType} ${args.size} o`);
    return null;
  },
});

/**
 * Étape 2 : contrôle du fichier déjà envoyé. On vérifie la taille ET les vrais
 * octets de l'image (le type annoncé par le navigateur n'est pas fiable).
 * Un fichier refusé est supprimé immédiatement.
 */
export const finalizeUpload = action({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args): Promise<{ storageId: typeof args.storageId; url: string | null }> => {
    let uploader;
    try {
      uploader = await ctx.runQuery(internal.files.assertUploader, {});
    } catch (error) {
      await ctx.storage.delete(args.storageId);
      throw error;
    }
    const blob = await ctx.storage.get(args.storageId);
    if (blob === null) throw new ConvexError("Fichier introuvable.");

    if (blob.size > MAX_IMAGE_BYTES) {
      await ctx.storage.delete(args.storageId);
      throw new ConvexError("Image trop volumineuse (5 Mo maximum).");
    }
    const head = new Uint8Array(await blob.slice(0, 16).arrayBuffer());
    const type = detectImageType(head);
    if (type === null) {
      await ctx.storage.delete(args.storageId);
      throw new ConvexError("Format non accepté : PNG, JPEG, WebP ou GIF uniquement.");
    }
    await ctx.runMutation(internal.files.record, {
      storageId: args.storageId,
      contentType: type,
      size: blob.size,
      uploadedBy: uploader,
    });
    return { storageId: args.storageId, url: await ctx.storage.getUrl(args.storageId) };
  },
});

/** Suppression contrôlée : refusée si le fichier est encore utilisé quelque part. */
export const remove = mutation({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "content.delete");
    const [articles, projects, team] = await Promise.all([
      ctx.db.query("articles").take(1000),
      ctx.db.query("projects").take(1000),
      ctx.db.query("teamMembers").take(1000),
    ]);
    const used =
      articles.some((a) => a.coverImage === args.storageId) ||
      projects.some((p) => p.coverImage === args.storageId || p.images.includes(args.storageId)) ||
      team.some((t) => t.photo === args.storageId);
    if (used) throw new ConvexError("Ce fichier est encore utilisé : retirez-le d'abord du contenu.");

    const row = await ctx.db
      .query("files")
      .withIndex("by_storageId", (q) => q.eq("storageId", args.storageId))
      .unique();
    if (row) await ctx.db.delete(row._id);
    await ctx.storage.delete(args.storageId);
    await logAudit(ctx, actor, "file.delete", "files", args.storageId);
    return null;
  },
});
