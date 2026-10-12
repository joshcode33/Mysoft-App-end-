"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useAdmin, useToast } from "@/components/admin/AdminContext";
import { ConfirmDialog, EmptyState, ErrorBoundary, Loading, PageHeader, formatDate, getErrorMessage } from "@/components/admin/shared";

function csvEscape(value) {
  const text = String(value ?? "");
  // Neutralise l'injection de formules dans Excel (=, +, -, @)
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

function List() {
  const { can } = useAdmin();
  const toast = useToast();
  const rows = useQuery(api.newsletter.list);
  const setStatus = useMutation(api.newsletter.setStatus);
  const remove = useMutation(api.newsletter.remove);
  const [toDelete, setToDelete] = useState(null);

  if (rows === undefined) return <Loading />;
  const active = rows.filter((r) => r.status === "subscribed");

  function exportCsv() {
    const lines = ["email,statut,inscrit_le", ...rows.map((r) => [r.email, r.status, new Date(r.createdAt).toISOString()].map(csvEscape).join(","))];
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "abonnes-newsletter.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function run(action, message) {
    try {
      await action();
      toast(message);
    } catch (error) {
      toast(getErrorMessage(error), "error");
    }
  }

  return (
    <>
      <PageHeader
        title="Newsletter"
        description={`${active.length} abonné(s) actif(s) sur ${rows.length}. Aucun e-mail n'est envoyé automatiquement : exportez la liste vers votre outil d'envoi.`}
        actions={
          rows.length > 0 && (
            <button className="btn btn-outline" onClick={exportCsv}>
              Exporter en CSV
            </button>
          )
        }
      />
      {rows.length === 0 ? (
        <EmptyState>Aucun abonné pour le moment.</EmptyState>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
          <table className="table">
            <thead>
              <tr>
                <th>E-mail</th>
                <th>Statut</th>
                <th>Inscrit le</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r._id}>
                  <td>{r.email}</td>
                  <td>
                    <span className={`badge ${r.status === "subscribed" ? "badge-success" : "badge-ghost"}`}>
                      {r.status === "subscribed" ? "Abonné" : "Désinscrit"}
                    </span>
                  </td>
                  <td className="text-sm">{formatDate(r.createdAt)}</td>
                  <td className="space-x-2 text-right">
                    {can("contacts.write") && (
                      <button
                        className="btn btn-xs"
                        onClick={() =>
                          run(
                            () => setStatus({ id: r._id, status: r.status === "subscribed" ? "unsubscribed" : "subscribed" }),
                            "Statut mis à jour.",
                          )
                        }
                      >
                        {r.status === "subscribed" ? "Désinscrire" : "Réabonner"}
                      </button>
                    )}
                    {can("contacts.delete") && (
                      <button className="btn btn-xs btn-error btn-outline" onClick={() => setToDelete(r)}>
                        Supprimer
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ConfirmDialog
        open={toDelete !== null}
        title="Supprimer cet abonné ?"
        message={`${toDelete?.email ?? ""} sera supprimé définitivement.`}
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          const id = toDelete?._id;
          if (!id) return;
          setToDelete(null);
          run(() => remove({ id }), "Abonné supprimé.");
        }}
      />
    </>
  );
}

export default function AdminNewsletterPage() {
  return (
    <ErrorBoundary>
      <List />
    </ErrorBoundary>
  );
}
