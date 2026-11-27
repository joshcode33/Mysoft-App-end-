import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { fetchQuery } from "convex/nextjs";
import { api } from "../../../convex/_generated/api";
import ArticleBody from "@/components/admin/ArticleBody";
import ArticleViewTracker from "@/components/blog/ArticleViewTracker";

// Les articles viennent de Convex : on ne met rien en cache de façon permanente.
export const dynamic = "force-dynamic";

async function loadArticle(slug) {
  try {
    return await fetchQuery(api.articles.getBySlug, { slug });
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await loadArticle(slug);
  if (!article) return { title: "Article introuvable" };
  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      ...(article.coverImageUrl ? { images: [article.coverImageUrl] } : {}),
    },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = await loadArticle(slug);
  if (!article) notFound(); // brouillons, archives et slugs inconnus : 404
  if (article.redirectSlug) redirect(`/blog/${article.redirectSlug}`);

  return (
    <article className="mx-auto max-w-3xl px-6 py-24">
      <ArticleViewTracker articleId={article._id} />
      <Link href="/blog" className="text-sm font-semibold text-primary">
        ← Retour au blog
      </Link>
      {article.categories.length > 0 && (
        <p className="mt-8 flex flex-wrap gap-3 text-sm font-semibold uppercase tracking-wider text-primary">
          {article.categories.map((c) => (
            <Link key={c._id} href={`/blog?categorie=${c.slug}`} className="hover:underline">
              {c.name}
            </Link>
          ))}
        </p>
      )}
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{article.title}</h1>
      <p className="mt-4 text-sm text-base-content/60">
        {article.authorName ? `${article.authorName} · ` : ""}
        {article.publishedAt
          ? new Date(article.publishedAt).toLocaleDateString("fr-FR", { dateStyle: "long" })
          : ""}
        {article.readMinutes ? ` · ${article.readMinutes} min de lecture` : ""}
        {` · ${article.views ?? 0} vues`}
      </p>
      {article.coverImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={article.coverImageUrl} alt="" className="mt-8 w-full rounded-2xl object-cover" />
      )}
      <p className="mt-8 text-lg leading-8 text-base-content/70">{article.excerpt}</p>
      <div className="mt-8">
        <ArticleBody content={article.content} />
      </div>
      {article.tags.length > 0 && (
        <ul className="mt-10 flex flex-wrap gap-2">
          {article.tags.map((t) => (
            <li key={t}>
              <Link href={`/blog?q=${encodeURIComponent(t)}`} className="badge badge-outline hover:badge-primary">
                {t}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
