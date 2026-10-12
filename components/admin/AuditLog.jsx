"use client";

import { usePaginatedQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { EmptyState, ErrorBoundary, Loading, PageHeader, formatDate } from "./shared";

function Log() {
  const { results, status, loadMore } = usePaginatedQuery(api.audit.list, {}, { initialNumItems: 30 });
  return (
    <>
      <PageHeader title="Journal d'activité" description="Actions importantes réalisées dans l'administration." />
      {status === "LoadingFirstPage" ? (
        <Loading />
      ) : results.length === 0 ? (
        <EmptyState>Aucune activité enregistrée.</EmptyState>
      ) : (
        <>
          <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Auteur</th>
                  <th>Action</th>
                  <th>Détail</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r._id}>
                    <td className="whitespace-nowrap text-sm">{formatDate(r.at)}</td>
                    <td>{r.actorName ?? "Visiteur / système"}</td>
                    <td className="font-mono text-sm text-primary">{r.action}</td>
                    <td className="text-sm text-base-content/70">{r.summary ?? r.targetType}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {status === "CanLoadMore" && (
            <div className="mt-6 text-center">
              <button className="btn btn-outline" onClick={() => loadMore(30)}>
                Charger plus
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}

export default function AuditLog() {
  return (
    <ErrorBoundary>
      <Log />
    </ErrorBoundary>
  );
}
