import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchQuery } from "convex/nextjs";
import { api } from "../../../convex/_generated/api";

export const dynamic = "force-dynamic";

// Solutions ajoutées depuis l'administration. Les pages statiques existantes
// (/solutions/probs, /solutions/academia) gardent la priorité sur cette route.
async function loadSolution(slug) {
  try {
    const solutions = await fetchQuery(api.solutions.listPublished, {});
    return solutions.find((s) => s.slug === slug) ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const solution = await loadSolution(slug);
  if (!solution) return { title: "Solution introuvable" };
  return { title: solution.name, description: solution.tagline };
}

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  const solution = await loadSolution(slug);
  if (!solution) notFound();

  return (
    <article className="mx-auto max-w-4xl px-6 py-24">
      <Link href="/solutions" className="text-sm font-semibold text-primary">
        ← Toutes nos solutions
      </Link>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        {solution.category && <span className="badge badge-primary badge-outline">{solution.category}</span>}
        {solution.badge && <span className="badge badge-neutral">{solution.badge}</span>}
      </div>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{solution.name}</h1>
      <p className="mt-6 text-xl leading-8 text-base-content/70">{solution.tagline}</p>
      {solution.description && (
        <p className="mt-8 whitespace-pre-wrap leading-8 text-base-content/70">{solution.description}</p>
      )}
      <div className="mt-10 flex flex-wrap gap-4">
        {solution.url && (
          <a href={solution.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Visiter le site
          </a>
        )}
        <Link href="/contact" className="btn btn-outline">
          Nous contacter
        </Link>
      </div>
    </article>
  );
}
