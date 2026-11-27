import Link from "next/link";

function blogHref({ categorie, q, page }) {
  const params = new URLSearchParams();
  if (categorie) params.set("categorie", categorie);
  if (q) params.set("q", q);
  if (page && page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/blog?${query}` : "/blog";
}

function formatDate(timestamp) {
  if (!timestamp) return "";
  return new Date(timestamp).toLocaleDateString("fr-FR", { dateStyle: "long" });
}

function Cover({ article, className }) {
  return article.coverImageUrl ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={article.coverImageUrl} alt="" className={`absolute inset-0 h-full w-full object-cover ${className ?? ""}`} />
  ) : (
    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-base-200 to-base-300" />
  );
}

/**
 * Blog public alimenté par Convex : à la une, filtres par catégorie, recherche,
 * grille d'articles et « Voir plus ». Rendu côté serveur (liens simples, sans JavaScript).
 */
export default function BlogListing({ data, categorySlug, search, page, pageSize }) {
  const filtering = Boolean(categorySlug || search);
  const featured = !filtering && page === 1 ? data.articles[0] : null;
  const rest = featured ? data.articles.slice(1) : data.articles;
  const hasMore = data.matched > data.articles.length;

  return (
    <>
      {/* FILTRES */}
      <section className="border-y border-base-200 bg-base-200/30 px-6 py-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Catégories" className="flex flex-wrap gap-3">
            <Link
              href="/blog"
              className={`btn btn-sm rounded-full ${!categorySlug ? "btn-primary" : "btn-ghost border border-base-300"}`}
            >
              Tous
            </Link>
            {data.categories.map((c) => (
              <Link
                key={c._id}
                href={blogHref({ categorie: c.slug, q: search })}
                className={`btn btn-sm rounded-full ${categorySlug === c.slug ? "btn-primary" : "btn-ghost border border-base-300"}`}
              >
                {c.name}
              </Link>
            ))}
          </nav>

          <form action="/blog" method="get" role="search" className="flex gap-2">
            {categorySlug && <input type="hidden" name="categorie" value={categorySlug} />}
            <label htmlFor="blog-search" className="sr-only">
              Rechercher un article
            </label>
            <input
              id="blog-search"
              name="q"
              type="search"
              maxLength={100}
              defaultValue={search ?? ""}
              placeholder="Rechercher un article"
              className="input input-bordered input-sm w-full rounded-full lg:w-64"
            />
            <button type="submit" className="btn btn-sm btn-primary rounded-full">
              Rechercher
            </button>
          </form>
        </div>
      </section>

      {/* À LA UNE */}
      {featured && (
        <section className="mx-auto max-w-7xl px-6 pt-24 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">À la une</p>
          <Link
            href={`/blog/${featured.slug}`}
            className="group mt-8 block overflow-hidden rounded-[2rem] border border-base-300 bg-base-200/40"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[320px] overflow-hidden bg-neutral">
                <Cover article={featured} className="transition duration-500 group-hover:scale-105" />
                {featured.categories[0] && (
                  <span className="badge badge-primary badge-lg absolute left-8 top-8">
                    {featured.categories[0].name}
                  </span>
                )}
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-14">
                <div className="flex flex-wrap gap-4 text-sm text-base-content/50">
                  <span>{formatDate(featured.publishedAt)}</span>
                  <span>•</span>
                  <span>{featured.readMinutes} min de lecture</span>
                  {featured.authorName && <><span>•</span><span>Par {featured.authorName}</span></>}
                  <span>•</span>
                  <span>{featured.views ?? 0} vues</span>
                </div>
                <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{featured.title}</h2>
                <p className="mt-6 text-lg leading-8 text-base-content/65">{featured.excerpt}</p>
                <span className="btn btn-primary mt-8 w-fit rounded-full px-7">Lire l'article →</span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* GRILLE */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Publications</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            {filtering ? "Résultats" : "Explorer nos contenus."}
          </h2>
          {filtering && (
            <p className="mt-3 text-base-content/60">
              {data.matched} article(s) trouvé(s).{" "}
              <Link href="/blog" className="link link-primary">
                Réinitialiser les filtres
              </Link>
            </p>
          )}
        </div>

        {data.articles.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-base-300 p-12 text-center text-base-content/60">
            Aucun article ne correspond à votre recherche.
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((article) => (
              <article
                key={article._id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-base-300 bg-base-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Link href={`/blog/${article.slug}`} className="relative block h-56 overflow-hidden bg-base-200">
                  <Cover article={article} className="transition duration-500 group-hover:scale-105" />
                  {article.categories[0] && (
                    <span className="badge absolute right-6 top-6 border-base-300 bg-base-100">
                      {article.categories[0].name}
                    </span>
                  )}
                </Link>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-3 text-xs text-base-content/45">
                    <span>{formatDate(article.publishedAt)}</span>
                    <span>•</span>
                    <span>{article.readMinutes} min</span>
                    <span>•</span>
                    <span>{article.views ?? 0} vues</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-bold leading-tight">
                    <Link href={`/blog/${article.slug}`} className="hover:text-primary">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-4 flex-1 leading-7 text-base-content/60">{article.excerpt}</p>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="btn btn-ghost btn-sm mt-7 w-fit rounded-full px-0 hover:bg-transparent"
                  >
                    Lire l'article →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="mt-14 text-center">
            <Link
              href={blogHref({ categorie: categorySlug, q: search, page: page + 1 })}
              className="btn btn-outline rounded-full px-8"
            >
              Voir plus d'articles
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
