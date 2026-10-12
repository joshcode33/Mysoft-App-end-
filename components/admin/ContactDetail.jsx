"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useAdmin, useToast } from "./AdminContext";
import {
  CONTACT_STATUS_BADGES,
  CONTACT_STATUS_LABELS,
  ConfirmDialog,
  ErrorBoundary,
  Loading,
  PageHeader,
  formatDate,
  getErrorMessage,
} from "./shared";

function eventText(e) {
  if (e.type === "created") return "Demande reçue";
  if (e.type === "status")
    return `Statut : ${CONTACT_STATUS_LABELS[e.from] ?? e.from} → ${CONTACT_STATUS_LABELS[e.to] ?? e.to}`;
  if (e.type === "assigned") return `Attribuée à ${e.to}`;
  return "Note ajoutée";
}

function Detail({ id }) {
  const router = useRouter();
  const toast = useToast();
  const { can } = useAdmin();
  const data = useQuery(api.contacts.get, { id });
  const assignable = useQuery(api.users.assignable);
  const updateStatus = useMutation(api.contacts.updateStatus);
  const addNote = useMutation(api.contacts.addNote);
  const assign = useMutation(api.contacts.assign);
  const remove = useMutation(api.contacts.remove);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (data === undefined) return <Loading />;
  if (data === null) {
    return (
      <div role="alert" className="alert alert-warning">
        Cette demande est introuvable (elle a peut-être été supprimée).{" "}
        <Link href="/admin/contacts" className="link">
          Retour à la liste
        </Link>
      </div>
    );
  }

  const { contact, notes, events } = data;
  const canWrite = can("contacts.write");

  async function run(action, success) {
    setBusy(true);
    try {
      await action();
      if (success) toast(success);
    } catch (error) {
      toast(getErrorMessage(error), "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader
        title={contact.name}
        description={contact.email}
        actions={
          <Link href="/admin/contacts" className="btn btn-outline btn-sm">
            ← Retour à la liste
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <article className="rounded-2xl border border-base-300 bg-base-100 p-6 lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`badge ${CONTACT_STATUS_BADGES[contact.status]}`}>
              {CONTACT_STATUS_LABELS[contact.status]}
            </span>
            <span className="font-semibold text-primary">{contact.subject}</span>
          </div>
          <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            {contact.phone && (
              <div>
                <dt className="text-base-content/50">Téléphone</dt>
                <dd>{contact.phone}</dd>
              </div>
            )}
            {contact.company && (
              <div>
                <dt className="text-base-content/50">Entreprise</dt>
                <dd>{contact.company}</dd>
              </div>
            )}
            <div>
              <dt className="text-base-content/50">Reçue le</dt>
              <dd>{formatDate(contact.createdAt)}</dd>
            </div>
          </dl>
          <p className="mt-5 whitespace-pre-wrap leading-7 text-base-content/80">{contact.message}</p>
          <a className="btn btn-primary btn-sm mt-6" href={`mailto:${contact.email}`}>
            Répondre par e-mail
          </a>
        </article>

        <aside className="space-y-4 rounded-2xl border border-base-300 bg-base-100 p-6">
          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Statut</span>
            <select
              className="select select-bordered w-full"
              value={contact.status}
              disabled={!canWrite || busy}
              onChange={(e) =>
                run(() => updateStatus({ id, status: e.target.value }), "Statut mis à jour.")
              }
            >
              {Object.entries(CONTACT_STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Attribuée à</span>
            <select
              className="select select-bordered w-full"
              value={contact.assignedTo ?? ""}
              disabled={!canWrite || busy || !assignable}
              onChange={(e) =>
                run(() => assign({ id, assigneeId: e.target.value || null }), "Attribution mise à jour.")
              }
            >
              <option value="">Personne</option>
              {(assignable ?? []).map((u) => (
                <option key={u._id} value={u._id}>
                  {u.label}
                </option>
              ))}
            </select>
          </label>

          {canWrite && contact.status !== "archived" && (
            <button
              className="btn btn-outline w-full"
              disabled={busy}
              onClick={() => run(() => updateStatus({ id, status: "archived" }), "Demande archivée.")}
            >
              Archiver
            </button>
          )}
          {can("contacts.delete") && (
            <button className="btn btn-error btn-outline w-full" disabled={busy} onClick={() => setConfirmDelete(true)}>
              Supprimer définitivement
            </button>
          )}
        </aside>
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-base-300 bg-base-100 p-6">
          <h2 className="text-xl font-bold">Notes internes</h2>
          {canWrite && (
            <div className="mt-4">
              <label className="sr-only" htmlFor="note">
                Nouvelle note
              </label>
              <textarea
                id="note"
                className="textarea textarea-bordered w-full"
                rows={3}
                maxLength={2000}
                placeholder="Ajouter une note visible uniquement par l'équipe..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <button
                className="btn btn-primary btn-sm mt-2"
                disabled={busy || note.trim() === ""}
                onClick={() =>
                  run(async () => {
                    await addNote({ id, body: note });
                    setNote("");
                  }, "Note ajoutée.")
                }
              >
                Ajouter la note
              </button>
            </div>
          )}
          <ul className="mt-4 space-y-3">
            {notes.length === 0 && <li className="text-base-content/60">Aucune note.</li>}
            {notes.map((n) => (
              <li key={n._id} className="rounded-xl bg-base-200 p-3">
                <p className="whitespace-pre-wrap">{n.body}</p>
                <p className="mt-1 text-xs text-base-content/50">
                  {n.authorName} · {formatDate(n.createdAt)}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-base-300 bg-base-100 p-6">
          <h2 className="text-xl font-bold">Historique</h2>
          <ul className="mt-4 space-y-3">
            {events.map((e) => (
              <li key={e._id} className="text-sm">
                <span className="font-medium">{eventText(e)}</span>
                <span className="block text-xs text-base-content/50">
                  {e.actorName ? `${e.actorName} · ` : ""}
                  {formatDate(e.at)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConfirmDialog
        open={confirmDelete}
        title="Supprimer cette demande ?"
        message="Cette action est définitive : la demande, ses notes et son historique seront effacés."
        confirmLabel="Supprimer"
        onCancel={() => setConfirmDelete(false)}
        onConfirm={async () => {
          setConfirmDelete(false);
          await run(async () => {
            await remove({ id });
            router.push("/admin/contacts");
          }, "Demande supprimée.");
        }}
      />
    </>
  );
}

export default function ContactDetail({ id }) {
  return (
    <ErrorBoundary>
      <Detail id={id} />
    </ErrorBoundary>
  );
}
