import { v } from "convex/values";
import { makeContentApi } from "./lib/crud";

export const { listPublished, list, get, create, update, setPublished, remove } = makeContentApi({
  table: "services",
  hasSlug: true,
  fields: {
    slug: v.string(),
    title: v.string(),
    summary: v.string(),
    description: v.optional(v.string()),
    details: v.optional(v.array(v.string())),
    icon: v.optional(v.string()),
    order: v.number(),
  },
});
