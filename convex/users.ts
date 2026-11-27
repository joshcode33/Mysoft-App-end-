import { internalMutation, mutation, query } from "./_generated/server";
import type { MutationCtx } from "./_generated/server";
import { ConvexError, v } from "convex/values";
import { getCurrentUser, requirePermission, requireUser } from "./lib/auth";
import { permissionsFor } from "./lib/permissions";
import { roleValidator } from "./lib/validators";
import { logAudit } from "./lib/audit";
import { scheduleNotification } from "./lib/notify";

/**
 * PREMIER ADMINISTRATEUR — procédure contrôlée, hors navigateur.
 *
 * 1. La personne crée son compte sur /sign-in (onglet « Créer un compte »).
 * 2. Quelqu'un ayant accès au déploiement Convex lance, dans le terminal :
 *      npx convex run users:bootstrapAdmin '{"email":"vous@exemple.com"}'
 * Les fonctions « internal » ne sont appelables ni depuis le navigateur ni
 * depuis le site : seulement par le CLI / le Dashboard Convex (accès développeur).
 */
export const bootstrapAdmin = internalMutation({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    const email = args.email.trim().toLowerCase();
    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", email))
      .unique();
    if (user === null) {
      throw new ConvexError(
        "Aucun compte avec cet e-mail : créez d'abord le compte sur /sign-in.",
      );
    }
    await ctx.db.patch(user._id, { role: "admin", active: true });
    await logAudit(ctx, user, "user.bootstrap_admin", "users", user._id, email);
    return { id: user._id, name: user.name ?? null, email: user.email ?? null };
  },
});

/** Profil et permissions de l'utilisateur courant (null si non connecté). */
export const me = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (user === null) return null;
    const active = user.active !== false;
    return {
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        active,
      },
      permissions: active ? [...permissionsFor(user.role)] : [],
    };
  },
});

/** Point d'activité du panneau d'administration. Protégé et limité aux comptes ayant un rôle. */
export const heartbeat = mutation({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);
    if (!user.role) throw new ConvexError("Cette session ne donne pas accès à l'administration.");
    const now = Date.now();
    const existing = await ctx.db
      .query("adminActivity")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .unique();
    if (existing && now - existing.lastActivityAt > 20 * 60 * 1000) {
      throw new ConvexError("Votre session administrative a expiré après 20 minutes d'inactivité.");
    }
    if (existing) {
      await ctx.db.patch(existing._id, { lastActivityAt: now });
    } else {
      await ctx.db.insert("adminActivity", { userId: user._id, lastActivityAt: now });
    }
    return null;
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requirePermission(ctx, "users.manage");
    const users = await ctx.db.query("users").order("desc").take(200);
    return users.map((u) => ({
      _id: u._id,
      name: u.name,
      email: u.email,
      role: u.role,
      active: u.active !== false,
      createdAt: u._creationTime,
    }));
  },
});

/** Utilisateurs auxquels on peut attribuer une demande. */
export const assignable = query({
  args: {},
  handler: async (ctx) => {
    await requirePermission(ctx, "contacts.read");
    const users = await ctx.db.query("users").take(200);
    return users
      .filter((u) => u.active !== false && (u.role === "admin" || u.role === "sales"))
      .map((u) => ({ _id: u._id, label: u.name ?? u.email ?? "Utilisateur" }));
  },
});

async function activeAdminCount(ctx: MutationCtx) {
  const admins = await ctx.db
    .query("users")
    .withIndex("by_role", (q) => q.eq("role", "admin"))
    .take(50);
  return admins.filter((a) => a.active !== false).length;
}

export const setRole = mutation({
  args: { userId: v.id("users"), role: v.union(roleValidator, v.null()) },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "users.manage");
    if (args.userId === actor._id) {
      throw new ConvexError("Vous ne pouvez pas modifier votre propre rôle.");
    }
    const target = await ctx.db.get(args.userId);
    if (target === null) throw new ConvexError("Utilisateur introuvable.");
    if (target.role === "admin" && args.role !== "admin" && (await activeAdminCount(ctx)) <= 1) {
      throw new ConvexError("Impossible de retirer le dernier administrateur.");
    }
    await ctx.db.patch(target._id, { role: args.role ?? undefined });
    await logAudit(
      ctx,
      actor,
      "user.set_role",
      "users",
      target._id,
      `${target.email ?? target.name ?? target._id}: ${target.role ?? "aucun"} -> ${args.role ?? "aucun"}`,
    );
    await scheduleNotification(ctx, {
      kind: "user.role",
      key: `user:role:${target._id}:${Date.now()}`,
      subject: "[Mysoft] Rôle utilisateur modifié",
      text: `${actor.name ?? actor.email ?? "Un administrateur"} a changé le rôle de ${target.email ?? target.name ?? target._id} : ${target.role ?? "aucun"} → ${args.role ?? "aucun"}.`,
    });
    return null;
  },
});

export const setActive = mutation({
  args: { userId: v.id("users"), active: v.boolean() },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "users.manage");
    if (args.userId === actor._id) {
      throw new ConvexError("Vous ne pouvez pas désactiver votre propre compte.");
    }
    const target = await ctx.db.get(args.userId);
    if (target === null) throw new ConvexError("Utilisateur introuvable.");
    if (!args.active && target.role === "admin" && (await activeAdminCount(ctx)) <= 1) {
      throw new ConvexError("Impossible de désactiver le dernier administrateur.");
    }
    await ctx.db.patch(target._id, { active: args.active });
    await logAudit(
      ctx,
      actor,
      args.active ? "user.activate" : "user.deactivate",
      "users",
      target._id,
      target.email ?? target.name,
    );
    return null;
  },
});
