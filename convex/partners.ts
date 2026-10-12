import { v } from "convex/values";
import { makeContentApi } from "./lib/crud";

export const { listPublished, list, get, create, update, setPublished, remove } = makeContentApi({
  table: "partners",
  hasSlug: false,
  storageFields: ["logo"],
  fields: {
    name: v.string(),
    description: v.optional(v.string()),
    logo: v.optional(v.id("_storage")),
    url: v.optional(v.string()),
    order: v.number(),
  },
});
