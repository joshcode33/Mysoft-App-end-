export default function Stats() {
  return (
    <section className="border-y border-base-200 bg-base-100" aria-labelledby="approche-title">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-2xl border border-base-200 bg-base-100 p-6 text-center sm:grid-cols-3 sm:p-8">
          <div>
            <h2 id="approche-title" className="text-lg font-bold">Des besoins réels</h2>
            <p className="mt-2 text-sm leading-6 text-base-content/55">Chaque projet commence par l’écoute et la compréhension du contexte.</p>
          </div>
          <div>
            <h2 className="text-lg font-bold">Des solutions utiles</h2>
            <p className="mt-2 text-sm leading-6 text-base-content/55">Produits et services sont pensés pour être clairs, accessibles et évolutifs.</p>
          </div>
          <div>
            <h2 className="text-lg font-bold">Une collaboration ouverte</h2>
            <p className="mt-2 text-sm leading-6 text-base-content/55">Mysoft avance avec les organisations qui souhaitent construire des réponses durables.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
