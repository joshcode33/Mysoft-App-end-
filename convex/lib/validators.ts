import { v } from "convex/values";

export const roleValidator = v.union(
  v.literal("admin"),
  v.literal("editor"),
  v.literal("sales"),
);

export const contactStatusValidator = v.union(
  v.literal("new"),
  v.literal("in_progress"),
  v.literal("completed"),
  v.literal("archived"),
);

export const articleStatusValidator = v.union(
  v.literal("draft"),
  v.literal("published"),
  v.literal("archived"),
);
