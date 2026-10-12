import Link from "next/link";


const features = [
  {
    number: "01",
    title: "Gestion des plaintes",
    description:
      "Centraliser les plaintes et réclamations dans un environnement numérique dédié.",
  },
  {
    number: "02",
    title: "Intelligence artificielle",
    description:
      "Mettre l'intelligence artificielle au service du traitement et de l'organisation des plaintes.",
  },
  {
    number: "03",
    title: "Suivi",
    description:
      "Faciliter le suivi des réclamations et leur traitement au sein de l'organisation.",
  },
  {
    number: "04",
    title: "Centralisation",
    description:
      "Réunir les informations nécessaires dans une même plateforme.",
  },
];

const steps = [
  {
    number: "01",
    title: "Une plainte est enregistrée",
    description:
      "La réclamation est introduite dans la plateforme.",
  },
  {
    number: "02",
    title: "Les données sont organisées",
    description:
      "Les informations sont structurées afin de faciliter leur exploitation.",
  },
  {
    number: "03",
    title: "L'IA intervient",
    description:
      "L'intelligence artificielle contribue au traitement des informations.",
  },
  {
    number: "04",
    title: "Le traitement est suivi",
    description:
      "Les équipes disposent d'un environnement permettant de suivre les réclamations.",
  },
];

const audiences = [
  "Organisations",
  "Institutions",
  "Entreprises",
  "Structures recevant des réclamations",
];

export const metadata = {
  title: "Probs - Gestion intelligente des réclamations",
  description:
    "Decouvrez probs, la solution Mysoft dédiée à la gestion intelligente des réclamations.",
};



export default function ProbsPage() {
  return (
    <div className="bg-base-100">
      {/* HERO */}
      <section className="relative overflow-hidden bg-neutral text-neutral-content">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="flex flex-wrap gap-3">
                <span className="badge badge-outline border-white/30 px-4 py-3 text-white">
                  Produit Mysoft
                </span>

                <span className="badge badge-outline border-white/30 px-4 py-3 text-white">
                  Intelligence artificielle
                </span>
              </div>

              <h1 className="mt-8 text-6xl font-black tracking-tight md:text-8xl">
                Probs<span className="text-white/40">.</span>
              </h1>

              <p className="mt-6 max-w-xl text-xl leading-9 text-white/70">
                Une plateforme de gestion des plaintes utilisant
                l'intelligence artificielle pour améliorer le traitement et
                le suivi des réclamations.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact?demo=true"
                  className="btn bg-white text-black hover:bg-white/90"
                >
                  Demander une démo
                </Link>

                <a
                  href="#fonctionnalites"
                  className="btn btn-outline border-white/30 text-white hover:border-white hover:bg-white hover:text-black"
                >
                  Découvrir Probs
                </a>
              </div>
            </div>

            {/* PRODUCT MOCKUP */}
            <div className="relative">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-2xl backdrop-blur">
                <div className="rounded-[1.5rem] bg-base-100 p-5 text-base-content">
                  <div className="flex items-center justify-between border-b border-base-300 pb-5">
                    <div>
                      <div className="text-xl font-black">PROBS</div>
                      <div className="text-xs text-base-content/40">
                        Complaint Management
                      </div>
                    </div>

                    <div className="h-10 w-10 rounded-full bg-base-200" />
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-base-200 p-5">
                      <p className="text-xs text-base-content/50">
                        Plaintes
                      </p>
                      <p className="mt-2 text-3xl font-black">---</p>
                    </div>

                    <div className="rounded-2xl bg-base-200 p-5">
                      <p className="text-xs text-base-content/50">
                        En traitement
                      </p>
                      <p className="mt-2 text-3xl font-black">---</p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl bg-base-200 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">
                        Réclamations récentes
                      </span>
                      <span className="text-xs text-base-content/40">
                        Voir tout
                      </span>
                    </div>

                    <div className="mt-5 space-y-3">
                      {[1, 2, 3].map((item) => (
                        <div
                          key={item}
                          className="h-12 rounded-xl bg-base-300/60"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
              Le problème
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight md:text-5xl">
              Les plaintes ne devraient pas se perdre dans le processus.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-base-content/60">
            <p>
              La gestion des plaintes peut devenir complexe lorsque les
              informations sont dispersées entre plusieurs canaux et
              processus.
            </p>

            <p>
              Probs propose un environnement numérique pensé pour centraliser
              et faciliter la gestion des réclamations.
            </p>

            <p>
              L'objectif est simple : rendre le processus plus structuré,
              plus accessible et plus exploitable.
            </p>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="bg-base-200/50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
              Notre réponse
            </span>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Une plateforme. Un processus. Une meilleure visibilité.
            </h2>

            <p className="mt-6 text-lg leading-8 text-base-content/60">
              Probs combine plateforme numérique et intelligence artificielle
              pour apporter une nouvelle approche à la gestion des plaintes.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
            Fonctionnement
          </span>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Comment fonctionne Probs ?
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-3xl border border-base-300 p-7"
            >
              <span className="text-sm font-black text-base-content/30">
                {step.number}
              </span>

              <h3 className="mt-8 text-xl font-bold">{step.title}</h3>

              <p className="mt-4 leading-7 text-base-content/60">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="fonctionnalites" className="bg-base-200/50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
              Fonctionnalités
            </span>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Pensé autour du traitement des réclamations.
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="rounded-[2rem] border border-base-300 bg-base-100 p-8 md:p-10"
              >
                <span className="text-sm font-bold text-base-content/30">
                  {feature.number}
                </span>

                <h3 className="mt-8 text-2xl font-black">
                  {feature.title}
                </h3>

                <p className="mt-4 max-w-lg leading-7 text-base-content/60">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIENCE */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
              Pour qui ?
            </span>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Pour les organisations qui prennent les réclamations au sérieux.
            </h2>

            <p className="mt-6 text-lg leading-8 text-base-content/60">
              Probs peut s'adresser aux structures qui souhaitent mieux
              organiser leur processus de gestion des plaintes.
            </p>
          </div>

          <div className="grid gap-4">
            {audiences.map((audience, index) => (
              <div
                key={audience}
                className="flex items-center gap-5 rounded-2xl border border-base-300 p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral font-bold text-neutral-content">
                  {index + 1}
                </span>

                <span className="font-semibold">{audience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="bg-neutral text-neutral-content">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/40">
                Technologie
              </span>

              <h2 className="mt-5 text-4xl font-black md:text-5xl">
                L'IA au service d'un besoin concret.
              </h2>
            </div>

            <div>
              <p className="text-lg leading-8 text-white/60">
                Probs exploite l'intelligence artificielle dans le cadre de
                la gestion des plaintes. Les technologies et l'architecture
                détaillées pourront être présentées ici lorsque les
                informations officielles du produit seront finalisées.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="badge badge-outline border-white/20 px-4 py-3 text-white">
                  IA
                </span>

                <span className="badge badge-outline border-white/20 px-4 py-3 text-white">
                  Web
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="rounded-[2rem] border border-base-300 p-8 md:p-12">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
            Impact
          </span>

          <h2 className="mt-5 max-w-3xl text-4xl font-black md:text-5xl">
            Une solution déjà inscrite dans la vision produit de Mysoft.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-base-content/60">
            Probs constitue l'un des produits identifiés dans le projet de
            refonte du site institutionnel de Mysoft. Cette page pourra être
            enrichie avec des données d'impact, des résultats et des
            témoignages lorsque ceux-ci seront disponibles.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="rounded-[2rem] bg-base-200 px-8 py-16 text-center md:px-16">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
            Probs
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black md:text-5xl">
            Vous souhaitez découvrir Probs ?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-base-content/60">
            Contactez Mysoft pour échanger autour de la solution et demander
            une démonstration.
          </p>

          <Link
            href="/contact?demo=true"
            className="btn btn-neutral mt-8"
          >
            Demander une démo
          </Link>
        </div>
      </section>
    </div>
  );
}