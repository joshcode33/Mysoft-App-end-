import { v } from "convex/values";
import { makeContentApi } from "./lib/crud";

export const { listPublished, list, get, create, update, setPublished, remove } = makeContentApi({
  table: "teamMembers",
  hasSlug: false,
  storageFields: ["photo"],
  fields: {
    name: v.string(),
    role: v.string(),
    bio: v.optional(v.string()),
    photo: v.optional(v.id("_storage")),
    links: v.array(v.object({ label: v.string(), url: v.string() })),
    order: v.number(),
  },
});
