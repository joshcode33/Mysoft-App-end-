"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { api } from "../../convex/_generated/api";
import { AdminContext, ToastContext } from "./AdminContext";
import { Loading, ROLE_LABELS } from "./shared";

const NAV = [
  { href: "/admin", label: "Tableau de bord", permission: null },
  { href: "/admin/contacts", label: "Demandes de contact", permission: "contacts.read" },
  { href: "/admin/newsletter", label: "Newsletter", permission: "contacts.read" },
  { href: "/admin/articles", label: "Articles", permission: "content.read" },
  { href: "/admin/content/services", label: "Services", permission: "content.read" },
  { href: "/admin/content/solutions", label: "Solutions", permission: "content.read" },
  { href: "/admin/content/projects", label: "Projets", permission: "content.read" },
  { href: "/admin/content/partners", label: "Partenaires", permission: "content.read" },
  { href: "/admin/content/team", label: "Équipe", permission: "content.read" },
  { href: "/admin/settings", label: "Paramètres du site", permission: "settings.write" },
  { href: "/admin/users", label: "Utilisateurs", permission: "users.manage" },
  { href: "/admin/audit", label: "Journal d'activité", permission: "audit.read" },
];

function Notice({ title, children }) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-base-300 bg-base-100 p-8">
      <h1 className="text-2xl font-bold">{title}</h1>
      <div className="mt-4 space-y-3 text-base-content/70">{children}</div>
    </div>
  );
}

/** Monté seulement quand Convex a validé le jeton : on peut alors appeler le backend. */
function AuthenticatedShell({ children }) {
  const me = useQuery(api.users.me);
  const heartbeat = useMutation(api.users.heartbeat);
  const { signOut } = useAuthActions();
  const pathname = usePathname();
  const router = useRouter();
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!me?.user?.role) return;

    let timeoutId;
    let lastHeartbeat = 0;
    const expire = async () => {
      await signOut();
      router.replace(`/sign-in?expired=1&redirect_url=${encodeURIComponent(pathname)}`);
    };
    const markActivity = () => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => void expire(), 20 * 60 * 1000);

      const now = Date.now();
      if (now - lastHeartbeat >= 60 * 1000) {
        lastHeartbeat = now;
        void heartbeat().catch(async () => {
          await expire();
        });
      }
    };

    void heartbeat().catch(async () => {
      await expire();
    });
    markActivity();
    const events = ["pointerdown", "keydown", "scroll", "touchstart"];
    events.forEach((event) => window.addEventListener(event, markActivity, { passive: true }));

    return () => {
      window.clearTimeout(timeoutId);
      events.forEach((event) => window.removeEventListener(event, markActivity));
    };
  }, [me?.user?.role, heartbeat, signOut, router, pathname]);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const value = useMemo(() => {
    if (!me) return null;
    const permissions = me.permissions;
    return {
      user: me.user,
      permissions,
      can: (permission) => permissions.includes(permission),
    };
  }, [me]);

  if (me === undefined) return <Loading label="Chargement du compte..." />;

  if (!value || !value.user.active || !value.user.role) {
    return (
      <Notice title="Accès en attente">
        <p>Votre compte est bien connecté, mais aucun rôle ne vous a encore été attribué.</p>
        <p>Demandez à un administrateur de Mysoft de vous donner un rôle dans « Utilisateurs ».</p>
        {value?.user.email && (
          <p className="text-sm">
            Compte : <span className="font-mono">{value.user.email}</span>
          </p>
        )}
        <button className="btn btn-outline btn-sm" onClick={() => void signOut()}>
          Se déconnecter
        </button>
      </Notice>
    );
  }

  const items = NAV.filter((item) => item.permission === null || value.can(item.permission));

  return (
    <AdminContext.Provider value={value}>
      <ToastContext.Provider value={showToast}>
        <div className="mx-auto grid max-w-7xl items-start gap-6 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-8">
          <aside className="min-w-0 md:sticky md:top-24">
            <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-base-300 bg-base-100 p-4">
              <div className="min-w-0">
                <p className="truncate font-semibold">{value.user.name ?? value.user.email ?? "Utilisateur"}</p>
                <p className="text-sm text-primary">{ROLE_LABELS[value.user.role]}</p>
              </div>
              <button className="btn btn-ghost btn-sm shrink-0" onClick={() => void signOut()}>
                Déconnexion
              </button>
            </div>
            {/* Petit écran : menu en ligne, défilement horizontal. Écran moyen et plus : menu vertical. */}
            <nav aria-label="Navigation de l'administration" className="rounded-2xl border border-base-300 bg-base-100 p-2">
              <ul className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
                {items.map((item) => {
                  const active =
                    item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
                  return (
                    <li key={item.href} className="shrink-0">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`block whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition ${
                          active ? "bg-neutral text-neutral-content" : "hover:bg-base-200"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
          <section className="min-w-0 flex-1">{children}</section>
        </div>
        {toast && (
          <div className="toast toast-end z-50" role="status">
            <div className={`alert ${toast.type === "error" ? "alert-error" : "alert-success"}`}>
              <span>{toast.message}</span>
            </div>
          </div>
        )}
      </ToastContext.Provider>
    </AdminContext.Provider>
  );
}

export default function AdminShell({ children }) {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const router = useRouter();
  const pathname = usePathname();

  // Visiteur non connecté : redirection vers la page de connexion.
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(`/sign-in?redirect_url=${encodeURIComponent(pathname)}`);
    }
  }, [isLoading, isAuthenticated, router, pathname]);

  if (isLoading || !isAuthenticated) return <Loading label="Vérification de la session..." />;

  return <AuthenticatedShell>{children}</AuthenticatedShell>;
}
