"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useAdmin } from "./AdminContext";
import { ErrorBoundary, Loading, PageHeader, formatDate } from "./shared";

function Stat({ label, stat, href }) {
  const content = (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-5">
      <p className="text-sm text-base-content/60">{label}</p>
      <p className="mt-1 text-3xl font-bold text-base-content">
        {stat.value}
        {stat.capped ? "+" : ""}
      </p>
    </div>
  );
  return href ? (
    <Link href={href} className="block transition hover:opacity-80">
      {content}
    </Link>
  ) : (
    content
  );
}

function DashboardContent() {
  const { user } = useAdmin();
  const data = useQuery(api.stats.dashboard);

  if (data === undefined) return <Loading />;

  return (
    <>
      <PageHeader
        title="Tableau de bord"
        description={`Bienvenue ${user.name ?? ""}. Chiffres calculés à partir des données réelles.`}
      />

      {data.contacts && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-bold">Demandes de contact</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Nouvelles" stat={data.contacts.new} href="/admin/contacts" />
            <Stat label="En cours" stat={data.contacts.in_progress} href="/admin/contacts" />
            <Stat label="Traitées" stat={data.contacts.completed} href="/admin/contacts" />
            <Stat label="Archivées" stat={data.contacts.archived} />
          </div>
        </section>
      )}

      {data.content && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-bold">Contenu du site</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Articles publiés" stat={data.content.publishedArticles} href="/admin/articles" />
            <Stat label="Brouillons" stat={data.content.draftArticles} href="/admin/articles" />
            <Stat label="Projets publiés" stat={data.content.publishedProjects} href="/admin/content/projects" />
            <Stat label="Services publiés" stat={data.content.publishedServices} href="/admin/content/services" />
          </div>
        </section>
      )}

      {data.recent && (
        <section>
          <h2 className="mb-4 text-xl font-bold">Activité récente</h2>
          {data.recent.length === 0 ? (
            <p className="text-base-content/60">Aucune activité enregistrée.</p>
          ) : (
            <ul className="divide-y divide-base-300 rounded-2xl border border-base-300 bg-base-100">
              {data.recent.map((row) => (
                <li key={row._id} className="flex flex-col gap-1 p-4 sm:flex-row sm:justify-between">
                  <span>
                    <span className="font-mono text-sm text-primary">{row.action}</span>
                    {row.summary && <span className="ml-2 text-base-content/70">{row.summary}</span>}
                  </span>
                  <span className="text-sm text-base-content/50">{formatDate(row.at)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {!data.contacts && !data.content && !data.recent && (
        <p className="text-base-content/60">Aucune statistique disponible pour votre rôle.</p>
      )}
    </>
  );
}

export default function Dashboard() {
  return (
    <ErrorBoundary>
      <DashboardContent />
    </ErrorBoundary>
  );
}
