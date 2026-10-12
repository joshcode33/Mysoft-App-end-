import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { api } from "../convex/_generated/api";
import { fetchPublished, pad } from "@/lib/content";

const defaultServices = [
  {
    number: "01",
    title: "Développement sur mesure",
    description:
      "Des projets web, mobile et SaaS conçus pour répondre à vos besoins métier.",
  },
  {
    number: "02",
    title: "Données & automatisation",
    description:
      "Les capacités de structuration, de suivi et d’automatisation qui soutiennent notamment Probs.",
  },
  {
    number: "03",
    title: "Formation",
    description:
      "Développement des compétences numériques avec Mysoft Academia.",
  },
  {
    number: "04",
    title: "Conseil en transformation numérique",
    description:
      "Une porte d’entrée pour les organisations qui souhaitent clarifier leurs priorités numériques.",
  },
];

export default async function Services() {
  // Contenu géré depuis l'administration ; repli sur la liste par défaut.
  const published = await fetchPublished(api.services.listPublished);
  const services = published.length > 0
    ? published.map((s, i) => ({ number: pad(i), title: s.title, description: s.summary }))
    : defaultServices;

  return (
    <section className="bg-base-200 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">

        <SectionHeading
          eyebrow="Nos services"
          title="Nous transformons les besoins en solutions numériques."
          description="De la conception au déploiement, Mysoft accompagne les organisations dans leurs projets technologiques."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-base-300 bg-base-300 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => (
            <div
              key={service.number}
              className="bg-base-100 p-7 transition hover:bg-base-200"
            >
              <span className="text-sm font-bold text-primary">
                {service.number}
              </span>

              <h3 className="mt-8 text-xl font-black">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-base-content/60">
                {service.description}
              </p>
            </div>
          ))}

        </div>

        <div className="mt-10">
          <Link
            href="/services"
            className="btn btn-outline rounded-full"
          >
            Voir tous nos services →
          </Link>
        </div>

      </div>
    </section>
  );
}
