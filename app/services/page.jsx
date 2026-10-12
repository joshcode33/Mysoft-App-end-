import Link from "next/link";
import { api } from "../../convex/_generated/api";
import { fetchPublished, pad } from "@/lib/content";

export const dynamic = "force-dynamic";

const defaultServices = [
  {
    id: "custom-development",
    number: "01",
    title: "Développement sur mesure",
    short: "Web, mobile et SaaS, réunis dans une même offre.",
    description:
      "Nous concevons des produits et expériences numériques adaptés aux besoins de votre organisation, de votre entreprise ou de votre projet.",
    items: [
      "Sites et plateformes web",
      "Applications mobiles",
      "Produits SaaS",
      "Interfaces métier",
    ],
  },
  {
    id: "data-automation",
    number: "02",
    title: "Données & automatisation",
    short: "Les capacités qui structurent et facilitent les processus.",
    description:
      "Nous structurons les informations et les processus afin de les rendre plus faciles à suivre et à exploiter. Ces capacités constituent notamment le socle de Probs.",
    items: [
      "Structuration des données",
      "Suivi des processus",
      "Workflows",
      "Automatisation ciblée",
    ],
  },
  {
    id: "training",
    number: "03",
    title: "Formation",
    short: "Développer les compétences numériques.",
    description:
      "À travers Mysoft Academia, nous souhaitons contribuer au développement des compétences et à la diffusion des connaissances numériques.",
    items: ["Mysoft Academia", "Formation numérique", "Accompagnement", "Développement des compétences"],
  },
  {
    id: "consulting",
    number: "04",
    title: "Conseil & Transformation numérique",
    short: "Transformer une organisation avec la technologie.",
    description:
      "Nous accompagnons les organisations qui souhaitent identifier les opportunités numériques et faire évoluer leurs processus.",
    items: [
      "Analyse des besoins",
      "Stratégie numérique",
      "Transformation digitale",
      "Accompagnement",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Échange",
    description:
      "Nous commençons par comprendre votre projet, votre contexte et vos objectifs.",
  },
  {
    number: "02",
    title: "Analyse",
    description:
      "Nous identifions les besoins, contraintes et opportunités liés à votre projet.",
  },
  {
    number: "03",
    title: "Conception",
    description:
      "Nous définissons une approche et une solution adaptées à votre besoin.",
  },
  {
    number: "04",
    title: "Développement",
    description:
      "Notre équipe transforme la conception en une solution numérique concrète.",
  },
  {
    number: "05",
    title: "Évolution",
    description:
      "Une solution numérique doit pouvoir évoluer avec votre organisation.",
  },
];

export default async function ServicesPage() {
  const published = await fetchPublished(api.services.listPublished);
  const services = published.length > 0
    ? published.map((s, i) => ({
        id: s.slug,
        number: pad(i),
        title: s.title,
        short: s.summary,
        description: s.description ?? s.summary,
        items: s.details ?? [],
      }))
    : defaultServices;

  return (
    <div className="bg-base-100">
      {/* =========================
          HERO
      ========================= */}
      <section className="relative overflow-hidden bg-neutral text-neutral-content">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-white/5 blur-3xl" />

        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-white/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl">
            <span className="badge badge-outline border-white/20 px-4 py-3 text-white">
              Nos services
            </span>

            <h1 className="mt-8 text-5xl font-black tracking-tight md:text-7xl">
              Nous transformons vos besoins en solutions numériques.
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-9 text-white/60">
              De la conception au développement, Mysoft accompagne les
              organisations dans leurs projets technologiques et leur
              transformation numérique.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="btn bg-white text-black hover:bg-white/90"
              >
                Demander un devis
              </Link>

              <a
                href="#services"
                className="btn btn-outline border-white/20 text-white hover:border-white hover:bg-white hover:text-black"
              >
                Découvrir nos services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          INTRO
      ========================= */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
              Notre expertise
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight md:text-5xl">
              La technologie n'est pas une fin. C'est un moyen.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-base-content/60">
            <p>
              Chaque organisation possède ses propres problèmes, ses propres
              contraintes et ses propres objectifs.
            </p>

            <p>
              Notre rôle est de comprendre ces besoins avant de déterminer
              quelle technologie peut réellement apporter une réponse.
            </p>

            <p>
              Notre offre couvre plusieurs domaines afin de pouvoir intervenir
              sur différentes étapes d'un projet numérique.
            </p>
          </div>
        </div>
      </section>

      {/* =========================
          SERVICES
      ========================= */}
      <section
        id="services"
        className="bg-base-200/50"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
              Ce que nous faisons
            </span>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Nos domaines d'intervention.
            </h2>

            <p className="mt-6 text-lg leading-8 text-base-content/60">
              Une offre conçue pour couvrir les principaux besoins liés à la
              conception et à la transformation numérique.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.id}
                className="group rounded-[2rem] border border-base-300 bg-base-100 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-2xl md:p-10"
              >
                <div className="flex items-start justify-between gap-6">
                  <span className="text-sm font-black text-base-content/25">
                    {service.number}
                  </span>

                  <div className="h-3 w-3 rounded-full bg-base-content/20 transition group-hover:scale-150 group-hover:bg-base-content" />
                </div>

                <h3 className="mt-8 text-3xl font-black">
                  {service.title}
                </h3>

                <p className="mt-3 text-lg font-medium">
                  {service.short}
                </p>

                <p className="mt-5 leading-7 text-base-content/60">
                  {service.description}
                </p>

                <div className="mt-8 border-t border-base-300 pt-6">
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-base-content/40">
                    Ce que cela peut inclure
                  </p>

                  <ul className="grid gap-3 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <li
                        key={`${service.id}-${item}`}
                        className="flex items-center gap-3 text-sm font-medium"
                      >
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-base-200 text-xs">
                          ✓
                        </span>

                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          PROCESS
      ========================= */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
            Notre processus
          </span>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            De l'idée à la solution.
          </h2>

          <p className="mt-6 text-lg leading-8 text-base-content/60">
            Une approche structurée pour transformer un besoin en projet
            numérique.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid gap-4 lg:grid-cols-5">
            {process.map((step) => (
              <div
                key={step.number}
                className="rounded-[2rem] border border-base-300 p-7"
              >
                <span className="text-sm font-black text-base-content/25">
                  {step.number}
                </span>

                <h3 className="mt-7 text-xl font-black">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-base-content/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          SOLUTIONS VS SERVICES
      ========================= */}
      <section className="bg-base-200/50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-neutral p-8 text-neutral-content md:p-10">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/40">
                Produits
              </span>

              <h2 className="mt-5 text-3xl font-black">
                Nos solutions propriétaires.
              </h2>

              <p className="mt-5 leading-8 text-white/60">
                Des produits développés par Mysoft pour répondre à des
                problèmes spécifiques.
              </p>

              <Link
                href="/solutions"
                className="btn mt-8"
              >
                Voir nos solutions →
              </Link>
            </div>

            <div className="rounded-[2rem] border border-base-300 bg-base-100 p-8 md:p-10">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
                Services
              </span>

              <h2 className="mt-5 text-3xl font-black">
                Notre expertise à votre service.
              </h2>

              <p className="mt-5 leading-8 text-base-content/60">
                Des prestations adaptées aux organisations qui souhaitent
                construire, améliorer ou transformer leurs outils numériques.
              </p>

              <Link
                href="/contact"
                className="btn btn-neutral mt-8"
              >
                Parler de votre projet →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          FAQ
      ========================= */}
      <section className="mx-auto max-w-4xl px-6 py-24 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
            FAQ
          </span>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Questions fréquentes.
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          <div className="collapse collapse-plus border border-base-300 bg-base-100">
            <input type="radio" name="services-faq" defaultChecked />

            <div className="collapse-title text-lg font-bold">
              Comment démarrer un projet avec Mysoft ?
            </div>

            <div className="collapse-content">
              <p className="leading-7 text-base-content/60">
                Il suffit de nous contacter en présentant votre besoin, votre
                contexte et vos objectifs. Nous pourrons ensuite échanger sur
                la meilleure manière d'aborder le projet.
              </p>
            </div>
          </div>

          <div className="collapse collapse-plus border border-base-300 bg-base-100">
            <input type="radio" name="services-faq" />

            <div className="collapse-title text-lg font-bold">
              Proposez-vous des solutions personnalisées ?
            </div>

            <div className="collapse-content">
              <p className="leading-7 text-base-content/60">
                Oui. Les prestations sont adaptées au besoin et au contexte
                de chaque projet.
              </p>
            </div>
          </div>

          <div className="collapse collapse-plus border border-base-300 bg-base-100">
            <input type="radio" name="services-faq" />

            <div className="collapse-title text-lg font-bold">
              Comment obtenir un devis ?
            </div>

            <div className="collapse-content">
              <p className="leading-7 text-base-content/60">
                Contactez notre équipe et présentez-nous votre projet. Nous
                pourrons échanger sur vos besoins avant d'établir une
                proposition adaptée.
              </p>
            </div>
          </div>

          <div className="collapse collapse-plus border border-base-300 bg-base-100">
            <input type="radio" name="services-faq" />

            <div className="collapse-title text-lg font-bold">
              Travaillez-vous uniquement avec des entreprises ?
            </div>

            <div className="collapse-content">
              <p className="leading-7 text-base-content/60">
                Notre approche peut s'adapter à différents types de projets
                et d'organisations. Le plus important est de comprendre le
                besoin et le contexte.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          CTA
      ========================= */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-neutral p-8 text-neutral-content md:p-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/40">
                Votre projet
              </span>

              <h2 className="mt-5 max-w-3xl text-4xl font-black md:text-5xl">
                Vous avez une idée, un problème ou un projet ?
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">
                Échangeons sur votre besoin et voyons ensemble comment la
                technologie peut vous aider.
              </p>
            </div>

            <Link
              href="/contact"
              className="btn bg-white text-black hover:bg-white/90"
            >
              Démarrer un projet →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
