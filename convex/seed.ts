import { mutation } from "./_generated/server";
import { ConvexError, v } from "convex/values";
import { requirePermission } from "./lib/auth";
import { logAudit } from "./lib/audit";

// Contenu qui existe DÉJÀ sur le site public (pages statiques). Importé tel quel,
// sans rien inventer, pour pouvoir le modifier depuis l'administration.
const DEFAULT_SERVICES = [
  {
    slug: "developpement-sur-mesure",
    title: "Développement sur mesure",
    summary: "Web, mobile et SaaS, réunis dans une même offre.",
    description:
      "Nous concevons des produits et expériences numériques adaptés aux besoins de votre organisation, de votre entreprise ou de votre projet.",
    details: ["Sites et plateformes web", "Applications mobiles", "Produits SaaS", "Interfaces métier"],
  },
  {
    slug: "donnees-et-automatisation",
    title: "Données & automatisation",
    summary: "Les capacités qui structurent et facilitent les processus.",
    description:
      "Nous structurons les informations et les processus afin de les rendre plus faciles à suivre et à exploiter. Ces capacités constituent notamment le socle de Probs.",
    details: ["Structuration des données", "Suivi des processus", "Workflows", "Automatisation ciblée"],
  },
  {
    slug: "formation",
    title: "Formation",
    summary: "Développer les compétences numériques.",
    description:
      "À travers Mysoft Academia, nous souhaitons contribuer au développement des compétences et à la diffusion des connaissances numériques.",
    details: ["Mysoft Academia", "Formation numérique", "Accompagnement", "Développement des compétences"],
  },
  {
    slug: "conseil-transformation-numerique",
    title: "Conseil & Transformation numérique",
    summary: "Transformer une organisation avec la technologie.",
    description:
      "Nous accompagnons les organisations qui souhaitent identifier les opportunités numériques et faire évoluer leurs processus.",
    details: ["Analyse des besoins", "Stratégie numérique", "Transformation digitale", "Accompagnement"],
  },
];

const DEFAULT_SOLUTIONS = [
  {
    slug: "probs",
    name: "Probs",
    category: "Intelligence artificielle",
    badge: "Produit phare",
    tagline: "Une plateforme intelligente dédiée à la gestion des plaintes et réclamations.",
    description:
      "Une plateforme de gestion des plaintes utilisant l'intelligence artificielle pour faciliter le traitement et le suivi des réclamations.",
  },
  {
    slug: "academia",
    name: "Mysoft Academia",
    category: "Formation & éducation",
    badge: "Formation",
    tagline: "Un programme destiné au développement des compétences numériques et technologiques.",
    description:
      "Une initiative de Mysoft dédiée à la formation et au développement des compétences numériques.",
  },
];

const DEFAULT_PROJECTS = [
  {
    slug: "probs",
    title: "Probs",
    category: "Produit / Intelligence artificielle",
    description:
      "Une plateforme intelligente conçue pour améliorer la gestion et le traitement des réclamations.",
    technologies: ["IA", "Web"],
  },
];

/**
 * Importe le contenu actuel du site (services ou projets) dans la base.
 * Idempotent : un élément dont le slug existe déjà n'est jamais dupliqué ni modifié.
 */
export const importDefaults = mutation({
  args: { kind: v.union(v.literal("services"), v.literal("projects"), v.literal("solutions")) },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "content.publish");
    await requirePermission(ctx, "content.write");
    const now = Date.now();
    let created = 0;

    if (args.kind === "services") {
      for (const [i, s] of DEFAULT_SERVICES.entries()) {
        const exists = await ctx.db
          .query("services")
          .withIndex("by_slug", (q) => q.eq("slug", s.slug))
          .unique();
        if (exists) continue;
        await ctx.db.insert("services", { ...s, order: i + 1, published: true, createdAt: now, updatedAt: now });
        created++;
      }
    } else if (args.kind === "solutions") {
      for (const [i, s] of DEFAULT_SOLUTIONS.entries()) {
        const exists = await ctx.db
          .query("solutions")
          .withIndex("by_slug", (q) => q.eq("slug", s.slug))
          .unique();
        if (exists) continue;
        await ctx.db.insert("solutions", { ...s, order: i + 1, published: true, createdAt: now, updatedAt: now });
        created++;
      }
    } else {
      for (const [i, p] of DEFAULT_PROJECTS.entries()) {
        const exists = await ctx.db
          .query("projects")
          .withIndex("by_slug", (q) => q.eq("slug", p.slug))
          .unique();
        if (exists) continue;
        await ctx.db.insert("projects", { ...p, images: [], order: i + 1, published: true, createdAt: now, updatedAt: now });
        created++;
      }
    }
    if (created === 0) throw new ConvexError("Le contenu par défaut est déjà importé.");
    await logAudit(ctx, actor, `${args.kind}.import_defaults`, args.kind, undefined, `${created} élément(s)`);
    return { created };
  },
});
