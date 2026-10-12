import Link from "next/link";
import { getContactInfo } from "@/lib/content";

export const metadata = {
  title: "Conditions générales d'utilisation — Mysoft",
  description:
    "Conditions générales d'utilisation du site Mysoft.",
};

export default async function TermsPage() {
  const contact = await getContactInfo();
  return (
    <div>

      <section className="border-b border-base-200 bg-base-200/40">
        <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8 lg:py-28">

          <Link
            href="/"
            className="text-sm text-base-content/50 hover:text-primary"
          >
            ← Retour à l'accueil
          </Link>

          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Conditions
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Conditions générales d'utilisation
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-base-content/65">
            Les présentes conditions définissent les principes
            d'utilisation du site institutionnel de Mysoft.
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-24">

        <LegalSection title="1. Objet">
          <p>
            Le présent document définit les règles générales applicables
            à l'utilisation du site Mysoft et de ses différentes
            fonctionnalités.
          </p>
        </LegalSection>

        <LegalSection title="2. Accès au site">
          <p>
            Le site est destiné à présenter Mysoft, ses solutions, ses
            services, ses projets et ses moyens de contact.
          </p>

          <p>
            Mysoft s'efforce de maintenir le site accessible et
            fonctionnel, sans toutefois garantir une disponibilité
            permanente.
          </p>
        </LegalSection>

        <LegalSection title="3. Utilisation du contenu">
          <p>
            Les textes, éléments graphiques, interfaces, logos et autres
            contenus présents sur le site peuvent être protégés par les
            règles applicables en matière de propriété intellectuelle.
          </p>

          <p>
            Toute reproduction ou utilisation non autorisée du contenu
            doit être évitée.
          </p>
        </LegalSection>

        <LegalSection title="4. Formulaire de contact">
          <p>
            L'utilisateur s'engage à fournir des informations exactes
            lorsqu'il utilise le formulaire de contact et à ne pas
            transmettre de contenu illicite, frauduleux ou portant
            atteinte aux droits d'autrui.
          </p>
        </LegalSection>

        <LegalSection title="5. Liens externes">
          <p>
            Le site peut éventuellement contenir des liens vers des
            services ou plateformes externes.
          </p>

          <p>
            Ces services disposent de leurs propres conditions
            d'utilisation et politiques de confidentialité.
          </p>
        </LegalSection>

        <LegalSection title="6. Évolution du site">
          <p>
            Mysoft peut faire évoluer, modifier ou mettre à jour ses
            contenus, ses services et les fonctionnalités de son site.
          </p>
        </LegalSection>

        <LegalSection title="7. Contact">
          <p>
            Pour toute question concernant l'utilisation du site :
          </p>

          <p className="font-semibold">
            {contact.email}
          </p>
        </LegalSection>

      </section>

    </div>
  );
}

function LegalSection({ title, children }) {
  return (
    <section className="mb-12">

      <h2 className="mb-5 text-2xl font-bold">
        {title}
      </h2>

      <div className="space-y-4 leading-8 text-base-content/70">
        {children}
      </div>

    </section>
  );
}
