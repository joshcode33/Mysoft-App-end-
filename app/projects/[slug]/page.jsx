import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchQuery } from "convex/nextjs";
import { api } from "../../../convex/_generated/api";

export const dynamic = "force-dynamic";

// Les projets publiés depuis l'administration. (La page statique /projects/probs
// existante garde la priorité sur cette route dynamique.)
async function loadProject(slug) {
  try {
    const projects = await fetchQuery(api.projects.listPublished, {});
    return projects.find((p) => p.slug === slug) ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await loadProject(slug);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: project.seoTitle || project.title,
    description: project.seoDescription || project.description.slice(0, 160),
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = await loadProject(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-4xl px-6 py-24">
      <Link href="/projects" className="text-sm font-semibold text-primary">
        ← Toutes nos réalisations
      </Link>
      <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-primary">{project.category}</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
      {project.coverImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.coverImageUrl} alt="" className="mt-8 w-full rounded-2xl object-cover" />
      )}
      <p className="mt-8 whitespace-pre-wrap text-lg leading-8 text-base-content/70">{project.description}</p>

      {project.technologies.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <li key={t} className="badge badge-lg border-base-300 bg-base-200">
              {t}
            </li>
          ))}
        </ul>
      )}

      {project.results && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Résultats</h2>
          <p className="mt-3 whitespace-pre-wrap leading-8 text-base-content/70">{project.results}</p>
        </section>
      )}

      {project.imagesUrls?.length > 0 && (
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {project.imagesUrls.map((url, i) =>
            url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={url} alt="" className="w-full rounded-2xl object-cover" />
            ) : null,
          )}
        </div>
      )}
    </article>
  );
}
