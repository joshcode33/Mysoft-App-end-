"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useConvexAuth } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";

function safeRedirect(target) {
  // Seules les adresses internes sont acceptées (évite les redirections vers un autre site).
  return typeof target === "string" && target.startsWith("/") && !target.startsWith("//")
    ? target
    : "/admin";
}

function messageFor(error, flow) {
  if (typeof error?.data === "string") return error.data;
  return flow === "signIn"
    ? "Connexion impossible. Vérifiez votre e-mail et votre mot de passe."
    : "Création du compte impossible. Cet e-mail est peut-être déjà utilisé.";
}

export default function SignInForm() {
  const { signIn } = useAuthActions();
  const { isAuthenticated } = useConvexAuth();
  const router = useRouter();
  const params = useSearchParams();
  const target = safeRedirect(params.get("redirect_url"));

  const [flow, setFlow] = useState("signIn"); // "signIn" | "signUp"
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Déjà connecté (ou connexion réussie) : on part vers la page demandée.
  useEffect(() => {
    if (isAuthenticated) router.replace(target);
  }, [isAuthenticated, router, target]);

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    form.set("email", String(form.get("email") ?? "").trim().toLowerCase());
    form.set("flow", flow);
    try {
      await signIn("password", form);
    } catch (err) {
      setError(messageFor(err, flow));
      setLoading(false);
    }
  }

  const isSignUp = flow === "signUp";

  return (
    <div className="w-full rounded-2xl border border-base-300 bg-base-100 p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">Mysoft</p>
      <h1 className="mt-2 text-2xl font-bold text-base-content">
        {isSignUp ? "Créer un compte" : "Connexion"}
      </h1>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        {isSignUp && (
          <div className="form-control">
            <label htmlFor="name" className="mb-1 text-sm font-medium">
              Nom
            </label>
            <input id="name" name="name" autoComplete="name" maxLength={100} className="input input-bordered w-full" />
          </div>
        )}
        <div className="form-control">
          <label htmlFor="email" className="mb-1 text-sm font-medium">
            Adresse e-mail
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className="input input-bordered w-full" />
        </div>
        <div className="form-control">
          <label htmlFor="password" className="mb-1 text-sm font-medium">
            Mot de passe
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={isSignUp ? 10 : undefined}
            autoComplete={isSignUp ? "new-password" : "current-password"}
            className="input input-bordered w-full"
          />
          {isSignUp && <span className="mt-1 text-xs text-base-content/60">10 caractères minimum.</span>}
        </div>

        {error && (
          <div role="alert" className="alert alert-error text-sm">
            {error}
          </div>
        )}

        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading ? "Veuillez patienter..." : isSignUp ? "Créer mon compte" : "Se connecter"}
        </button>
      </form>

      <button
        type="button"
        className="btn btn-link mt-4 w-full"
        onClick={() => {
          setError("");
          setFlow(isSignUp ? "signIn" : "signUp");
        }}
      >
        {isSignUp ? "J'ai déjà un compte" : "Créer un compte"}
      </button>
      {isSignUp && (
        <p className="mt-2 text-xs text-base-content/60">
          Un nouveau compte n'a aucun droit : un administrateur de Mysoft doit vous attribuer un rôle.
        </p>
      )}
    </div>
  );
}
