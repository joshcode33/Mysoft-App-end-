import Link from "next/link";

const values = [
  {
    number: "01",
    title: "Apprendre",
    text: "Développer des connaissances et des compétences utiles dans le numérique.",
  },
  {
    number: "02",
    title: "Pratiquer",
    text: "Mettre les connaissances acquises en pratique à travers des expériences concrètes.",
  },
  {
    number: "03",
    title: "Évoluer",
    text: "Encourager une progression continue dans un environnement technologique en évolution.",
  },
];


export const metadata = {
  title: "Mysoft Academia",
  description:
    "Mysoft Academia accompagne la formation et la montée en compétences dans le domaine technologique.",
};


export default function AcademiaPage() {
  return (
    <div className="bg-base-100">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-base-200 via-base-100 to-base-200" />

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl">
            <span className="badge badge-neutral mb-6 px-4 py-3">
              Mysoft Academia
            </span>

            <h1 className="text-5xl font-black tracking-tight md:text-7xl">
              Apprendre. Pratiquer. Évoluer.
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-9 text-base-content/60">
              Mysoft Academia est l'initiative de formation de Mysoft,
              destinée à contribuer au développement des compétences
              numériques.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-neutral">
                En savoir plus
              </Link>

              <Link href="/contact" className="btn btn-outline">
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
              L'initiative
            </span>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              La technologie commence aussi par les compétences.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-base-content/60">
            <p>
              Le développement numérique ne repose pas uniquement sur les
              technologies. Il nécessite également des personnes capables de
              les comprendre et de les utiliser.
            </p>

            <p>
              Mysoft Academia s'inscrit dans cette logique en mettant la
              formation au cœur de la vision de Mysoft.
            </p>

            <p>
              Les programmes, formats et parcours pourront être présentés ici
              au fur et à mesure de leur officialisation.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-base-200/50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
              Notre approche
            </span>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Une formation orientée vers l'action.
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.number}
                className="rounded-[2rem] border border-base-300 bg-base-100 p-8"
              >
                <span className="text-sm font-black text-base-content/30">
                  {value.number}
                </span>

                <h3 className="mt-8 text-2xl font-black">
                  {value.title}
                </h3>

                <p className="mt-4 leading-7 text-base-content/60">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="rounded-[2rem] border border-base-300 p-8 md:p-12">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
            Programmes
          </span>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Les formations Mysoft Academia
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-base-content/60">
            Les programmes détaillés de Mysoft Academia seront présentés dans
            cette section : formations, parcours, modalités et prochaines
            sessions.
          </p>

          <div className="mt-10 rounded-2xl bg-base-200 p-6">
            <p className="font-semibold">
              Programmes à venir
            </p>

            <p className="mt-2 text-base-content/50">
              Cette section est prête à accueillir les programmes officiels
              de Mysoft Academia.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="rounded-[2rem] bg-neutral px-8 py-16 text-center text-neutral-content md:px-16">
          <h2 className="text-4xl font-black md:text-5xl">
            Intéressé par Mysoft Academia ?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/60">
            Contactez-nous pour découvrir les prochaines opportunités de
            formation.
          </p>

          <Link href="/contact" className="btn mt-8">
            Nous contacter
          </Link>
        </div>
      </section>
    </div>
  );
}