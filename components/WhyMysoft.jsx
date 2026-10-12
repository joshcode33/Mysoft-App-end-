const reasons = [
  {
    number: "01",
    title: "Comprendre avant de développer",
    description:
      "Nous partons du besoin réel pour concevoir une solution adaptée au contexte de chaque organisation.",
  },
  {
    number: "02",
    title: "Technologie utile",
    description:
      "Nous utilisons la technologie pour résoudre des problèmes concrets et créer de la valeur.",
  },
  {
    number: "03",
    title: "Une vision locale",
    description:
      "Notre connaissance du contexte congolais nous permet de concevoir des solutions adaptées à notre environnement.",
  },
  {
    number: "04",
    title: "Construire pour durer",
    description:
      "Nous privilégions des solutions modernes, évolutives et pensées pour accompagner la croissance.",
  },
];

export default function WhyMysoft() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Pourquoi Mysoft ?
            </p>

            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
              La technologie doit résoudre de vrais problèmes.
            </h2>

            <p className="mt-6 leading-8 text-base-content/60">
              Nous combinons compréhension des besoins, technologie et
              innovation pour construire des solutions numériques utiles.
            </p>
          </div>

          <div className="grid gap-0 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div
                key={reason.number}
                className="border-b border-base-300 p-7 first:pt-0 sm:border-l sm:first:pt-7"
              >
                <span className="text-sm font-bold text-primary">
                  {reason.number}
                </span>

                <h3 className="mt-6 text-xl font-black">
                  {reason.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-base-content/60">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}