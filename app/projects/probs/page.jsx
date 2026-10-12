import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Centralisation",
    text: "Les réclamations sont regroupées dans un environnement numérique unique.",
  },
  {
    number: "02",
    title: "Analyse",
    text: "L'intelligence artificielle intervient pour faciliter l'analyse et le traitement des informations.",
  },
  {
    number: "03",
    title: "Suivi",
    text: "La plateforme permet de mieux structurer le parcours d'une réclamation.",
  },
  {
    number: "04",
    title: "Décision",
    text: "Les informations structurées peuvent aider les équipes à mieux comprendre les problèmes rencontrés.",
  },
];

const steps = [
  {
    number: "01",
    title: "Soumission",
    text: "Une réclamation est introduite dans la plateforme.",
  },
  {
    number: "02",
    title: "Traitement",
    text: "Les informations sont organisées et préparées pour leur traitement.",
  },
  {
    number: "03",
    title: "Analyse intelligente",
    text: "L'IA peut contribuer à l'analyse des informations disponibles.",
  },
  {
    number: "04",
    title: "Suivi",
    text: "La réclamation poursuit son parcours au sein de la plateforme.",
  },
];

export const metadata = {
  title: "Probs — Étude de cas",
  description:
    "Découvrez le projet Probs, son contexte, la problématique abordée, la solution conçue et les technologies utilisées.",
};

export default function ProbsProjectPage() {
  return (
    <div className="bg-base-100">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-base-200 bg-neutral text-neutral-content">

        <div className="absolute -right-32 top-0 h-[500px] w-[500px] rounded-full bg-primary/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">

          <Link
            href="/projects"
            className="mb-10 inline-flex items-center gap-2 text-sm text-neutral-content/60 transition hover:text-neutral-content"
          >
            ← Retour aux réalisations
          </Link>

          <div className="max-w-5xl">

            <div className="flex flex-wrap gap-3">
              <span className="badge badge-primary badge-lg">
                Projet
              </span>

              <span className="badge badge-outline badge-lg border-neutral-content/20 text-neutral-content">
                Intelligence artificielle
              </span>

              <span className="badge badge-outline badge-lg border-neutral-content/20 text-neutral-content">
                Web
              </span>
            </div>

            <h1 className="mt-8 text-6xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
              Probs.
            </h1>

            <p className="mt-8 max-w-3xl text-xl leading-9 text-neutral-content/70">
              Une plateforme intelligente pensée pour améliorer la gestion
              et le traitement des réclamations.
            </p>

          </div>

        </div>
      </section>

      {/* CONTEXT */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Le contexte
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Quand la gestion d'une réclamation devient un problème.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-base-content/70">

            <p>
              Les réclamations constituent une source importante
              d'informations pour comprendre les difficultés rencontrées
              par les utilisateurs ou les citoyens.
            </p>

            <p>
              Pourtant, lorsque ces informations sont difficiles à
              centraliser, organiser ou analyser, leur traitement peut
              devenir plus complexe.
            </p>

            <p>
              C'est dans cette logique que Mysoft a conçu Probs :
              une plateforme destinée à structurer la gestion des
              réclamations et à intégrer l'intelligence artificielle
              dans leur traitement.
            </p>

          </div>

        </div>
      </section>

      {/* PROBLEM */}
      <section className="bg-base-200/50 px-6 py-24 lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Le problème
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Transformer des réclamations dispersées en informations
              exploitables.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {[
              {
                title: "Centralisation",
                text: "Les informations doivent pouvoir être regroupées dans un même environnement.",
              },
              {
                title: "Organisation",
                text: "Les réclamations doivent être structurées pour faciliter leur traitement.",
              },
              {
                title: "Analyse",
                text: "Les informations peuvent être exploitées afin de mieux comprendre les problèmes.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-base-300 bg-base-100 p-8"
              >
                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-base-content/65">
                  {item.text}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* SOLUTION */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              La solution
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Probs met la technologie au service du traitement des
              réclamations.
            </h2>

            <p className="mt-6 text-lg leading-8 text-base-content/65">
              La plateforme rassemble les éléments nécessaires au suivi
              des réclamations et introduit une couche d'intelligence
              artificielle destinée à faciliter leur analyse.
            </p>

            <div className="mt-8">
              <Link
                href="/solutions/probs"
                className="btn btn-outline rounded-full px-7"
              >
                Découvrir Probs
              </Link>
            </div>

          </div>

          {/* DASHBOARD */}
          <div className="rounded-[2rem] border border-base-300 bg-base-200 p-4 shadow-xl">

            <div className="overflow-hidden rounded-2xl bg-base-100">

              <div className="flex items-center justify-between border-b border-base-200 px-6 py-5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-base-content/40">
                    Dashboard
                  </p>

                  <h3 className="mt-1 font-bold">
                    Probs
                  </h3>
                </div>

                <div className="badge badge-primary">
                  IA
                </div>
              </div>

              <div className="grid gap-4 p-6 sm:grid-cols-3">

                <div className="rounded-2xl bg-primary/10 p-5">
                  <p className="text-xs text-base-content/50">
                    Réclamations
                  </p>
                  <p className="mt-2 text-3xl font-bold">
                    —
                  </p>
                </div>

                <div className="rounded-2xl bg-base-200 p-5">
                  <p className="text-xs text-base-content/50">
                    En traitement
                  </p>
                  <p className="mt-2 text-3xl font-bold">
                    —
                  </p>
                </div>

                <div className="rounded-2xl bg-base-200 p-5">
                  <p className="text-xs text-base-content/50">
                    Analysées
                  </p>
                  <p className="mt-2 text-3xl font-bold">
                    —
                  </p>
                </div>

              </div>

              <div className="px-6 pb-6">
                <div className="rounded-2xl border border-base-200 p-6">

                  <div className="flex items-center justify-between">
                    <span className="font-semibold">
                      Activité
                    </span>

                    <span className="text-xs text-base-content/40">
                      Aperçu
                    </span>
                  </div>

                  <div className="mt-8 flex h-32 items-end gap-3">
                    {[45, 65, 40, 80, 55, 90, 70].map((height, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-t-lg bg-primary/20"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-neutral px-6 py-24 text-neutral-content lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Fonctionnement
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Une approche pensée autour du parcours de la réclamation.
            </h2>

          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-neutral-content/10 bg-neutral-content/10 md:grid-cols-2">

            {features.map((feature) => (
              <div
                key={feature.number}
                className="bg-neutral p-8 lg:p-10"
              >
                <span className="text-sm font-bold text-primary">
                  {feature.number}
                </span>

                <h3 className="mt-8 text-2xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-neutral-content/60">
                  {feature.text}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* WORKFLOW */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="max-w-3xl">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Parcours
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            De la réclamation à son traitement.
          </h2>

        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-3xl border border-base-300 p-7"
            >

              <span className="text-sm font-bold text-primary">
                {step.number}
              </span>

              <h3 className="mt-8 text-xl font-bold">
                {step.title}
              </h3>

              <p className="mt-4 leading-7 text-base-content/65">
                {step.text}
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="bg-base-200/50 px-6 py-24 lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-2">

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Technologie
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                L'IA comme outil, pas comme finalité.
              </h2>
            </div>

            <div>
              <p className="text-lg leading-8 text-base-content/65">
                Probs associe une expérience web à des capacités
                d'intelligence artificielle afin de contribuer au
                traitement et à l'analyse des réclamations.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {["Web", "Intelligence artificielle"].map((tech) => (
                  <span
                    key={tech}
                    className="badge badge-lg border-base-300 bg-base-100 px-5 py-4"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* IMPACT */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="rounded-[2rem] border border-base-300 p-8 lg:p-14">

          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Impact
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Un projet construit autour d'un besoin concret.
            </h2>

            <p className="mt-6 text-lg leading-8 text-base-content/65">
              Probs illustre la volonté de Mysoft de développer des
              solutions technologiques répondant à des problématiques
              réelles, plutôt que de créer de la technologie pour la
              technologie.
            </p>

          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl bg-base-200 p-6">
              <p className="text-sm font-medium text-base-content/50">
                Domaine
              </p>
              <p className="mt-2 text-xl font-bold">
                Gestion des réclamations
              </p>
            </div>

            <div className="rounded-2xl bg-base-200 p-6">
              <p className="text-sm font-medium text-base-content/50">
                Technologie
              </p>
              <p className="mt-2 text-xl font-bold">
                Intelligence artificielle
              </p>
            </div>

            <div className="rounded-2xl bg-base-200 p-6">
              <p className="text-sm font-medium text-base-content/50">
                Type
              </p>
              <p className="mt-2 text-xl font-bold">
                Plateforme web
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 lg:px-8">

        <div className="mx-auto max-w-7xl rounded-[2rem] bg-primary px-8 py-16 text-primary-content lg:px-16">

          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">

            <div className="max-w-2xl">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] opacity-70">
                Mysoft
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Vous avez un problème à résoudre ?
              </h2>

              <p className="mt-5 text-lg opacity-80">
                Parlons de votre besoin et imaginons ensemble une solution.
              </p>

            </div>

            <Link
              href="/contact"
              className="btn btn-neutral rounded-full px-8"
            >
              Nous contacter
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}