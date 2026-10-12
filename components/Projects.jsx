import Link from "next/link";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { api } from "../convex/_generated/api";
import { fetchPublished } from "@/lib/content";

const defaultProjects = [
  {
    title: "Probs",
    category: "Plateforme numérique",
    description:
      "Plateforme de gestion des plaintes et réclamations utilisant l'intelligence artificielle.",
    technologies: ["IA", "Web"],
    href: "/projects/probs",
  },
];

export default async function Projects() {
  const published = await fetchPublished(api.projects.listPublished);
  const projects = published.length > 0
    ? published.slice(0, 3).map((p) => ({
        title: p.title,
        category: p.category,
        description: p.description,
        technologies: p.technologies,
        href: `/projects/${p.slug}`,
      }))
    : defaultProjects;

  return (
    <section className="bg-base-200 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">

        <SectionHeading
          eyebrow="Nos réalisations"
          title="Des projets qui répondent à des problématiques réelles."
          description="Découvrez les solutions que nous avons conçues et développées."
        />

        <div className="mt-14">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              {...project}
            />
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/projects"
            className="btn btn-outline rounded-full"
          >
            Toutes nos réalisations →
          </Link>
        </div>

      </div>
    </section>
  );
}