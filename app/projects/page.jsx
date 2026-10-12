import Link from "next/link";
import { api } from "../../convex/_generated/api";
import { fetchPublished, pad } from "@/lib/content";

export const dynamic = "force-dynamic";

const defaultProjects = [
  {
    id: "probs",
    number: "01",
    category: "Produit / Intelligence artificielle",
    title: "Probs",
    description:
      "Une plateforme intelligente conçue pour améliorer la gestion et le traitement des réclamations.",
    technologies: ["IA", "Web"],
    status: "Statut de déploiement à confirmer",
    href: "/projects/probs",
  },
];

const principles = [
  {
    number: "01",
    title: "Comprendre le problème",
    text: "Nous commençons par comprendre le besoin réel avant de choisir une technologie.",
  },
  {
    number: "02",
    title: "Concevoir une solution",
    text: "Nous transformons le besoin identifié en une expérience numérique claire et utilisable.",
  },
  {
    number: "03",
    title: "Construire",
    text: "Nous développons la solution en privilégiant la pertinence, la simplicité et la durabilité.",
  },
  {
    number: "04",
    title: "Faire évoluer",
    text: "Un projet numérique doit pouvoir évoluer avec les besoins de ses utilisateurs.",
  },
];


export const metadata = {
  title: "Réalisations et projets",
  description:
    "Découvrez les projets et réalisations technologiques de Mysoft.",
};

export default async function ProjectsPage() {
  const published = await fetchPublished(api.projects.listPublished);
  const projects = published.length > 0
    ? published.map((p, i) => ({
        id: p.slug,
        number: pad(i),
        category: p.category,
        title: p.title,
        description: p.description,
        technologies: p.technologies,
        status: "",
        href: `/projects/${p.slug}`,
      }))
    : defaultProjects;

  return (
    <div className="bg-base-100">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-base-200">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl">

            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Nos réalisations
            </p>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Des idées transformées
              <span className="block text-primary">
                en projets concrets.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-base-content/70">
              Découvrez les projets à travers lesquels Mysoft met la
              technologie au service de problèmes concrets.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#projects"
                className="btn btn-primary rounded-full px-7"
              >
                Voir nos projets
              </Link>

              <Link
                href="/contact"
                className="btn btn-outline rounded-full px-7"
              >
                Démarrer un projet
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Notre approche
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Nous ne montrons pas seulement ce que nous avons développé.
            </h2>
          </div>

          <p className="text-lg leading-8 text-base-content/65">
            Chaque réalisation doit permettre de comprendre le problème
            initial, la solution imaginée et la manière dont la technologie
            intervient pour répondre au besoin.
          </p>

        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="bg-base-200/40 px-6 py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-14">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Portfolio
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Nos projets
            </h2>
          </div>

          <div className="grid gap-8">

            {projects.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-[2rem] border border-base-300 bg-base-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="grid lg:grid-cols-2">

                  {/* VISUAL */}
                  <div className="relative min-h-[420px] overflow-hidden bg-neutral">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-black/30" />

{project.status && (
                    <div className="absolute left-8 top-8">
                      <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur">
                        {project.status}
                      </span>
                    </div>
)}

                    {/* Mock interface */}
                    <div className="absolute bottom-0 left-8 right-8 top-24 overflow-hidden rounded-t-2xl border border-white/10 bg-base-100 shadow-2xl">

                      <div className="flex h-12 items-center justify-between border-b border-base-200 px-5">
                        <div className="flex gap-2">
                          <span className="h-2.5 w-2.5 rounded-full bg-error" />
                          <span className="h-2.5 w-2.5 rounded-full bg-warning" />
                          <span className="h-2.5 w-2.5 rounded-full bg-success" />
                        </div>

                        <div className="h-2 w-24 rounded-full bg-base-300" />
                      </div>

                      <div className="grid h-full grid-cols-[80px_1fr]">
                        <div className="border-r border-base-200 bg-base-200/50 p-4">
                          <div className="space-y-4">
                            <div className="h-8 rounded-lg bg-primary/20" />
                            <div className="h-8 rounded-lg bg-base-300" />
                            <div className="h-8 rounded-lg bg-base-300" />
                            <div className="h-8 rounded-lg bg-base-300" />
                          </div>
                        </div>

                        <div className="p-6">
                          <div className="h-6 w-40 rounded bg-base-300" />

                          <div className="mt-6 grid grid-cols-3 gap-3">
                            <div className="h-20 rounded-xl bg-primary/10" />
                            <div className="h-20 rounded-xl bg-base-200" />
                            <div className="h-20 rounded-xl bg-base-200" />
                          </div>

                          <div className="mt-5 h-32 rounded-xl bg-base-200" />
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-col justify-between p-8 lg:p-12">

                    <div>

                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm font-semibold text-primary">
                          {project.number}
                        </span>

                        <span className="text-xs font-medium uppercase tracking-wider text-base-content/50">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-8 text-4xl font-bold">
                        {project.title}
                      </h3>

                      <p className="mt-5 text-lg leading-8 text-base-content/65">
                        {project.description}
                      </p>

                      <div className="mt-8 flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="badge badge-lg border-base-300 bg-base-200"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                    </div>

                    <div className="mt-12">
                      <Link
                        href={project.href}
                        className="btn btn-primary rounded-full px-7 transition-transform group-hover:translate-x-1"
                      >
                        Voir l'étude de cas →
                      </Link>
                    </div>

                  </div>

                </div>
              </article>
            ))}

          </div>

        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Comment nous travaillons
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Derrière chaque projet, une démarche.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {principles.map((principle) => (
            <div
              key={principle.number}
              className="rounded-3xl border border-base-300 p-7"
            >
              <span className="text-sm font-bold text-primary">
                {principle.number}
              </span>

              <h3 className="mt-8 text-xl font-bold">
                {principle.title}
              </h3>

              <p className="mt-4 leading-7 text-base-content/65">
                {principle.text}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-neutral px-8 py-16 text-neutral-content lg:px-16">

          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">

            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Votre projet
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Et si votre idée devenait notre prochaine réalisation ?
              </h2>
            </div>

            <Link
              href="/contact"
              className="btn btn-primary rounded-full px-8"
            >
              Parlons de votre projet
            </Link>

          </div>

        </div>
      </section>

    </div>
  );
}
