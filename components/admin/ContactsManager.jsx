"use client";

import { useDeferredValue, useState } from "react";
import Link from "next/link";
import { usePaginatedQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import {
  CONTACT_STATUS_BADGES,
  CONTACT_STATUS_LABELS,
  EmptyState,
  ErrorBoundary,
  Loading,
  PageHeader,
  formatDate,
} from "./shared";

// Doit rester identique à CONTACT_SUBJECTS dans convex/lib/validation.ts
const SUBJECTS = [
  "Développement Web",
  "Développement Mobile",
  "Solution SaaS",
  "Intelligence artificielle",
  "Cloud & Hébergement",
  "Formation",
  "Conseil / Transformation numérique",
  "Demande de démonstration",
  "Autre",
];

function ContactsTable() {
  const [view, setView] = useState("active"); // active | all | <statut>
  const [subject, setSubject] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("desc");
  const deferredSearch = useDeferredValue(search);

  const isStatus = ["new", "in_progress", "completed", "archived"].includes(view);
  const { results, status, loadMore } = usePaginatedQuery(
    api.contacts.list,
    {
      status: isStatus ? view : undefined,
      includeArchived: view === "all" ? true : undefined,
      subject: subject || undefined,
      search: deferredSearch.trim() || undefined,
      sort,
    },
    { initialNumItems: 20 },
  );

  return (
    <>
      <PageHeader
        title="Demandes de contact"
        description="Demandes envoyées depuis le formulaire public du site."
      />

      <div className="mb-6 grid gap-3 rounded-2xl border border-base-300 bg-base-100 p-4 md:grid-cols-4">
        <label className="form-control md:col-span-2">
          <span className="mb-1 text-sm font-medium">Recherche</span>
          <input
            type="search"
            className="input input-bordered w-full"
            placeholder="Nom, e-mail, entreprise, message..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <label className="form-control">
          <span className="mb-1 text-sm font-medium">Statut</span>
          <select className="select select-bordered w-full" value={view} onChange={(e) => setView(e.target.value)}>
            <option value="active">En cours de traitement (hors archives)</option>
            <option value="all">Toutes (archives incluses)</option>
            {Object.entries(CONTACT_STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="form-control">
          <span className="mb-1 text-sm font-medium">Sujet</span>
          <select className="select select-bordered w-full" value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">Tous les sujets</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        {!deferredSearch.trim() && (
          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Tri par date</span>
            <select className="select select-bordered w-full" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="desc">Plus récentes d'abord</option>
              <option value="asc">Plus anciennes d'abord</option>
            </select>
          </label>
        )}
      </div>

      {status === "LoadingFirstPage" ? (
        <Loading label="Chargement des demandes..." />
      ) : results.length === 0 ? (
        <EmptyState>Aucune demande ne correspond à ces critères.</EmptyState>
      ) : (
        <>
          <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>Contact</th>
                  <th>Sujet</th>
                  <th>Statut</th>
                  <th>Reçue le</th>
                </tr>
              </thead>
              <tbody>
                {results.map((c) => (
                  <tr key={c._id} className="hover">
                    <td>
                      <Link href={`/admin/contacts/${c._id}`} className="font-semibold text-primary hover:underline">
                        {c.name}
                      </Link>
                      <div className="text-sm text-base-content/60">{c.email}</div>
                      {c.company && <div className="text-sm text-base-content/50">{c.company}</div>}
                    </td>
                    <td>{c.subject}</td>
                    <td>
                      <span className={`badge ${CONTACT_STATUS_BADGES[c.status]}`}>
                        {CONTACT_STATUS_LABELS[c.status]}
                      </span>
                    </td>
                    <td className="whitespace-nowrap text-sm">{formatDate(c.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {status === "CanLoadMore" && (
            <div className="mt-6 text-center">
              <button className="btn btn-outline" onClick={() => loadMore(20)}>
                Charger plus
              </button>
            </div>
          )}
          {status === "LoadingMore" && <Loading />}
        </>
      )}
    </>
  );
}

export default function ContactsManager() {
  return (
    <ErrorBoundary>
      <ContactsTable />
    </ErrorBoundary>
  );
}
