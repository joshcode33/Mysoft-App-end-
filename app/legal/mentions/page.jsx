import Link from "next/link";
import { getContactInfo } from "@/lib/content";

export const metadata = {
  title: "Mentions légales",
  description:
    "Consultez les mentions légales du site Mysoft.",
  robots: {
    index: false,
    follow: false,
  },
};
export default async function LegalNoticePage() {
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
            Informations légales
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Mentions légales
          </h1>

          
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-24">

        <LegalSection title="1. Éditeur du site">
          <div className="rounded-2xl border border-base-300 bg-base-200/40 p-6">

            <p>
              <strong>Nom :</strong> Mysoft
            </p>

            <p>
              <strong>Activité :</strong> Startup technologique
            </p>

            <p>
              <strong>Localisation :</strong> Kinshasa, République
              démocratique du Congo
            </p>

            <p>
              <strong>E-mail :</strong>{" "}
              <a
                href={`mailto:${contact.email}`}
                className="font-semibold hover:text-primary"
              >
                {contact.email}
              </a>
            </p>

            <p>
              <strong>Téléphone :</strong>{" "}
              <a
                href={`tel:${contact.phoneTel}`}
                className="font-semibold hover:text-primary"
              >
                {contact.phone}
              </a>
            </p>

          </div>
        </LegalSection>

             
      <LegalSection title="2. Hébergement">
        <p>
          Le site web de Mysoft est hébergé par :
        </p>
        <ul>
          <li><strong>Prestataire :</strong> Vercel Inc.</li>
          <li><strong>Site officiel :</strong>{" "}
            <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
              https://vercel.com
            </a>
          </li>
          <li><strong>Type d'hébergement :</strong> Cloud Hosting.</li>
        </ul>
      </LegalSection>
```

        <LegalSection title="3. Propriété intellectuelle">
          <p>
            Les éléments constituant le site Mysoft, notamment son
            identité visuelle, ses textes, interfaces, contenus et
            éléments graphiques, peuvent être protégés par les règles
            applicables en matière de propriété intellectuelle.
          </p>
        </LegalSection>

        <LegalSection title="4. Responsabilité">
          <p>
            Mysoft s'efforce de maintenir les informations publiées sur
            son site aussi pertinentes que possible.
          </p>

          <p>
            Les contenus peuvent toutefois évoluer ou être mis à jour
            sans préavis.
          </p>
        </LegalSection>

        <LegalSection title="5. Contact">
          <p>
            Pour toute question concernant les présentes mentions
            légales :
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
