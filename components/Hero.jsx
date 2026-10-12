import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-base-100">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-base-300 bg-base-200/60 px-3 py-1.5 text-sm font-medium">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Startup technologique congolaise
            </div>

            <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight text-base-content sm:text-5xl md:text-6xl lg:text-7xl">
              Nous transformons vos idées en{" "}
              <span className="text-primary">solutions.</span>
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-base-content/65 sm:text-lg sm:leading-8">
              Mysoft conçoit des solutions technologiques et accompagne les
              organisations dans leur transformation numérique.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/solutions"
                className="btn btn-primary h-12 rounded-xl px-6 text-base font-semibold sm:h-13"
              >
                Découvrir nos solutions
              </Link>

              <Link
                href="/contact?demo=true"
                className="btn btn-outline h-12 rounded-xl px-6 text-base font-semibold sm:h-13"
              >
                Demander une démo
              </Link>
            </div>

            {/* Trust points */}
            <div className="mt-8 grid gap-3 text-sm text-base-content/60 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-base-200 text-xs">
                  ✓
                </span>
                Solutions numériques
              </div>

              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-base-200 text-xs">
                  ✓
                </span>
                Approche sur mesure
              </div>

              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-base-200 text-xs">
                  ✓
                </span>
                Vision locale
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-base-300 bg-base-200 p-5 shadow-2xl sm:p-8">
              {/* Decorative grid */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Main visual */}
              <div className="relative flex h-full items-center justify-center">
                <div className="relative w-full max-w-sm">
                  {/* Main card */}
                  <div className="rounded-3xl border border-base-300 bg-base-100 p-5 shadow-xl sm:p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-base-content/45">
                          Mysoft
                        </p>

                        <p className="mt-1 text-lg font-bold">
                          Digital Solutions
                        </p>
                      </div>

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-content">
                        M
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className="h-3 w-3/4 rounded-full bg-base-300" />
                      <div className="h-3 w-full rounded-full bg-base-300" />
                      <div className="h-3 w-2/3 rounded-full bg-base-300" />
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-base-200 p-4">
                        <div className="h-8 w-8 rounded-lg bg-primary/15" />
                        <div className="mt-3 h-2 w-16 rounded-full bg-base-300" />
                      </div>

                      <div className="rounded-2xl bg-base-200 p-4">
                        <div className="h-8 w-8 rounded-lg bg-secondary/15" />
                        <div className="mt-3 h-2 w-16 rounded-full bg-base-300" />
                      </div>
                    </div>
                  </div>

                  {/* Floating cards */}
                  <div className="absolute -left-4 top-8 hidden rounded-2xl border border-base-300 bg-base-100 p-4 shadow-xl sm:block sm:-left-8">
                    <p className="text-xs text-base-content/50">
                      Solutions
                    </p>

                    <p className="mt-1 font-bold">Probs</p>
                  </div>

                  <div className="absolute -bottom-5 -right-4 hidden rounded-2xl border border-base-300 bg-base-100 p-4 shadow-xl sm:block sm:-right-8">
                    <p className="text-xs text-base-content/50">
                      Innovation
                    </p>

                    <p className="mt-1 font-bold">Mysoft</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}