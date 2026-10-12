import Link from "next/link";
import { api } from "../../convex/_generated/api";
import { fetchPublished } from "@/lib/content";

export const dynamic = "force-dynamic";

const values = [
  {
    number: "01",
    title: "Construire la confiance",
    text: "Nous voulons développer des collaborations basées sur la confiance, la transparence et la compréhension des besoins.",
  },
  {
    number: "02",
    title: "Créer de la valeur",
    text: "Une collaboration doit permettre de répondre à un besoin réel et de produire une valeur concrète.",
  },
  {
    number: "03",
    title: "Grandir ensemble",
    text: "Nous cherchons des relations durables permettant aux différentes parties de progresser ensemble.",
  },
];

const collaborationTypes = [
  {
    title: "Entreprises",
    description:
      "Collaboration autour de projets numériques, de produits et de transformation digitale.",
  },
  {
    title: "Institutions",
    description:
      "Développement de solutions répondant à des besoins institutionnels et publics.",
  },
  {
    title: "Établissements éducatifs",
    description:
      "Initiatives autour de la formation, de l'innovation et de l'accès aux compétences numériques.",
  },
  {
    title: "Organisations",
    description:
      "Partenariats permettant d'utiliser la technologie pour répondre à des problématiques concrètes.",
  },
];

export const metadata = {
  title: "Partenaires",
  description:
    "Découvrez le réseau et les possibilités de collaboration avec Mysoft.",
};

export default async function PartnersPage() {
  const partners = await fetchPublished(api.partners.listPublished);

  return (
    <div className="bg-base-100">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-base-200">

        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">

          <div className="max-w-4xl">

            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Partenaires & Clients
            </p>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Construire des
              <span className="block text-primary">
                collaborations utiles.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-base-content/70">
              Mysoft souhaite construire des relations durables avec les
              entreprises, institutions et organisations qui partagent
              une vision tournée vers l'innovation et la transformation
              numérique.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="btn btn-primary rounded-full px-7"
              >
                Devenir partenaire
              </Link>

              <Link
                href="#collaboration"
                className="btn btn-outline rounded-full px-7"
              >
                Découvrir nos possibilités
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* CURRENT STATUS */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Notre réseau
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Une histoire qui commence.
            </h2>

          </div>

          <div className="rounded-3xl border border-base-300 bg-base-200/40 p-8 lg:p-10">

            <div className="flex items-start gap-5">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-primary-content">
                M
              </div>

              <div>
                <h3 className="text-xl font-bold">
                  Mysoft construit progressivement son réseau.
                </h3>

                <p className="mt-4 leading-7 text-base-content/65">
                  Aujourd'hui, notre priorité est de développer nos
                  produits, nos services et notre expertise. Cette page
                  est également destinée à accueillir progressivement
                  les futures collaborations de Mysoft.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* COLLABORATION */}
      <section
        id="collaboration"
        className="bg-base-200/40 px-6 py-24 lg:px-8"
      >

        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Collaborer avec Mysoft
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Plusieurs façons de construire ensemble.
            </h2>

            <p className="mt-6 text-lg leading-8 text-base-content/65">
              Une collaboration peut prendre différentes formes selon
              le besoin, le secteur et les objectifs du partenaire.
            </p>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">

            {collaborationTypes.map((type, index) => (
              <article
                key={type.title}
                className="group rounded-3xl border border-base-300 bg-base-100 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="flex items-center justify-between">

                  <span className="text-sm font-bold text-primary">
                    0{index + 1}
                  </span>

                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>

                </div>

                <h3 className="mt-10 text-2xl font-bold">
                  {type.title}
                </h3>

                <p className="mt-4 max-w-xl leading-7 text-base-content/65">
                  {type.description}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="max-w-3xl">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Notre vision du partenariat
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Une collaboration doit avoir du sens.
          </h2>

        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">

          {values.map((value) => (
            <article
              key={value.number}
              className="rounded-3xl border border-base-300 p-8"
            >

              <span className="text-sm font-bold text-primary">
                {value.number}
              </span>

              <h3 className="mt-8 text-2xl font-bold">
                {value.title}
              </h3>

              <p className="mt-4 leading-7 text-base-content/65">
                {value.text}
              </p>

            </article>
          ))}

        </div>

      </section>

      {partners.length > 0 ? (
        <section className="px-6 pb-24 lg:px-8" aria-labelledby="our-partners">
          <div className="mx-auto max-w-7xl">
            <h2 id="our-partners" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Nos partenaires
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {partners.map((p) => {
                const card = (
                  <div className="h-full rounded-3xl border border-base-300 bg-base-100 p-8 transition hover:-translate-y-1 hover:shadow-lg">
                    {p.logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.logoUrl} alt={`Logo ${p.name}`} className="h-16 w-auto max-w-full object-contain" />
                    ) : null}
                    <h3 className="mt-4 text-xl font-bold">{p.name}</h3>
                    {p.description && <p className="mt-3 leading-7 text-base-content/65">{p.description}</p>}
                  </div>
                );
                return p.url ? (
                  <a key={p._id} href={p.url} target="_blank" rel="noopener noreferrer" className="block">
                    {card}
                  </a>
                ) : (
                  <div key={p._id}>{card}</div>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        <>
      {/* FUTURE PARTNERS AREA */}
      <section className="px-6 pb-24 lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="rounded-[2rem] border border-dashed border-base-300 bg-base-200/30 px-8 py-16 text-center lg:px-16">

            <div className="mx-auto max-w-2xl">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-base-300 bg-base-100 text-2xl">
                +
              </div>

              <h2 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">
                Notre réseau est appelé à grandir.
              </h2>

              <p className="mt-5 leading-7 text-base-content/65">
                Les futurs partenaires et collaborations de Mysoft
                pourront être présentés ici au fur et à mesure de leur
                développement.
              </p>

              <Link
                href="/contact"
                className="btn btn-primary mt-8 rounded-full px-8"
              >
                Proposer une collaboration
              </Link>

            </div>

          </div>

        </div>

      </section>
        </>
      )}

      {/* CTA */}
      <section className="px-6 pb-24 lg:px-8">

        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-neutral px-8 py-16 text-neutral-content lg:px-16">

          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">

            <div className="max-w-2xl">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Collaboration
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Vous souhaitez construire quelque chose avec Mysoft ?
              </h2>

              <p className="mt-5 text-lg leading-8 text-neutral-content/65">
                Présentez-nous votre idée, votre organisation ou votre
                besoin.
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