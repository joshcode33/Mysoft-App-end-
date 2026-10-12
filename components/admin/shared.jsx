"use client";

import { Component, useEffect, useRef } from "react";

export const CONTACT_STATUS_LABELS = {
  new: "Nouvelle",
  in_progress: "En cours",
  completed: "Traitée",
  archived: "Archivée",
};

export const CONTACT_STATUS_BADGES = {
  new: "badge-primary",
  in_progress: "badge-warning",
  completed: "badge-success",
  archived: "badge-ghost",
};

export const ROLE_LABELS = {
  admin: "Administrateur",
  editor: "Éditeur",
  sales: "Commercial",
};

export const ARTICLE_STATUS_LABELS = {
  draft: "Brouillon",
  published: "Publié",
  archived: "Archivé",
};

/** Message lisible pour l'utilisateur à partir d'une erreur Convex ou réseau. */
export function getErrorMessage(error) {
  if (error && typeof error.data === "string") return error.data;
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return "Pas de connexion réseau. Vérifiez votre connexion et réessayez.";
  }
  return "Une erreur est survenue. Veuillez réessayer.";
}

export function formatDate(timestamp) {
  if (!timestamp) return "—";
  return new Date(timestamp).toLocaleString("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Évite qu'une erreur de requête (ex. accès refusé) fasse planter toute la page. */
export class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div role="alert" className="alert alert-error flex-col items-start gap-3">
          <span className="font-semibold">{getErrorMessage(this.state.error)}</span>
          {/* En développement uniquement : message technique complet pour diagnostiquer */}
          {process.env.NODE_ENV !== "production" && (
            <pre className="max-w-full overflow-x-auto whitespace-pre-wrap text-xs">
              {String(this.state.error?.message ?? this.state.error)}
            </pre>
          )}
          <button type="button" className="btn btn-sm" onClick={() => this.setState({ error: null })}>
            Réessayer
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function PageHeader({ title, description, actions }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-bold text-base-content">{title}</h1>
        {description && <p className="mt-2 text-base-content/60">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function EmptyState({ children }) {
  return (
    <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 p-10 text-center text-base-content/60">
      {children}
    </div>
  );
}

export function Loading({ label = "Chargement..." }) {
  return (
    <p className="flex items-center gap-3 text-base-content/60" role="status">
      <span className="loading loading-spinner loading-sm" aria-hidden="true" />
      {label}
    </p>
  );
}

/** Boîte de confirmation (suppressions, actions sensibles). */
export function ConfirmDialog({ open, title, message, confirmLabel = "Confirmer", onConfirm, onCancel, danger = true }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className="modal" onClose={onCancel}>
      <div className="modal-box">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="py-4 text-base-content/70">{message}</p>
        <div className="modal-action">
          <button type="button" className="btn" onClick={onCancel}>
            Annuler
          </button>
          <button
            type="button"
            className={`btn ${danger ? "btn-error" : "btn-primary"}`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button aria-label="Fermer">fermer</button>
      </form>
    </dialog>
  );
}
