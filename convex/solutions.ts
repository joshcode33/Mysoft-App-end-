import { v } from "convex/values";
import { makeContentApi } from "./lib/crud";

export const { listPublished, list, get, create, update, setPublished, remove } = makeContentApi({
  table: "solutions",
  hasSlug: true,
  fields: {
    slug: v.string(),
    name: v.string(),
    tagline: v.string(),
    description: v.optional(v.string()),
    category: v.optional(v.string()),
    badge: v.optional(v.string()),
    url: v.optional(v.string()),
    order: v.number(),
  },
});
