import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { api } from "../../convex/_generated/api";
import { fetchPublished } from "@/lib/content";

export const dynamic = "force-dynamic";

const defaultSolutions = [
  {
    name: "Probs",
    category: "Intelligence artificielle",
    description:
      "Une plateforme de gestion des plaintes utilisant l’intelligence artificielle pour faciliter le traitement et le suivi des réclamations.",
    href: "/solutions/probs",
    badge: "Produit phare",
  },
  {
    name: "Mysoft Academia",
    category: "Formation & éducation",
    description:
      "Une initiative de Mysoft dédiée à la formation et au développement des compétences numériques.",
    href: "/solutions/academia",
    badge: "Formation",
  },
];

export const metadata = {
  title: "Nos solutions",
  description:
    "Découvrez les solutions développées par Mysoft pour répondre à des besoins concrets grâce à la technologie.",
};



export default async function SolutionsPage() {
  const published = await fetchPublished(api.solutions.listPublished);
  const solutions = published.length > 0
    ? published.map((p) => ({
        name: p.name,
        category: p.category || "Solution",
        description: p.description || p.tagline,
        href: `/solutions/${p.slug}`,
        badge: p.badge || "",
      }))
    : defaultSolutions;

  return (
    <div className="bg-base-100">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-base-200/70 to-base-100" />

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl">
            <span className="badge badge-neutral mb-6 px-4 py-3">
              Nos solutions
            </span>

            <h1 className="text-5xl font-black tracking-tight md:text-7xl">
              Des solutions pensées pour résoudre de vrais problèmes.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-base-content/65 md:text-xl">
              Mysoft développe des solutions technologiques destinées à
              répondre à des besoins concrets dans différents secteurs.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/solutions/probs" className="btn btn-neutral">
                Découvrir Probs
              </Link>

              <Link href="/contact" className="btn btn-outline">
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Notre approche"
          title="Nous ne commençons pas par la technologie."
          description="Nous commençons par le problème à résoudre, puis nous concevons la solution adaptée."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Identifier",
              text: "Comprendre le besoin, le contexte et les utilisateurs.",
            },
            {
              number: "02",
              title: "Concevoir",
              text: "Transformer le besoin en une solution numérique claire.",
            },
            {
              number: "03",
              title: "Construire",
              text: "Développer une solution évolutive et utile.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="rounded-3xl border border-base-300 bg-base-100 p-8"
            >
              <span className="text-sm font-bold text-base-content/40">
                {item.number}
              </span>

              <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>

              <p className="mt-4 leading-7 text-base-content/60">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="bg-base-200/50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading
            eyebrow="Produits"
            title="Découvrez nos solutions."
            description="Des produits développés par Mysoft pour répondre à des besoins spécifiques."
          />

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {solutions.map((solution) => (
              <div
                key={solution.name}
                className="group rounded-[2rem] border border-base-300 bg-base-100 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-2xl md:p-10"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="badge badge-outline">
                    {solution.category}
                  </span>

                  <span className="text-sm font-medium text-base-content/40">
                    {solution.badge}
                  </span>
                </div>

                <h2 className="mt-10 text-4xl font-black">
                  {solution.name}
                </h2>

                <p className="mt-5 text-lg leading-8 text-base-content/60">
                  {solution.description}
                </p>

                <Link
                  href={solution.href}
                  className="btn btn-neutral mt-8"
                >
                  Découvrir la solution →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="rounded-[2rem] bg-neutral px-8 py-16 text-neutral-content md:px-16">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-60">
              Un besoin spécifique ?
            </p>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Parlons de votre problème.
            </h2>

            <p className="mt-6 text-lg leading-8 opacity-70">
              Vous avez un besoin qui ne correspond pas encore à l’une de
              nos solutions ? Notre équipe peut vous accompagner.
            </p>

            <Link href="/contact" className="btn mt-8">
              Démarrer une discussion
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}