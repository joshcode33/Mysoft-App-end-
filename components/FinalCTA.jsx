import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-neutral px-8 py-16 text-neutral-content sm:px-16 sm:py-20">

        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-60">
              Parlons de votre projet
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Et si votre prochaine solution numérique commençait ici ?
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 opacity-70">
              Présentez-nous votre besoin. Ensemble, nous pouvons transformer
              une idée en solution concrète.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">

            <Link
              href="/contact"
              className="btn btn-primary rounded-full px-7"
            >
              Nous contacter
            </Link>

            <Link
              href="/contact?demo=true"
              className="btn btn-outline rounded-full border-neutral-content/30 px-7 text-neutral-content hover:text-neutral"
            >
              Demander une démo
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}