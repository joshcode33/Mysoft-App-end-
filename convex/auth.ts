import { convexAuth } from "@convex-dev/auth/server";
import { Password } from "@convex-dev/auth/providers/Password";
import { ConvexError } from "convex/values";

/**
 * Connexion par e-mail + mot de passe (Convex Auth).
 * - l'e-mail est normalisé (minuscules) pour éviter les doublons
 * - à l'inscription, le mot de passe doit faire au moins 10 caractères
 * - un compte créé n'a AUCUN rôle : les droits sont donnés uniquement par un
 *   administrateur (voir convex/users.ts), jamais par le navigateur.
 */
export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [
    Password({
      profile(params: Record<string, unknown>) {
        const email = String(params.email ?? "").trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
          throw new ConvexError("Adresse e-mail invalide.");
        }
        if (params.flow === "signUp") {
          const password = String(params.password ?? "");
          if (password.length < 10) {
            throw new ConvexError("Le mot de passe doit contenir au moins 10 caractères.");
          }
          if (password.length > 200) {
            throw new ConvexError("Le mot de passe est trop long.");
          }
        }
        const name = typeof params.name === "string" ? params.name.trim().slice(0, 100) : "";
        return { email, ...(name ? { name } : {}) };
      },
    }),
  ],
});
