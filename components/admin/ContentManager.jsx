"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useAdmin, useToast } from "./AdminContext";
import { CONTENT_KINDS } from "./contentConfig";
import { ImageField, ImageListField } from "./ImageFields";
import { ConfirmDialog, EmptyState, ErrorBoundary, Loading, PageHeader, getErrorMessage, slugify } from "./shared";

function emptyForm(config, nextOrder) {
  const form = { order: String(nextOrder), slug: "", urls: {} };
  for (const f of config.fields) {
    form[f.name] = f.type === "images" ? [] : f.type === "image" ? undefined : "";
  }
  return form;
}

function formFromDoc(config, doc) {
  const form = { order: String(doc.order), slug: doc.slug ?? "", urls: {} };
  for (const f of config.fields) {
    const value = doc[f.name];
    if (f.type === "tags") form[f.name] = (value ?? []).join(", ");
    else if (f.type === "lines") form[f.name] = (value ?? []).join("\n");
    else if (f.type === "links") form[f.name] = (value ?? []).map((l) => `${l.label} | ${l.url}`).join("\n");
    else if (f.type === "images") {
      form[f.name] = value ?? [];
      form.urls[f.name] = doc[`${f.name}Urls`] ?? [];
    } else if (f.type === "image") {
      form[f.name] = value;
      form.urls[f.name] = doc[`${f.name}Url`] ?? undefined;
    } else form[f.name] = value ?? "";
  }
  return form;
}

/** Convertit le formulaire en données envoyées au serveur (qui revalide tout). */
function toPayload(config, form) {
  const data = { order: Number(form.order) };
  if (Number.isNaN(data.order)) throw new Error("L'ordre doit être un nombre.");
  if (config.hasSlug) data.slug = form.slug.trim();
  for (const f of config.fields) {
    const value = form[f.name];
    if (f.type === "text" || f.type === "textarea") {
      const text = (value ?? "").trim();
      if (text === "" && f.required) throw new Error(`Le champ « ${f.label} » est obligatoire.`);
      if (text !== "") data[f.name] = text;
    } else if (f.type === "tags") {
      data[f.name] = value.split(",").map((t) => t.trim()).filter(Boolean);
    } else if (f.type === "lines") {
      const lines = value.split("\n").map((l) => l.trim()).filter(Boolean);
      if (lines.length > 0) data[f.name] = lines;
    } else if (f.type === "links") {
      data[f.name] = value
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [label, ...rest] = line.split("|");
          const url = rest.join("|").trim();
          if (!label.trim() || !url) throw new Error(`Lien invalide : « ${line} ». Format : Libellé | https://...`);
          return { label: label.trim(), url };
        });
    } else if (f.type === "image") {
      if (value) data[f.name] = value;
    } else if (f.type === "images") {
      data[f.name] = value;
    }
  }
  return data;
}

function Manager({ kind }) {
  const config = CONTENT_KINDS[kind];
  const fns = api[kind === "team" ? "team" : kind];
  const toast = useToast();
  const { can } = useAdmin();
  const items = useQuery(fns.list);
  const create = useMutation(fns.create);
  const update = useMutation(fns.update);
  const setPublished = useMutation(fns.setPublished);
  const remove = useMutation(fns.remove);
  const importDefaults = useMutation(api.seed.importDefaults);
  const [importing, setImporting] = useState(false);

  const [editing, setEditing] = useState(null); // null | { id?: string, form }
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  if (items === undefined) return <Loading />;
  const nextOrder = items.reduce((max, i) => Math.max(max, i.order), 0) + 1;

  function setField(name, value) {
    setEditing((e) => ({ ...e, form: { ...e.form, [name]: value } }));
  }
  function setUrl(name, url) {
    setEditing((e) => ({ ...e, form: { ...e.form, urls: { ...e.form.urls, [name]: url } } }));
  }

  async function save(event) {
    event.preventDefault();
    if (!editing) return;
    const current = { ...editing };
    setSaving(true);
    try {
      const data = toPayload(config, current.form);
      if (current.id) await update({ id: current.id, data });
      else await create({ data });
      toast("Enregistré. Pensez à publier pour l'afficher sur le site.");
      setEditing(null);
    } catch (error) {
      toast(error instanceof Error && !("data" in error) ? error.message : getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  }

  async function run(action, success) {
    try {
      await action();
      toast(success);
    } catch (error) {
      toast(getErrorMessage(error), "error");
    }
  }

  return (
    <>
      <PageHeader
        title={config.label}
        description="Les éléments publiés sont lisibles par tout le monde ; les autres restent privés."
        actions={
          can("content.write") && (
            <button className="btn btn-primary" onClick={() => setEditing({ form: emptyForm(config, nextOrder) })}>
              Ajouter un {config.singular}
            </button>
          )
        }
      />

      {editing && (
        <form onSubmit={save} className="mb-8 space-y-4 rounded-2xl border border-base-300 bg-base-100 p-6">
          <h2 className="text-xl font-bold">{editing.id ? "Modifier" : `Nouveau ${config.singular}`}</h2>

          {config.fields.map((f) => {
            const id = `field-${f.name}`;
            if (f.type === "image")
              return (
                <ImageField
                  key={f.name}
                  label={f.label}
                  value={editing.form[f.name]}
                  url={editing.form.urls[f.name]}
                  onChange={(storageId, url) => {
                    setField(f.name, storageId);
                    setUrl(f.name, url);
                  }}
                />
              );
            if (f.type === "images")
              return (
                <ImageListField
                  key={f.name}
                  label={f.label}
                  values={editing.form[f.name]}
                  urls={editing.form.urls[f.name] ?? []}
                  onChange={(ids, urls) => {
                    setField(f.name, ids);
                    setUrl(f.name, urls);
                  }}
                />
              );
            const Control = f.type === "textarea" || f.type === "links" || f.type === "lines" ? "textarea" : "input";
            return (
              <div className="form-control" key={f.name}>
                <label htmlFor={id} className="mb-1 text-sm font-medium">
                  {f.label}
                  {f.required && " *"}
                </label>
                <Control
                  id={id}
                  className={Control === "textarea" ? "textarea textarea-bordered w-full" : "input input-bordered w-full"}
                  rows={Control === "textarea" ? 4 : undefined}
                  maxLength={f.max}
                  required={f.required}
                  value={editing.form[f.name]}
                  onChange={(e) => {
                    setField(f.name, e.target.value);
                    if (config.hasSlug && f.name === config.titleField && !editing.id && editing.form.slug === slugify(editing.form[f.name])) {
                      setField("slug", slugify(e.target.value));
                    }
                  }}
                />
              </div>
            );
          })}

          {config.hasSlug && (
            <div className="form-control">
              <label htmlFor="field-slug" className="mb-1 text-sm font-medium">
                Slug (adresse) *
              </label>
              <input
                id="field-slug"
                className="input input-bordered w-full"
                required
                maxLength={80}
                pattern="[a-z0-9]+(-[a-z0-9]+)*"
                title="Minuscules, chiffres et tirets"
                value={editing.form.slug}
                onChange={(e) => setField("slug", e.target.value)}
              />
            </div>
          )}

          <div className="form-control max-w-xs">
            <label htmlFor="field-order" className="mb-1 text-sm font-medium">
              Ordre d'affichage
            </label>
            <input
              id="field-order"
              type="number"
              className="input input-bordered w-full"
              value={editing.form.order}
              onChange={(e) => setField("order", e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Enregistrement..." : "Enregistrer"}
            </button>
            <button type="button" className="btn" onClick={() => setEditing(null)}>
              Annuler
            </button>
          </div>
        </form>
      )}

      {items.length === 0 ? (
        <EmptyState>
          <p>Aucun élément pour le moment : le site affiche son contenu par défaut.</p>
          {config.canImport && can("content.publish") && (
            <button
              className="btn btn-primary mt-4"
              disabled={importing}
              onClick={async () => {
                setImporting(true);
                try {
                  const result = await importDefaults({ kind });
                  toast(`${result.created} élément(s) importé(s) et publié(s).`);
                } catch (error) {
                  toast(getErrorMessage(error), "error");
                } finally {
                  setImporting(false);
                }
              }}
            >
              {importing ? "Import..." : "Importer le contenu actuel du site"}
            </button>
          )}
        </EmptyState>
      ) : (
        <ul className="divide-y divide-base-300 rounded-2xl border border-base-300 bg-base-100">
          {items.map((item) => (
            <li key={item._id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">{item[config.titleField]}</p>
                <p className="text-sm text-base-content/60">
                  Ordre {item.order} ·{" "}
                  <span className={item.published ? "text-success" : "text-warning"}>
                    {item.published ? "Publié" : "Non publié"}
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {can("content.write") && (
                  <button className="btn btn-sm" onClick={() => setEditing({ id: item._id, form: formFromDoc(config, item) })}>
                    Modifier
                  </button>
                )}
                {can("content.publish") && (
                  <button
                    className="btn btn-sm btn-outline"
                    onClick={() =>
                      run(
                        () => setPublished({ id: item._id, published: !item.published }),
                        item.published ? "Dépublié." : "Publié.",
                      )
                    }
                  >
                    {item.published ? "Dépublier" : "Publier"}
                  </button>
                )}
                {can("content.delete") && (
                  <button className="btn btn-sm btn-error btn-outline" onClick={() => setToDelete(item)}>
                    Supprimer
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title="Supprimer cet élément ?"
        message={`« ${toDelete?.[config.titleField] ?? ""} » sera supprimé définitivement.`}
        confirmLabel="Supprimer"
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          const id = toDelete?._id;
          if (!id) return;
          setToDelete(null);
          run(() => remove({ id }), "Supprimé.");
        }}
      />
    </>
  );
}

export default function ContentManager({ kind }) {
  if (!CONTENT_KINDS[kind]) {
    return <div className="alert alert-warning">Module inconnu.</div>;
  }
  return (
    <ErrorBoundary>
      <Manager key={kind} kind={kind} />
    </ErrorBoundary>
  );
}
