"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useAdmin, useToast } from "./AdminContext";
import ArticleBody from "./ArticleBody";
import { ImageField } from "./ImageFields";
import {
  ARTICLE_STATUS_LABELS,
  ConfirmDialog,
  ErrorBoundary,
  Loading,
  PageHeader,
  getErrorMessage,
  slugify,
} from "./shared";

function initialForm(article) {
  return {
    title: article?.title ?? "",
    slug: article?.slug ?? "",
    authorName: article?.authorName ?? "",
    excerpt: article?.excerpt ?? "",
    content: article?.content ?? "",
    coverImage: article?.coverImage,
    coverUrl: article?.coverImageUrl ?? undefined,
    categoryIds: article?.categoryIds ?? [],
    tags: (article?.tags ?? []).join(", "),
    seoTitle: article?.seoTitle ?? "",
    seoDescription: article?.seoDescription ?? "",
  };
}

function Form({ id, article }) {
  const router = useRouter();
  const toast = useToast();
  const { can } = useAdmin();
  const categories = useQuery(api.categories.list);
  const create = useMutation(api.articles.create);
  const update = useMutation(api.articles.update);
  const setStatus = useMutation(api.articles.setStatus);
  const remove = useMutation(api.articles.remove);

  const [form, setForm] = useState(() => initialForm(article));
  const [slugTouched, setSlugTouched] = useState(Boolean(article));
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const set = (name, value) => setForm((f) => ({ ...f, [name]: value }));

  function payload() {
    return {
      title: form.title,
      slug: form.slug || undefined,
      authorName: form.authorName,
      excerpt: form.excerpt,
      content: form.content,
      ...(form.coverImage ? { coverImage: form.coverImage } : {}),
      categoryIds: form.categoryIds,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      ...(form.seoTitle.trim() ? { seoTitle: form.seoTitle } : {}),
      ...(form.seoDescription.trim() ? { seoDescription: form.seoDescription } : {}),
    };
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    try {
      if (article) {
        await update({ id, data: payload() });
        toast("Article enregistré.");
      } else {
        const newId = await create({ data: payload() });
        toast("Brouillon créé.");
        router.replace(`/admin/articles/${newId}`);
      }
    } catch (error) {
      toast(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  }

  async function changeStatus(status, message) {
    try {
      await setStatus({ id, status });
      toast(message);
    } catch (error) {
      toast(getErrorMessage(error), "error");
    }
  }

  return (
    <>
      <PageHeader
        title={article ? "Modifier l'article" : "Nouvel article"}
        description={article ? `Statut : ${ARTICLE_STATUS_LABELS[article.status]}` : "Créé en brouillon (privé)."}
        actions={
          <Link href="/admin/articles" className="btn btn-outline btn-sm">
            ← Retour
          </Link>
        }
      />

      <form onSubmit={save} className="space-y-5 rounded-2xl border border-base-300 bg-base-100 p-6">
        <div className="form-control">
          <label htmlFor="a-title" className="mb-1 text-sm font-medium">Titre *</label>
          <input
            id="a-title"
            className="input input-bordered w-full"
            required
            maxLength={160}
            value={form.title}
            onChange={(e) => {
              set("title", e.target.value);
              if (!slugTouched) set("slug", slugify(e.target.value));
            }}
          />
        </div>
        <div className="form-control">
          <label htmlFor="a-slug" className="mb-1 text-sm font-medium">Slug (adresse : /blog/...)</label>
          <input
            id="a-slug"
            className="input input-bordered w-full"
            maxLength={80}
            placeholder="Généré automatiquement à partir du titre"
            value={form.slug}
            onChange={(e) => {
              setSlugTouched(true);
              set("slug", e.target.value);
            }}
          />
        </div>
        <div className="form-control">
          <label htmlFor="a-author" className="mb-1 text-sm font-medium">Auteur éditorial *</label>
          <input
            id="a-author"
            className="input input-bordered w-full"
            required
            maxLength={100}
            placeholder="Nom affiché publiquement"
            value={form.authorName}
            onChange={(e) => set("authorName", e.target.value)}
          />
        </div>
        <div className="form-control">
          <label htmlFor="a-excerpt" className="mb-1 text-sm font-medium">Résumé *</label>
          <textarea id="a-excerpt" className="textarea textarea-bordered w-full" rows={2} required maxLength={400} value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
        </div>

        <div className="form-control">
          <div className="mb-1 flex items-center justify-between">
            <label htmlFor="a-content" className="text-sm font-medium">Contenu *</label>
            <button type="button" className="btn btn-ghost btn-xs" onClick={() => setPreview((p) => !p)}>
              {preview ? "Modifier" : "Aperçu"}
            </button>
          </div>
          {preview ? (
            <div className="rounded-xl border border-base-300 p-4">
              <ArticleBody content={form.content || "(vide)"} />
            </div>
          ) : (
            <textarea
              id="a-content"
              className="textarea textarea-bordered w-full font-mono"
              rows={14}
              required
              maxLength={100000}
              value={form.content}
              onChange={(e) => set("content", e.target.value)}
            />
          )}
          <span className="mt-1 text-xs text-base-content/50">
            Paragraphes séparés par une ligne vide. Une ligne commençant par « ## » devient un sous-titre.
          </span>
        </div>

        <ImageField
          label="Image de couverture"
          value={form.coverImage}
          url={form.coverUrl}
          onChange={(storageId, url) => setForm((f) => ({ ...f, coverImage: storageId, coverUrl: url }))}
        />

        <fieldset>
          <legend className="mb-1 text-sm font-medium">Catégories</legend>
          <div className="flex flex-wrap gap-4">
            {categories === undefined && <Loading />}
            {categories?.length === 0 && <span className="text-sm text-base-content/60">Créez des catégories depuis la liste des articles.</span>}
            {categories?.map((c) => (
              <label key={c._id} className="label cursor-pointer gap-2">
                <input
                  type="checkbox"
                  className="checkbox checkbox-sm"
                  checked={form.categoryIds.includes(c._id)}
                  onChange={(e) =>
                    set("categoryIds", e.target.checked ? [...form.categoryIds, c._id] : form.categoryIds.filter((x) => x !== c._id))
                  }
                />
                <span>{c.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="form-control">
          <label htmlFor="a-tags" className="mb-1 text-sm font-medium">Tags (séparés par des virgules)</label>
          <input id="a-tags" className="input input-bordered w-full" value={form.tags} onChange={(e) => set("tags", e.target.value)} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="form-control">
            <label htmlFor="a-seot" className="mb-1 text-sm font-medium">Titre SEO (70 max)</label>
            <input id="a-seot" className="input input-bordered w-full" maxLength={70} value={form.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} />
          </div>
          <div className="form-control">
            <label htmlFor="a-seod" className="mb-1 text-sm font-medium">Description SEO (170 max)</label>
            <input id="a-seod" className="input input-bordered w-full" maxLength={170} value={form.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Enregistrement..." : article ? "Enregistrer" : "Créer le brouillon"}
          </button>
        </div>
      </form>

      {article && (
        <div className="mt-6 flex flex-wrap gap-2 rounded-2xl border border-base-300 bg-base-100 p-6">
          {can("content.publish") && article.status !== "published" && (
            <button className="btn btn-success" onClick={() => changeStatus("published", "Article publié.")}>
              Publier
            </button>
          )}
          {can("content.publish") && article.status === "published" && (
            <button className="btn btn-warning" onClick={() => changeStatus("draft", "Article dépublié (brouillon).")}>
              Dépublier
            </button>
          )}
          {can("content.publish") && article.status !== "archived" && (
            <button className="btn btn-outline" onClick={() => changeStatus("archived", "Article archivé.")}>
              Archiver
            </button>
          )}
          {article.status === "published" && (
            <Link className="btn btn-ghost" href={`/blog/${article.slug}`} target="_blank">
              Voir sur le site
            </Link>
          )}
          {can("content.delete") && (
            <button className="btn btn-error btn-outline ml-auto" onClick={() => setConfirmDelete(true)}>
              Supprimer
            </button>
          )}
        </div>
      )}

      <ConfirmDialog
        open={confirmDelete}
        title="Supprimer cet article ?"
        message="Cette action est définitive."
        onCancel={() => setConfirmDelete(false)}
        onConfirm={async () => {
          setConfirmDelete(false);
          try {
            await remove({ id });
            toast("Article supprimé.");
            router.push("/admin/articles");
          } catch (error) {
            toast(getErrorMessage(error), "error");
          }
        }}
      />
    </>
  );
}

function Loader({ id }) {
  const article = useQuery(api.articles.get, { id });
  if (article === undefined) return <Loading />;
  if (article === null) {
    return (
      <div role="alert" className="alert alert-warning">
        Article introuvable.{" "}
        <Link href="/admin/articles" className="link">
          Retour à la liste
        </Link>
      </div>
    );
  }
  return <Form key={article._id + article.updatedAt} id={id} article={article} />;
}

export default function ArticleEditor({ id }) {
  return (
    <ErrorBoundary>{id === "new" ? <Form id={null} article={null} /> : <Loader id={id} />}</ErrorBoundary>
  );
}
