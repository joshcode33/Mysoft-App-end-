import Link from "next/link";
import { fetchQuery } from "convex/nextjs";
import { api } from "../../convex/_generated/api";
import BlogListing from "@/components/blog/BlogListing";
import NewsletterForm from "@/components/blog/NewsletterForm";

const defaultArticles = [
  {
    id: "lancement-mysoft",
    category: "Mysoft",
    date: "Bientôt disponible",
    readTime: "4 min",
    title: "Mysoft : construire la transformation numérique depuis la RDC",
    excerpt:
      "Découvrez la vision qui anime Mysoft et notre volonté de concevoir des solutions technologiques utiles, adaptées aux réalités locales.",
    featured: true,
  },
  {
    id: "probs",
    category: "Produit",
    date: "À venir",
    readTime: "5 min",
    title: "Probs : repenser la gestion des réclamations grâce à l'IA",
    excerpt:
      "Pourquoi nous avons imaginé Probs et comment l'intelligence artificielle peut contribuer à améliorer le traitement des réclamations.",
    featured: false,
  },
  {
    id: "academia",
    category: "Éducation",
    date: "À venir",
    readTime: "4 min",
    title: "Mysoft Academia : investir dans les compétences numériques",
    excerpt:
      "Une initiative orientée vers la formation et le développement des compétences nécessaires dans un environnement numérique en constante évolution.",
    featured: false,
  },
  {
    id: "transformation",
    category: "Réflexion",
    date: "À venir",
    readTime: "6 min",
    title: "Pourquoi la transformation numérique commence par le problème",
    excerpt:
      "Une technologie pertinente commence par une bonne compréhension du besoin qu'elle cherche à résoudre.",
    featured: false,
  },
  {
    id: "technologie-rdc",
    category: "Innovation",
    date: "À venir",
    readTime: "5 min",
    title: "Construire des solutions technologiques adaptées à notre contexte",
    excerpt:
      "Réflexion autour de la conception de produits numériques pensés pour les réalités du marché congolais.",
    featured: false,
  },
];

const defaultCategories = [
  "Tous",
  "Mysoft",
  "Produit",
  "Éducation",
  "Réflexion",
  "Innovation",
];


export const metadata = {
  title: "Blog",
  description:
    "Retrouvez les actualités, réflexions et contenus de Mysoft autour de la technologie et de la transformation numérique.",
};


export const dynamic = "force-dynamic";

const PAGE_SIZE = 9;

async function loadBlog({ categorySlug, search, page }) {
  try {
    return await fetchQuery(api.articles.listForBlog, {
      categorySlug,
      search,
      limit: page * PAGE_SIZE,
    });
  } catch (error) {
    console.error("Blog dynamique indisponible, contenu par défaut utilisé.", error);
    return null;
  }
}

export default async function BlogPage({ searchParams }) {
  const sp = (await searchParams) ?? {};
  const categorySlug = typeof sp.categorie === "string" && sp.categorie ? sp.categorie.slice(0, 80) : undefined;
  const search = typeof sp.q === "string" && sp.q.trim() ? sp.q.trim().slice(0, 100) : undefined;
  const page = Math.min(Math.max(parseInt(sp.page, 10) || 1, 1), 10);

  // Articles publiés depuis l'administration. Tant qu'il n'y en a aucun,
  // la page garde son contenu d'attente d'origine.
  const blog = await loadBlog({ categorySlug, search, page });
  const hasPublished = Boolean(blog && blog.totalPublished > 0);

  const articles = defaultArticles;
  const categories = defaultCategories;
  const featuredArticle = articles.find((article) => article.featured);
  const regularArticles = articles.filter((article) => !article.featured);

  return (
    <div className="bg-base-100">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-base-200">

        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">

          <div className="max-w-4xl">

            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Blog & actualités
            </p>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Nos idées.
              <span className="block text-primary">
                Nos projets. Notre vision.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-base-content/70">
              Retrouvez les réflexions, projets et actualités qui
              accompagnent l'évolution de Mysoft et de son écosystème
              numérique.
            </p>

          </div>

        </div>
      </section>

      {hasPublished ? (
        <BlogListing
          data={blog}
          categorySlug={categorySlug}
          search={search}
          page={page}
          pageSize={PAGE_SIZE}
        />
      ) : (
        <>
      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="mb-10 flex items-end justify-between gap-6">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              À la une
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight">
              Prochaine publication
            </h2>
          </div>

        </div>

        {featuredArticle && (
          <article className="group overflow-hidden rounded-[2rem] border border-base-300 bg-base-200/40">

            <div className="grid lg:grid-cols-2">

              {/* VISUAL */}
              <div className="relative min-h-[400px] overflow-hidden bg-neutral">

                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-black/50" />

                <div className="absolute left-8 top-8">
                  <span className="badge badge-primary badge-lg">
                    {featuredArticle.category}
                  </span>
                </div>

                <div className="absolute bottom-8 left-8 right-8">

                  <p className="text-sm text-neutral-content/50">
                    MYSOFT
                  </p>

                  <div className="mt-3 text-7xl font-bold tracking-tighter text-neutral-content/90">
                    M.
                  </div>

                </div>

              </div>

              {/* CONTENT */}
              <div className="flex flex-col justify-center p-8 lg:p-14">

                <div className="flex flex-wrap gap-4 text-sm text-base-content/50">
                  <span>{featuredArticle.date}</span>
                  <span>•</span>
                  <span>{featuredArticle.readTime} de lecture</span>
                </div>

                <h3 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                  {featuredArticle.title}
                </h3>

                <p className="mt-6 text-lg leading-8 text-base-content/65">
                  {featuredArticle.excerpt}
                </p>

                <div className="mt-8">
                  <button
                    type="button"
                    className="btn btn-primary rounded-full px-7"
                    disabled
                  >
                    Article bientôt disponible
                  </button>
                </div>

              </div>

            </div>

          </article>
        )}

      </section>

      {/* CATEGORIES */}
      <section className="border-y border-base-200 bg-base-200/30 px-6 py-6 lg:px-8">

        <div className="mx-auto flex max-w-7xl flex-wrap gap-3">

          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              className={`btn btn-sm rounded-full ${
                index === 0
                  ? "btn-primary"
                  : "btn-ghost border border-base-300"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

      </section>

      {/* ARTICLES */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="mb-14">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Publications
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Explorer nos contenus.
          </h2>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {regularArticles.map((article, index) => (
            <article
              key={article.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-base-300 bg-base-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* IMAGE PLACEHOLDER */}
              <div className="relative flex h-56 items-end overflow-hidden bg-base-200 p-6">

                <div className="absolute right-6 top-6">
                  <span className="badge border-base-300 bg-base-100">
                    {article.category}
                  </span>
                </div>

                <span className="text-6xl font-black tracking-tighter text-base-content/10">
                  0{index + 2}
                </span>

              </div>

              {/* CONTENT */}
              <div className="flex flex-1 flex-col p-7">

                <div className="flex items-center gap-3 text-xs text-base-content/45">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="mt-5 text-2xl font-bold leading-tight">
                  {article.title}
                </h3>

                <p className="mt-4 flex-1 leading-7 text-base-content/60">
                  {article.excerpt}
                </p>

                <div className="mt-7">

                  <button
                    type="button"
                    className="btn btn-ghost btn-sm rounded-full px-0 hover:bg-transparent"
                    disabled
                  >
                    Lire prochainement →
                  </button>

                </div>

              </div>

            </article>
          ))}

        </div>

      </section>
        </>
      )}

      {/* NEWSLETTER */}
      <section className="bg-base-200/40 px-6 py-24 lg:px-8">

        <div className="mx-auto max-w-4xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Restez informé
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Les nouveautés Mysoft, directement dans votre boîte mail.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-base-content/65">
            Laissez votre adresse e-mail pour être informé des prochaines publications de Mysoft.
          </p>

          <NewsletterForm />

        </div>

      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-8">

        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-neutral px-8 py-16 text-neutral-content lg:px-16">

          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">

            <div className="max-w-2xl">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Mysoft
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Une idée, un projet ou une question ?
              </h2>

              <p className="mt-5 text-lg leading-8 text-neutral-content/65">
                Notre équipe est disponible pour échanger avec vous.
              </p>

            </div>

            <Link
              href="/contact"
              className="btn btn-primary rounded-full px-8"
            >
              Nous contacter
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}
