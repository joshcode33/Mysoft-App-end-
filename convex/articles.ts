import { mutation, query } from "./_generated/server";
import type { QueryCtx } from "./_generated/server";
import type { Doc } from "./_generated/dataModel";
import { ConvexError, v } from "convex/values";
import { paginationOptsValidator } from "convex/server";
import { requirePermission } from "./lib/auth";
import { logAudit } from "./lib/audit";
import { scheduleNotification } from "./lib/notify";
import { articleStatusValidator } from "./lib/validators";
import { assertSlug, clampText, isArticleViewAllowed } from "./lib/validation";

const articleData = v.object({
  title: v.string(),
  slug: v.optional(v.string()),
  authorName: v.string(),
  excerpt: v.string(),
  content: v.string(),
  coverImage: v.optional(v.id("_storage")),
  categoryIds: v.array(v.id("categories")),
  tags: v.array(v.string()),
  seoTitle: v.optional(v.string()),
  seoDescription: v.optional(v.string()),
});

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

function readingMinutes(content: string): number {
  return Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200));
}

function clean(data: typeof articleData.type) {
  const tags = data.tags
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 15)
    .map((t) => clampText("Tag", t, 1, 40));
  return {
    title: clampText("Titre", data.title, 3, 160),
    slug: assertSlug(data.slug?.trim() || slugify(data.title)),
    authorName: clampText("Auteur", data.authorName, 1, 100),
    excerpt: clampText("Résumé", data.excerpt, 10, 400),
    content: clampText("Contenu", data.content, 1, 100_000),
    coverImage: data.coverImage,
    categoryIds: data.categoryIds.slice(0, 10),
    tags,
    readMinutes: readingMinutes(data.content),
    seoTitle: data.seoTitle ? clampText("Titre SEO", data.seoTitle, 1, 70) : undefined,
    seoDescription: data.seoDescription
      ? clampText("Description SEO", data.seoDescription, 1, 170)
      : undefined,
  };
}

async function hydrate(ctx: QueryCtx, a: Doc<"articles">) {
  const categories = (
    await Promise.all(a.categoryIds.map((id) => ctx.db.get(id)))
  ).filter((c): c is Doc<"categories"> => c !== null);
  return {
    ...a,
    authorName: a.authorName ?? "Mysoft",
    coverImageUrl: a.coverImage ? await ctx.storage.getUrl(a.coverImage) : null,
    categories: categories.map((c) => ({ _id: c._id, name: c.name, slug: c.slug })),
  };
}

// ---------- Public : uniquement les articles publiés ----------

export const listPublished = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    const result = await ctx.db
      .query("articles")
      .withIndex("by_status_publishedAt", (q) => q.eq("status", "published"))
      .order("desc")
      .paginate(args.paginationOpts);
    const page = await Promise.all(
      result.page.map(async (a) => {
        const h = await hydrate(ctx, a);
        return {
          _id: h._id,
          title: h.title,
          slug: h.slug,
          excerpt: h.excerpt,
          coverImageUrl: h.coverImageUrl,
          categories: h.categories,
          tags: h.tags,
          publishedAt: h.publishedAt,
          authorName: h.authorName,
          views: h.views ?? 0,
        };
      }),
    );
    return { ...result, page };
  },
});

/**
 * Liste publique du blog : articles publiés (les 100 plus récents), filtrables par
 * catégorie et par mot-clé, avec les catégories qui ont au moins un article publié.
 * Les brouillons et archives n'en sortent jamais.
 */
export const listForBlog = query({
  args: {
    categorySlug: v.optional(v.string()),
    search: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const all = await ctx.db
      .query("articles")
      .withIndex("by_status_publishedAt", (q) => q.eq("status", "published"))
      .order("desc")
      .take(100);
    const categories = await ctx.db.query("categories").take(200);
    const byId = new Map(categories.map((c) => [c._id as string, c]));

    const counts = new Map<string, number>();
    for (const a of all) for (const id of a.categoryIds) counts.set(id, (counts.get(id) ?? 0) + 1);

    let matched = all;
    if (args.categorySlug) {
      const cat = categories.find((c) => c.slug === args.categorySlug);
      matched = cat ? all.filter((a) => a.categoryIds.includes(cat._id)) : [];
    }
    const term = args.search?.trim().toLowerCase().slice(0, 100);
    if (term) {
      matched = matched.filter((a) =>
        `${a.title} ${a.excerpt} ${a.tags.join(" ")}`.toLowerCase().includes(term),
      );
    }

    const limit = Math.min(Math.max(Math.floor(args.limit ?? 9), 1), 60);
    const articles = await Promise.all(
      matched.slice(0, limit).map(async (a) => ({
        _id: a._id,
        title: a.title,
        slug: a.slug,
        excerpt: a.excerpt,
        coverImageUrl: a.coverImage ? await ctx.storage.getUrl(a.coverImage) : null,
        categories: a.categoryIds
          .map((id) => byId.get(id))
          .filter((c): c is Doc<"categories"> => c !== undefined)
          .map((c) => ({ name: c.name, slug: c.slug })),
        tags: a.tags,
        publishedAt: a.publishedAt,
        authorName: a.authorName ?? "Mysoft",
        views: a.views ?? 0,
        readMinutes: a.readMinutes ?? readingMinutes(a.content),
      })),
    );

    return {
      articles,
      matched: matched.length,
      totalPublished: all.length,
      categories: categories
        .filter((c) => (counts.get(c._id) ?? 0) > 0)
        .map((c) => ({ _id: c._id, name: c.name, slug: c.slug, count: counts.get(c._id) ?? 0 }))
        .sort((x, y) => x.name.localeCompare(y.name, "fr")),
    };
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    let a = await ctx.db
      .query("articles")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
    let redirectSlug: string | null = null;
    if (a === null) {
      const alias = await ctx.db
        .query("articleAliases")
        .withIndex("by_slug", (q) => q.eq("slug", args.slug))
        .unique();
      if (alias) {
        const aliased = await ctx.db.get(alias.articleId);
        if (aliased && aliased.status === "published") {
          a = aliased;
          redirectSlug = aliased.slug;
        }
      }
    }
    if (a === null || a.status !== "published") return null;
    const h = await hydrate(ctx, a);
    const { authorId: _authorId, ...publicFields } = h;
    return {
      ...publicFields,
      readMinutes: a.readMinutes ?? readingMinutes(a.content),
      views: a.views ?? 0,
      redirectSlug,
    };
  },
});

// ---------- Administration ----------

export const list = query({
  args: {
    status: v.optional(articleStatusValidator),
    search: v.optional(v.string()),
    paginationOpts: paginationOptsValidator,
  },
  handler: async (ctx, args) => {
    await requirePermission(ctx, "content.read");
    const term = args.search?.trim();
    const status = args.status;
    const result = term
      ? await ctx.db
          .query("articles")
          .withSearchIndex("search_title", (q) => {
            const s = q.search("title", term);
            return status ? s.eq("status", status) : s;
          })
          .paginate(args.paginationOpts)
      : status
        ? await ctx.db
            .query("articles")
            .withIndex("by_status_updatedAt", (q) => q.eq("status", status))
            .order("desc")
            .paginate(args.paginationOpts)
        : await ctx.db
            .query("articles")
            .withIndex("by_updatedAt")
            .order("desc")
            .paginate(args.paginationOpts);
    return {
      ...result,
      page: result.page.map((a) => ({
        _id: a._id,
        title: a.title,
        slug: a.slug,
        status: a.status,
        updatedAt: a.updatedAt,
        publishedAt: a.publishedAt,
        authorName: a.authorName ?? "Mysoft",
        views: a.views ?? 0,
      })),
    };
  },
});

export const get = query({
  args: { id: v.id("articles") },
  handler: async (ctx, args) => {
    await requirePermission(ctx, "content.read");
    const a = await ctx.db.get(args.id);
    return a === null ? null : await hydrate(ctx, a);
  },
});

async function assertSlugFree(ctx: QueryCtx, slug: string, exceptId?: string) {
  const clash = await ctx.db
    .query("articles")
    .withIndex("by_slug", (q) => q.eq("slug", slug))
    .unique();
  if (clash && clash._id !== exceptId) throw new ConvexError("Ce slug est déjà utilisé.");
  const alias = await ctx.db
    .query("articleAliases")
    .withIndex("by_slug", (q) => q.eq("slug", slug))
    .unique();
  if (alias && alias.articleId !== exceptId) throw new ConvexError("Ce slug est déjà utilisé.");
}

export const create = mutation({
  args: { data: articleData },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "content.write");
    const data = clean(args.data);
    await assertSlugFree(ctx, data.slug);
    const now = Date.now();
    const id = await ctx.db.insert("articles", {
      ...data,
      status: "draft",
      authorId: actor._id,
      authorName: data.authorName,
      views: 0,
      createdAt: now,
      updatedAt: now,
    });
    await logAudit(ctx, actor, "article.create", "articles", id, data.title);
    return id;
  },
});

export const update = mutation({
  args: { id: v.id("articles"), data: articleData },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "content.write");
    const existing = await ctx.db.get(args.id);
    if (existing === null) throw new ConvexError("Article introuvable.");
    const data = clean(args.data);
    await assertSlugFree(ctx, data.slug, args.id);
    await ctx.db.replace(args.id, {
      ...data,
      status: existing.status,
      authorId: existing.authorId,
      authorName: data.authorName,
      createdAt: existing.createdAt,
      publishedAt: existing.publishedAt,
      views: existing.views ?? 0,
      updatedAt: Date.now(),
    });
    if (existing.slug !== data.slug) {
      const alias = await ctx.db
        .query("articleAliases")
        .withIndex("by_slug", (q) => q.eq("slug", existing.slug))
        .unique();
      if (alias === null) {
        await ctx.db.insert("articleAliases", {
          articleId: args.id,
          slug: existing.slug,
          createdAt: Date.now(),
        });
      }
    }
    await logAudit(ctx, actor, "article.update", "articles", args.id, data.title);
    return null;
  },
});

/** Compte une consultation unique toutes les 30 minutes pour une clé anonyme stable du navigateur. */
export const recordView = mutation({
  args: { id: v.id("articles"), viewerKey: v.string() },
  handler: async (ctx, args) => {
    const key = args.viewerKey.trim();
    if (!/^[a-zA-Z0-9_-]{16,128}$/.test(key)) {
      throw new ConvexError("Identifiant de consultation invalide.");
    }
    const article = await ctx.db.get(args.id);
    if (article === null || article.status !== "published") return null;

    const now = Date.now();
    const existing = await ctx.db
      .query("articleViews")
      .withIndex("by_article_viewer", (q) =>
        q.eq("articleId", args.id).eq("viewerKey", key),
      )
      .unique();
    if (!isArticleViewAllowed(existing?.lastViewedAt, now)) return null;

    if (existing) {
      await ctx.db.patch(existing._id, { lastViewedAt: now });
    } else {
      await ctx.db.insert("articleViews", {
        articleId: args.id,
        viewerKey: key,
        lastViewedAt: now,
      });
    }
    await ctx.db.patch(args.id, { views: (article.views ?? 0) + 1 });
    return null;
  },
});

/** Publier, dépublier (retour en brouillon) ou archiver : droit « publier » exigé côté serveur. */
export const setStatus = mutation({
  args: { id: v.id("articles"), status: articleStatusValidator },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "content.publish");
    const existing = await ctx.db.get(args.id);
    if (existing === null) throw new ConvexError("Article introuvable.");
    if (existing.status === args.status) return null;
    const now = Date.now();
    await ctx.db.patch(args.id, {
      status: args.status,
      updatedAt: now,
      ...(args.status === "published" && existing.publishedAt === undefined
        ? { publishedAt: now }
        : {}),
    });
    await logAudit(ctx, actor, `article.${args.status}`, "articles", args.id, existing.title);
    if (args.status === "published") {
      await scheduleNotification(ctx, {
        kind: "article.published",
        key: `article:published:${args.id}:${now}`,
        subject: `[Mysoft] Article publié : ${existing.title}`,
        text: `${actor.name ?? actor.email ?? "Un membre"} a publié l'article « ${existing.title} » (/blog/${existing.slug}).`,
      });
    }
    return null;
  },
});

export const remove = mutation({
  args: { id: v.id("articles") },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "content.delete");
    const existing = await ctx.db.get(args.id);
    if (existing === null) throw new ConvexError("Article introuvable.");
    await ctx.db.delete(args.id);
    await logAudit(ctx, actor, "article.delete", "articles", args.id, existing.title);
    return null;
  },
});
