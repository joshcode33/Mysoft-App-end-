import { api } from "../convex/_generated/api";
import { fetchPublished } from "@/lib/content";

export default async function Trust() {
  const partners = await fetchPublished(api.partners.listPublished);
  if (partners.length > 0) {
    return (
      <section className="border-y border-base-300 py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">Ils collaborent avec nous</p>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {partners.map((p) => (
              <li key={p._id} className="text-lg font-bold text-base-content/70">
                {p.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.logoUrl} alt={p.name} className="h-12 w-auto object-contain" />
                ) : (
                  p.name
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="border-y border-base-300 py-20">
      <div className="mx-auto max-w-7xl px-6 text-center">

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-base-content/40">
          Construisons ensemble
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-black sm:text-4xl">
          Des collaborations qui créent un impact durable.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-base-content/60">
          Aucun partenariat externe formel n’est documenté à ce jour.
          Mysoft est ouvert aux échanges avec les organisations qui souhaitent
          explorer une collaboration pertinente.
        </p>

        <div className="mt-10 rounded-3xl border border-dashed border-base-300 p-10">
          <p className="font-semibold text-base-content/50">
            Votre organisation pourrait faire partie de notre prochaine
            collaboration.
          </p>
        </div>

      </div>
    </section>
  );
}
