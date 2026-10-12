import Link from "next/link";

export default function ProductCard({
  name,
  category,
  description,
  href,
  number,
}) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-base-300 bg-base-100 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-10">

      <div className="flex items-start justify-between">
        <span className="text-sm font-bold text-base-content/40">
          {number}
        </span>

        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
          {category}
        </span>
      </div>

      <h3 className="mt-16 text-3xl font-black">
        {name}
      </h3>

      <p className="mt-4 max-w-md leading-7 text-base-content/60">
        {description}
      </p>

      <Link
        href={href}
        className="mt-8 inline-flex items-center gap-2 font-bold transition group-hover:gap-4"
      >
        Découvrir
        <span>→</span>
      </Link>

    </article>
  );
}