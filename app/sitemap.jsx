import { fetchQuery } from "convex/nextjs";
import { api } from "../convex/_generated/api";
import { fetchPublished } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const baseUrl = "https://mysft.site";

  // Contenu publié depuis l'administration (vide si Convex est indisponible).
  const projects = await fetchPublished(api.projects.listPublished);
  const solutions = await fetchPublished(api.solutions.listPublished);
  let articles = [];
  try {
    const result = await fetchQuery(api.articles.listPublished, {
      paginationOpts: { numItems: 100, cursor: null },
    });
    articles = result.page;
  } catch {}

  const dynamicPages = [
    ...projects
      .filter((p) => p.slug !== "probs") // /projects/probs est déjà listé
      .map((p) => ({
        url: `${baseUrl}/projects/${p.slug}`,
        lastModified: new Date(p.updatedAt),
        changeFrequency: "monthly",
        priority: 0.7,
      })),
    ...solutions
      .filter((x) => !["probs", "academia"].includes(x.slug)) // pages statiques déjà listées
      .map((x) => ({
        url: `${baseUrl}/solutions/${x.slug}`,
        lastModified: new Date(x.updatedAt),
        changeFrequency: "monthly",
        priority: 0.7,
      })),
    ...articles.map((a) => ({
      url: `${baseUrl}/blog/${a.slug}`,
      lastModified: new Date(a.publishedAt ?? Date.now()),
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },

    {
      url: `${baseUrl}/solutions`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },

    {
      url: `${baseUrl}/solutions/probs`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },

    {
      url: `${baseUrl}/solutions/academia`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },

    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },

    {
      url: `${baseUrl}/team`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },

    {
      url: `${baseUrl}/partners`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },

    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: `${baseUrl}/projects/probs`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },

    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...dynamicPages,
  ];
}
