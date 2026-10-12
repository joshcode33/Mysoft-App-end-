import { v } from "convex/values";
import { makeContentApi } from "./lib/crud";

export const { listPublished, list, get, create, update, setPublished, remove } = makeContentApi({
  table: "projects",
  hasSlug: true,
  storageFields: ["coverImage"],
  storageArrayFields: ["images"],
  fields: {
    slug: v.string(),
    title: v.string(),
    description: v.string(),
    category: v.string(),
    technologies: v.array(v.string()),
    results: v.optional(v.string()),
    coverImage: v.optional(v.id("_storage")),
    images: v.array(v.id("_storage")),
    seoTitle: v.optional(v.string()),
    seoDescription: v.optional(v.string()),
    order: v.number(),
  },
});
