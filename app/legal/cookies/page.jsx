import Link from "next/link";
import { getContactInfo } from "@/lib/content";



export const metadata = {
  title: "Politique relative aux cookies",
  description:
    "Consultez les informations de Mysoft relatives aux cookies.",
  robots: {
    index: false,
    follow: false,
  },
};


export default async function CookiesPage() {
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
            Cookies
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Politique relative aux cookies
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-base-content/65">
            Cette page explique le rôle des cookies et technologies
            similaires pouvant être utilisés sur le site Mysoft.
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-24">

        <LegalSection title="1. Qu'est-ce qu'un cookie ?">
          <p>
            Un cookie est un petit élément d'information enregistré par
            un site ou un service dans le navigateur d'un utilisateur.
          </p>

          <p>
            Il peut notamment être utilisé pour assurer certaines
            fonctionnalités, mémoriser des préférences ou mesurer
            l'utilisation d'un service.
          </p>
        </LegalSection>

        <LegalSection title="2. Cookies utilisés par Mysoft">
          <p>
            Mysoft utilise uniquement les technologies nécessaires à son fonctionnement,
            notamment la mémorisation du consentement, la sécurité des échanges et
            l'authentification de l'espace d'administration.
          </p>
          <p>
            Aucun cookie publicitaire n'est utilisé. Aucun outil tiers de mesure d'audience
            n'est activé actuellement. Si cela évolue, cette politique sera mise à jour
            avant toute activation et, lorsque la réglementation l'exige, votre accord
            sera sollicité.
          </p>
        </LegalSection>

        <LegalSection title="3. Cookies nécessaires">
          <p>
            Certains cookies ou mécanismes similaires peuvent être
            nécessaires au fonctionnement technique d'un service.
          </p>
        </LegalSection>

        <LegalSection title="4. Services tiers">
          <p>
            Si Mysoft intègre ultérieurement des services tiers
            utilisant des cookies ou technologies similaires, leur
            utilisation devra être documentée et présentée de manière
            appropriée aux utilisateurs.
          </p>
        </LegalSection>

        <LegalSection title="5. Gestion des cookies">
          <p>
            Les utilisateurs peuvent généralement contrôler certains
            cookies à partir des paramètres de leur navigateur.
          </p>

          <p>
            Les possibilités de gestion peuvent varier selon le
            navigateur et le service utilisé.
          </p>
        </LegalSection>

        <LegalSection title="6. Évolution de cette politique">
          <p>
            Cette politique pourra être mise à jour lorsque de nouvelles
            fonctionnalités ou technologies seront intégrées au site.
          </p>
        </LegalSection>

        <LegalSection title="7. Contact">
          <p>
            Pour toute question relative aux cookies :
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
