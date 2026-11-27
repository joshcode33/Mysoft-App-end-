// Vérifications d'identité et d'autorisation côté SERVEUR.
// Chaque fonction Convex privée doit appeler requirePermission(...) en premier.
import { getAuthUserId } from "@convex-dev/auth/server";
import { ConvexError } from "convex/values";
import type { MutationCtx, QueryCtx } from "../_generated/server";
import type { Doc } from "../_generated/dataModel";
import { hasPermission, type Permission } from "./permissions";

type Ctx = QueryCtx | MutationCtx;

/** Utilisateur Mysoft de la session courante (vérifiée par Convex Auth), ou null. */
export async function getCurrentUser(ctx: Ctx): Promise<Doc<"users"> | null> {
  const userId = await getAuthUserId(ctx);
  if (userId === null) return null;
  return await ctx.db.get("users", userId);
}

/** Exige un utilisateur connecté et actif (sans exiger de rôle). */
export async function requireUser(ctx: Ctx): Promise<Doc<"users">> {
  const userId = await getAuthUserId(ctx);
  if (userId === null) throw new ConvexError("Non authentifié.");
  const user = await ctx.db.get("users", userId);
  if (user === null) throw new ConvexError("Accès refusé : compte introuvable.");
  if (user.active === false) throw new ConvexError("Accès refusé : compte désactivé.");
  return user;
}

/** Exige une permission précise. Être connecté ne suffit JAMAIS. */
export async function requirePermission(
  ctx: Ctx,
  permission: Permission,
): Promise<Doc<"users">> {
  const user = await requireUser(ctx);
  if (!hasPermission(user.role, permission)) {
    throw new ConvexError("Accès refusé : droits insuffisants.");
  }
  if (user.role) {
    const activity = await ctx.db
      .query("adminActivity")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .unique();
    if (activity && Date.now() - activity.lastActivityAt > 20 * 60 * 1000) {
      throw new ConvexError("Votre session administrative a expiré après 20 minutes d'inactivité.");
    }
  }
  return user;
}
