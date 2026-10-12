import Link from "next/link";
import { api } from "../convex/_generated/api";
import { fetchSettings } from "@/lib/content";

export default async function Footer() {
  // Coordonnées modifiables depuis Administration > Paramètres ; valeurs actuelles par défaut.
  const settings = await fetchSettings(api.settings.getPublic);
  const phone = settings.phone || "+243 851 193 495";
  const email = settings.contactEmail || "contact.mysoft@mysft.site";

  return (
    <footer className="border-t border-base-300 bg-base-100">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-2xl font-black tracking-tight"
            >
              MYSOFT<span className="text-primary">.</span>
            </Link>

            <p className="mt-5 max-w-sm leading-7 text-base-content/60">
              Startup technologique congolaise dédiée à la conception
              de solutions numériques utiles et innovantes.
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-bold">
              Solutions
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-base-content/60">
              <li>
                <Link href="/solutions/probs" className="hover:text-base-content">
                  Probs
                </Link>
              </li>

              <li>
                <Link href="/solutions/academia" className="hover:text-base-content">
                  Mysoft Academia
                </Link>
              </li>
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <h3 className="font-bold">
              Mysoft
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-base-content/60">
              <li>
                <Link href="/about" className="hover:text-base-content">
                  À propos
                </Link>
              </li>

              <li>
                <Link href="/team" className="hover:text-base-content">
                  Équipe
                </Link>
              </li>

              <li>
                <Link href="/projects" className="hover:text-base-content">
                  Réalisations
                </Link>
              </li>

              <li>
                <Link href="/blog" className="hover:text-base-content">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold">
              Contact
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-base-content/60">
              <li>
                Kinshasa, RDC
              </li>

              <li>
                {phone}
              </li>

              <li>
                {email}
              </li>

              <li>
                <Link
                  href="/contact"
                  className="font-semibold text-primary"
                >
                  Nous contacter →
                </Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-base-300 pt-7 text-sm text-base-content/50 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} Mysoft. Tous droits réservés.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link href="/legal/privacy">
              Confidentialité
            </Link>

            <Link href="/legal/terms">
              CGU
            </Link>

            <Link href="/legal/mentions">
              Mentions légales
            </Link>

            <Link href="/legal/cookies">
              Cookies
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}