"use client";

import { useDeferredValue, useState } from "react";
import Link from "next/link";
import { useMutation, usePaginatedQuery, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useAdmin, useToast } from "@/components/admin/AdminContext";
import {
  ARTICLE_STATUS_LABELS,
  ConfirmDialog,
  EmptyState,
  ErrorBoundary,
  Loading,
  PageHeader,
  formatDate,
  getErrorMessage,
  slugify,
} from "@/components/admin/shared";

const BADGES = { draft: "badge-warning", published: "badge-success", archived: "badge-ghost" };

function Categories() {
  const { can } = useAdmin();
  const toast = useToast();
  const categories = useQuery(api.categories.list);
  const create = useMutation(api.categories.create);
  const remove = useMutation(api.categories.remove);
  const [name, setName] = useState("");
  const [toDelete, setToDelete] = useState(null);

  async function add(e) {
    e.preventDefault();
    try {
      await create({ name, slug: slugify(name) });
      setName("");
      toast("Catégorie ajoutée.");
    } catch (error) {
      toast(getErrorMessage(error), "error");
    }
  }

  return (
    <section className="mt-10 rounded-2xl border border-base-300 bg-base-100 p-6">
      <h2 className="text-xl font-bold">Catégories</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {categories === undefined && <Loading />}
        {categories?.length === 0 && <li className="text-base-content/60">Aucune catégorie.</li>}
        {categories?.map((c) => (
          <li key={c._id} className="badge badge-lg gap-2">
            {c.name}
            {can("content.delete") && (
              <button aria-label={`Supprimer la catégorie ${c.name}`} onClick={() => setToDelete(c)}>
                ✕
              </button>
            )}
          </li>
        ))}
      </ul>
      {can("content.write") && (
        <form onSubmit={add} className="mt-4 flex max-w-md gap-2">
          <label className="sr-only" htmlFor="new-category">
            Nouvelle catégorie
          </label>
          <input
            id="new-category"
            className="input input-bordered flex-1"
            placeholder="Nouvelle catégorie"
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="btn btn-primary" disabled={name.trim().length < 2}>
            Ajouter
          </button>
        </form>
      )}
      <ConfirmDialog
        open={toDelete !== null}
        title="Supprimer cette catégorie ?"
        message={`« ${toDelete?.name ?? ""} » sera retirée des articles qui l'utilisent.`}
        onCancel={() => setToDelete(null)}
        onConfirm={async () => {
          const id = toDelete?._id;
          if (!id) return;
          setToDelete(null);
          try {
            await remove({ id });
            toast("Catégorie supprimée.");
          } catch (error) {
            toast(getErrorMessage(error), "error");
          }
        }}
      />
    </section>
  );
}

function List() {
  const { can } = useAdmin();
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const deferred = useDeferredValue(search);
  const { results, status: loadStatus, loadMore } = usePaginatedQuery(
    api.articles.list,
    { status: status || undefined, search: deferred.trim() || undefined },
    { initialNumItems: 20 },
  );

  return (
    <>
      <PageHeader
        title="Articles"
        description="Seuls les articles publiés sont visibles publiquement."
        actions={
          can("content.write") && (
            <Link href="/admin/articles/new" className="btn btn-primary">
              Nouvel article
            </Link>
          )
        }
      />
      <div className="mb-6 grid gap-3 rounded-2xl border border-base-300 bg-base-100 p-4 sm:grid-cols-3">
        <label className="form-control sm:col-span-2">
          <span className="mb-1 text-sm font-medium">Recherche par titre</span>
          <input type="search" className="input input-bordered w-full" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        <label className="form-control">
          <span className="mb-1 text-sm font-medium">Statut</span>
          <select className="select select-bordered w-full" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Tous</option>
            {Object.entries(ARTICLE_STATUS_LABELS).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loadStatus === "LoadingFirstPage" ? (
        <Loading />
      ) : results.length === 0 ? (
        <EmptyState>Aucun article ne correspond.</EmptyState>
      ) : (
        <>
          <ul className="divide-y divide-base-300 rounded-2xl border border-base-300 bg-base-100">
            {results.map((a) => (
              <li key={a._id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Link href={`/admin/articles/${a._id}`} className="font-semibold text-primary hover:underline">
                    {a.title}
                  </Link>
                  <p className="text-sm text-base-content/60">
                    {a.authorName} · /blog/{a.slug} · modifié le {formatDate(a.updatedAt)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="rounded-xl bg-base-200 px-3 py-2 text-sm font-semibold" title="Nombre de vues">
                    {a.views ?? 0} vues
                  </span>
                  <span className={`badge ${BADGES[a.status]}`}>{ARTICLE_STATUS_LABELS[a.status]}</span>
                </div>
              </li>
            ))}
          </ul>
          {loadStatus === "CanLoadMore" && (
            <div className="mt-6 text-center">
              <button className="btn btn-outline" onClick={() => loadMore(20)}>
                Charger plus
              </button>
            </div>
          )}
        </>
      )}
      <Categories />
    </>
  );
}

export default function AdminArticlesPage() {
  return (
    <ErrorBoundary>
      <List />
    </ErrorBoundary>
  );
}
