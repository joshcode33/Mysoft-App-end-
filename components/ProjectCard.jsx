import Link from "next/link";

export default function ProjectCard({
  title,
  category,
  description,
  technologies,
  href,
}) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-base-300 bg-base-100">

      {/* Image / aperçu */}
      <div className="relative aspect-[16/10] overflow-hidden bg-base-200">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/10 transition duration-500 group-hover:scale-105" />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl font-black tracking-tight">
            {title}
          </span>
        </div>
      </div>

      {/* Contenu */}
      <div className="p-7 sm:p-8">

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-bold text-primary">
            {category}
          </span>

          <div className="flex flex-wrap justify-end gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full bg-base-200 px-3 py-1 text-xs font-medium"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <h3 className="mt-6 text-2xl font-black">
          {title}
        </h3>

        <p className="mt-3 leading-7 text-base-content/60">
          {description}
        </p>

        <Link
          href={href}
          className="mt-7 inline-flex font-bold transition-all group-hover:gap-3"
        >
          Voir l'étude de cas →
        </Link>

      </div>
    </article>
  );
}