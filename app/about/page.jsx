import Link from "next/link";

const values = [
  {
    number: "01",
    title: "Innovation",
    description:
      "Explorer la technologie pour créer des solutions adaptées aux besoins réels.",
  },
  {
    number: "02",
    title: "Utilité",
    description:
      "Mettre la technologie au service de problèmes concrets et de personnes réelles.",
  },
  {
    number: "03",
    title: "Excellence",
    description:
      "Chercher constamment à améliorer la qualité de nos produits et de notre travail.",
  },
  {
    number: "04",
    title: "Impact",
    description:
      "Construire des solutions capables de contribuer positivement à notre environnement.",
  },
];

const timeline = [
  {
    year: "01",
    title: "L'idée",
    description:
      "Mysoft naît d'une volonté de contribuer à la transformation numérique à travers la technologie.",
  },
  {
    year: "02",
    title: "La construction",
    description:
      "Une équipe se forme autour de compétences complémentaires dans le développement, l'intelligence artificielle et la communication.",
  },
  {
    year: "03",
    title: "Les premières solutions",
    description:
      "Mysoft commence à transformer ses idées en produits et projets numériques concrets.",
  },
  {
    year: "04",
    title: "La vision",
    description:
      "Construire une startup technologique capable de développer des solutions adaptées au contexte local et au-delà.",
  },
];


export const metadata = {
  title: "À propos de Mysoft",
  description:
    "Découvrez l'histoire, la mission, la vision et les valeurs de Mysoft, startup technologique basée à Kinshasa.",
};

export default function AboutPage() {
  return (
    <div className="bg-base-100">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-base-200/70 via-base-100 to-base-100" />

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl">
            <span className="badge badge-neutral mb-6 px-4 py-3">
              À propos de Mysoft
            </span>

            <h1 className="text-5xl font-black tracking-tight md:text-7xl">
              Nous voulons construire avec la technologie.
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-9 text-base-content/60">
              Mysoft est une startup technologique qui développe des
              solutions numériques pour répondre à des besoins concrets.
            </p>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
              Notre histoire
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight md:text-5xl">
              Une idée née sur les bancs de l'UPC.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-base-content/65">
            <p>
              Mysoft est née de la volonté de deux étudiants de l'Université
              Protestante au Congo de contribuer à la digitalisation des
              services publics et, plus largement, à la transformation
              numérique.
            </p>

            <p>
              Cette ambition a progressivement donné naissance à une équipe
              réunissant plusieurs compétences autour d'un même objectif :
              utiliser la technologie pour concevoir des solutions utiles.
            </p>

            <p>
              Aujourd'hui, Mysoft développe des produits, accompagne des
              projets numériques et cherche à faire émerger des solutions
              adaptées aux réalités de son environnement.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="bg-neutral text-neutral-content">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/40">
                Notre mission
              </span>

              <h2 className="mt-5 text-4xl font-black md:text-5xl">
                Transformer les problèmes en solutions numériques utiles.
              </h2>

              <p className="mt-6 text-lg leading-8 text-white/60">
                Notre mission est de concevoir et développer des solutions
                technologiques capables de répondre à des besoins concrets
                tout en restant accessibles, pertinentes et évolutives.
              </p>
            </div>

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/40">
                Notre vision
              </span>

              <h2 className="mt-5 text-4xl font-black md:text-5xl">
                Participer à la construction d'un avenir plus numérique.
              </h2>

              <p className="mt-6 text-lg leading-8 text-white/60">
                Nous voulons contribuer à l'émergence d'un écosystème
                technologique capable de créer de la valeur localement et de
                porter des solutions au-delà des frontières.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
            Nos valeurs
          </span>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Ce qui guide notre manière de construire.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {values.map((value) => (
            <div
              key={value.number}
              className="rounded-[2rem] border border-base-300 p-8 md:p-10"
            >
              <span className="text-sm font-black text-base-content/30">
                {value.number}
              </span>

              <h3 className="mt-8 text-2xl font-black">
                {value.title}
              </h3>

              <p className="mt-4 max-w-xl text-lg leading-8 text-base-content/60">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-base-200/50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
              Notre parcours
            </span>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              De l'idée à la construction.
            </h2>
          </div>

          <div className="mx-auto mt-16 max-w-4xl">
            <div className="space-y-6">
              {timeline.map((item) => (
                <div
                  key={item.year}
                  className="grid gap-6 rounded-[2rem] border border-base-300 bg-base-100 p-8 md:grid-cols-[100px_1fr]"
                >
                  <div className="text-3xl font-black text-base-content/20">
                    {item.year}
                  </div>

                  <div>
                    <h3 className="text-2xl font-black">
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-base-content/60">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEAM CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="rounded-[2rem] bg-base-200 p-8 md:p-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
                L'équipe
              </span>

              <h2 className="mt-4 text-3xl font-black md:text-4xl">
                Derrière Mysoft, il y a des personnes.
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-base-content/60">
                Découvrez les personnes qui participent à la construction de
                Mysoft.
              </p>
            </div>

            <Link href="/team" className="btn btn-neutral">
              Découvrir l'équipe →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}