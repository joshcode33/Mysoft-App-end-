import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";
import {
  articleStatusValidator,
  contactStatusValidator,
  roleValidator,
} from "./lib/validators";

/**
 * Schéma Mysoft.
 *
 * Relations (références par v.id) :
 *  users (Convex Auth) <- contacts.assignedTo, contactNotes.authorId, contactEvents.actorId,
 *           auditLogs.actorId, articles.authorId, files.uploadedBy
 *  contacts <- contactNotes.contactId, contactEvents.contactId
 *  categories <- articles.categoryIds[]
 *  _storage <- articles.coverImage, projects.coverImage/images[], teamMembers.photo, files.storageId
 *
 * Compatibilité : les champs ajoutés à `contacts` (updatedAt, assignedTo, search)
 * sont optionnels afin que les demandes déjà enregistrées restent valides.
 */
export default defineSchema({
  ...authTables,
  // Comptes Convex Auth (e-mail + mot de passe). Les tables techniques de
  // Convex Auth (authAccounts, authSessions...) viennent de `authTables`.
  // On étend la table `users` avec le rôle et l'état du compte.
  //  - role absent  => compte sans aucun droit
  //  - active false => compte désactivé (absent = actif)
  users: defineTable({
    name: v.optional(v.string()),
    image: v.optional(v.string()),
    email: v.optional(v.string()),
    emailVerificationTime: v.optional(v.number()),
    phone: v.optional(v.string()),
    phoneVerificationTime: v.optional(v.number()),
    isAnonymous: v.optional(v.boolean()),
    role: v.optional(roleValidator),
    active: v.optional(v.boolean()),
    // Champs hérités de l'ancienne version (Clerk), déjà présents dans certaines
    // bases de développement. Facultatifs et inutilisés : ils évitent d'avoir à
    // supprimer des documents. À retirer une fois la table nettoyée.
    clerkId: v.optional(v.string()),
    createdAt: v.optional(v.number()),
    lastSeenAt: v.optional(v.number()),
  })
    .index("email", ["email"])
    .index("phone", ["phone"])
    .index("by_role", ["role"]),

  contacts: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    company: v.optional(v.string()),
    subject: v.string(),
    message: v.string(),
    status: contactStatusValidator,
    createdAt: v.number(),
    updatedAt: v.optional(v.number()),
    assignedTo: v.optional(v.id("users")),
    search: v.optional(v.string()),
  })
    .index("by_createdAt", ["createdAt"])
    .index("by_status_createdAt", ["status", "createdAt"])
    .searchIndex("search_contacts", {
      searchField: "search",
      filterFields: ["status", "subject"],
    }),

  contactNotes: defineTable({
    contactId: v.id("contacts"),
    authorId: v.id("users"),
    body: v.string(),
    createdAt: v.number(),
  }).index("by_contact", ["contactId", "createdAt"]),

  // Historique des modifications d'une demande.
  contactEvents: defineTable({
    contactId: v.id("contacts"),
    actorId: v.optional(v.id("users")),
    type: v.union(
      v.literal("created"),
      v.literal("status"),
      v.literal("assigned"),
      v.literal("note"),
    ),
    from: v.optional(v.string()),
    to: v.optional(v.string()),
    at: v.number(),
  }).index("by_contact", ["contactId", "at"]),

  auditLogs: defineTable({
    actorId: v.optional(v.id("users")),
    action: v.string(),
    targetType: v.string(),
    targetId: v.optional(v.string()),
    summary: v.optional(v.string()),
    at: v.number(),
  }).index("by_at", ["at"]),

  rateLimits: defineTable({
    key: v.string(),
    windowStart: v.number(),
    count: v.number(),
  }).index("by_key", ["key"]),

  notificationLogs: defineTable({
    key: v.string(),
    kind: v.string(),
    status: v.union(v.literal("sent"), v.literal("failed"), v.literal("skipped")),
    attempts: v.number(),
    error: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_key", ["key"]),

  // Abonnés à la newsletter (formulaire public de /blog).
  newsletterSubscribers: defineTable({
    email: v.string(),
    status: v.union(v.literal("subscribed"), v.literal("unsubscribed")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_email", ["email"])
    .index("by_createdAt", ["createdAt"]),

  categories: defineTable({
    name: v.string(),
    slug: v.string(),
  }).index("by_slug", ["slug"]),

  articles: defineTable({
    title: v.string(),
    slug: v.string(),
    excerpt: v.string(),
    content: v.string(),
    coverImage: v.optional(v.id("_storage")),
    authorId: v.optional(v.id("users")),
    authorName: v.optional(v.string()),
    categoryIds: v.array(v.id("categories")),
    tags: v.array(v.string()),
    readMinutes: v.optional(v.number()),
    views: v.optional(v.number()),
    status: articleStatusValidator,
    createdAt: v.number(),
    updatedAt: v.number(),
    publishedAt: v.optional(v.number()),
    seoTitle: v.optional(v.string()),
    seoDescription: v.optional(v.string()),
  })
    .index("by_slug", ["slug"])
    .index("by_updatedAt", ["updatedAt"])
    .index("by_status_updatedAt", ["status", "updatedAt"])
    .index("by_status_publishedAt", ["status", "publishedAt"])
    .searchIndex("search_title", { searchField: "title", filterFields: ["status"] }),

  articleAliases: defineTable({
    articleId: v.id("articles"),
    slug: v.string(),
    createdAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_article", ["articleId"]),

  articleViews: defineTable({
    articleId: v.id("articles"),
    viewerKey: v.string(),
    lastViewedAt: v.number(),
  }).index("by_article_viewer", ["articleId", "viewerKey"]),

  adminActivity: defineTable({
    userId: v.id("users"),
    lastActivityAt: v.number(),
  }).index("by_user", ["userId"]),

  services: defineTable({
    slug: v.string(),
    title: v.string(),
    summary: v.string(),
    description: v.optional(v.string()),
    details: v.optional(v.array(v.string())), // « Ce que cela peut inclure »
    icon: v.optional(v.string()),
    order: v.number(),
    published: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_order", ["order"])
    .index("by_published_order", ["published", "order"]),

  solutions: defineTable({
    slug: v.string(),
    name: v.string(),
    tagline: v.string(),
    description: v.optional(v.string()),
    category: v.optional(v.string()),
    badge: v.optional(v.string()),
    statusLabel: v.optional(v.string()), // hérité, non utilisé par l'interface
    url: v.optional(v.string()),
    order: v.number(),
    published: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_order", ["order"])
    .index("by_published_order", ["published", "order"]),

  projects: defineTable({
    slug: v.string(),
    title: v.string(),
    description: v.string(),
    category: v.string(),
    technologies: v.array(v.string()),
    results: v.optional(v.string()), // uniquement des résultats vérifiables
    coverImage: v.optional(v.id("_storage")),
    images: v.array(v.id("_storage")),
    seoTitle: v.optional(v.string()),
    seoDescription: v.optional(v.string()),
    order: v.number(),
    published: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_order", ["order"])
    .index("by_published_order", ["published", "order"]),

  // Partenaires réellement existants (aucun n'est pré-rempli).
  partners: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    logo: v.optional(v.id("_storage")),
    url: v.optional(v.string()),
    order: v.number(),
    published: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_order", ["order"])
    .index("by_published_order", ["published", "order"]),

  teamMembers: defineTable({
    name: v.string(),
    role: v.string(),
    bio: v.optional(v.string()),
    photo: v.optional(v.id("_storage")),
    links: v.array(v.object({ label: v.string(), url: v.string() })),
    order: v.number(),
    published: v.boolean(), // = visible sur le site
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_order", ["order"])
    .index("by_published_order", ["published", "order"]),

  siteSettings: defineTable({
    key: v.string(),
    value: v.string(),
  }).index("by_key", ["key"]),

  files: defineTable({
    storageId: v.id("_storage"),
    contentType: v.string(),
    size: v.number(),
    uploadedBy: v.id("users"),
    createdAt: v.number(),
  }).index("by_storageId", ["storageId"]),
});
