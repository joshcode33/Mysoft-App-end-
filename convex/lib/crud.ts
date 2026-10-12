// Fabrique de fonctions pour les contenus « simples » (services, solutions,
// projets, équipe) : même logique, champs différents. Chaque fonction vérifie
// les droits côté serveur.
import { mutation, query } from "../_generated/server";
import type { QueryCtx } from "../_generated/server";
import { ConvexError, v } from "convex/values";
import type { PropertyValidators } from "convex/values";
import { requirePermission } from "./auth";
import { logAudit } from "./audit";
import { assertReasonableContent, assertSlug } from "./validation";

export type ContentTable = "services" | "solutions" | "projects" | "teamMembers" | "partners";

interface Options {
  table: ContentTable;
  fields: PropertyValidators; // champs modifiables (sans published/createdAt/updatedAt)
  hasSlug: boolean;
  storageFields?: string[]; // champs contenant un id de fichier
  storageArrayFields?: string[]; // champs contenant une liste d'ids de fichiers
}

// NB : `ctx.db` est volontairement typé « any » à l'intérieur de la fabrique,
// car le nom de table est dynamique. Les arguments restent validés par `v`.
export function makeContentApi(opts: Options) {
  const { table, hasSlug } = opts;
  const single = opts.storageFields ?? [];
  const multi = opts.storageArrayFields ?? [];
  const data = v.object(opts.fields);

  async function withUrls(ctx: QueryCtx, doc: Record<string, unknown>) {
    const out: Record<string, unknown> = { ...doc };
    for (const f of single) {
      const id = doc[f];
      out[`${f}Url`] = id ? await ctx.storage.getUrl(id as never) : null;
    }
    for (const f of multi) {
      const ids = (doc[f] as string[] | undefined) ?? [];
      out[`${f}Urls`] = await Promise.all(ids.map((id) => ctx.storage.getUrl(id as never)));
    }
    return out;
  }

  async function assertSlugFree(ctx: { db: any }, slug: string, exceptId?: string) {
    const clash = await ctx.db
      .query(table)
      .withIndex("by_slug", (q: any) => q.eq("slug", slug))
      .unique();
    if (clash && clash._id !== exceptId) throw new ConvexError("Ce slug est déjà utilisé.");
  }

  /** Public : uniquement ce qui est publié. */
  const listPublished = query({
    args: {},
    handler: async (ctx) => {
      const db = ctx.db as any;
      const rows = await db
        .query(table)
        .withIndex("by_published_order", (q: any) => q.eq("published", true))
        .take(200);
      return await Promise.all(rows.map((r: any) => withUrls(ctx, r)));
    },
  });

  const list = query({
    args: {},
    handler: async (ctx) => {
      await requirePermission(ctx, "content.read");
      const db = ctx.db as any;
      const rows = await db.query(table).withIndex("by_order").take(500);
      return await Promise.all(rows.map((r: any) => withUrls(ctx, r)));
    },
  });

  const get = query({
    args: { id: v.id(table) },
    handler: async (ctx, args) => {
      await requirePermission(ctx, "content.read");
      const doc = await (ctx.db as any).get(args.id);
      return doc ? await withUrls(ctx, doc) : null;
    },
  });

  const create = mutation({
    args: { data },
    handler: async (ctx, args) => {
      const actor = await requirePermission(ctx, "content.write");
      const db = ctx.db as any;
      assertReasonableContent(args.data);
      const payload: Record<string, unknown> = { ...(args.data as Record<string, unknown>) };
      if (hasSlug) {
        payload.slug = assertSlug(String(payload.slug ?? ""));
        await assertSlugFree(ctx, payload.slug as string);
      }
      const now = Date.now();
      const id = await db.insert(table, { ...payload, published: false, createdAt: now, updatedAt: now });
      await logAudit(ctx, actor, `${table}.create`, table, id);
      return id;
    },
  });

  /** Remplace les champs modifiables (un champ facultatif omis est effacé). */
  const update = mutation({
    args: { id: v.id(table), data },
    handler: async (ctx, args) => {
      const actor = await requirePermission(ctx, "content.write");
      const db = ctx.db as any;
      const existing = await db.get(args.id);
      if (!existing) throw new ConvexError("Élément introuvable.");
      assertReasonableContent(args.data);
      const payload: Record<string, unknown> = { ...(args.data as Record<string, unknown>) };
      if (hasSlug) {
        payload.slug = assertSlug(String(payload.slug ?? ""));
        await assertSlugFree(ctx, payload.slug as string, args.id);
      }
      const { _id, _creationTime, ...rest } = existing;
      await db.replace(args.id, {
        ...payload,
        published: rest.published,
        createdAt: rest.createdAt,
        updatedAt: Date.now(),
      });
      await logAudit(ctx, actor, `${table}.update`, table, args.id);
      return null;
    },
  });

  const setPublished = mutation({
    args: { id: v.id(table), published: v.boolean() },
    handler: async (ctx, args) => {
      const actor = await requirePermission(ctx, "content.publish");
      const db = ctx.db as any;
      const existing = await db.get(args.id);
      if (!existing) throw new ConvexError("Élément introuvable.");
      await db.patch(args.id, { published: args.published, updatedAt: Date.now() });
      await logAudit(ctx, actor, args.published ? `${table}.publish` : `${table}.unpublish`, table, args.id);
      return null;
    },
  });

  const remove = mutation({
    args: { id: v.id(table) },
    handler: async (ctx, args) => {
      const actor = await requirePermission(ctx, "content.delete");
      const db = ctx.db as any;
      const existing = await db.get(args.id);
      if (!existing) throw new ConvexError("Élément introuvable.");
      await db.delete(args.id);
      await logAudit(ctx, actor, `${table}.delete`, table, args.id);
      return null;
    },
  });

  return { listPublished, list, get, create, update, setPublished, remove };
}
