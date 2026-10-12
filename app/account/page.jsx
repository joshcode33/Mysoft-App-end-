"use client";

import Link from "next/link";
import { useConvexAuth, useQuery } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { api } from "../../convex/_generated/api";

const ROLE_LABELS = { admin: "Administrateur", editor: "Éditeur", sales: "Commercial" };

function Shell({ children }) {
  return (
    <main className="min-h-screen bg-base-200 px-6 py-24">
      <div className="mx-auto max-w-4xl">{children}</div>
    </main>
  );
}

export default function AccountPage() {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const { signOut } = useAuthActions();
  const me = useQuery(api.users.me, isAuthenticated ? {} : "skip");

  if (isLoading || (isAuthenticated && me === undefined)) {
    return (
      <Shell>
        <p className="text-base-content/60">Chargement...</p>
      </Shell>
    );
  }

  if (!isAuthenticated || me === null) {
    return (
      <Shell>
        <h1 className="text-3xl font-bold text-base-content">Vous n'êtes pas connecté</h1>
        <p className="mt-3 text-base-content/60">Connectez-vous pour accéder à votre compte.</p>
        <Link href="/sign-in?redirect_url=/account" className="btn btn-primary mt-6">
          Se connecter
        </Link>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="rounded-2xl border border-base-300 bg-base-100 p-8 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Mysoft</p>
            <h1 className="mt-2 text-3xl font-bold text-base-content">Mon compte</h1>
          </div>
          <button className="btn btn-outline" onClick={() => void signOut()}>
            Se déconnecter
          </button>
        </div>

        <div className="mt-8 space-y-4">
          <div>
            <p className="text-sm text-base-content/60">Nom</p>
            <p className="font-semibold text-base-content">{me.user.name || "Non renseigné"}</p>
          </div>
          <div>
            <p className="text-sm text-base-content/60">Email</p>
            <p className="font-semibold text-base-content">{me.user.email ?? "—"}</p>
          </div>
          <div>
            <p className="text-sm text-base-content/60">Rôle</p>
            <p className="font-semibold text-base-content">
              {me.user.role ? ROLE_LABELS[me.user.role] : "Aucun (en attente d'un administrateur)"}
            </p>
          </div>
        </div>

        {me.permissions.length > 0 && (
          <Link href="/admin" className="btn btn-primary mt-8">
            Ouvrir l'administration
          </Link>
        )}
      </div>
    </Shell>
  );
}
