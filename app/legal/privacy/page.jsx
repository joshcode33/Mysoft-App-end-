import Link from "next/link";
import { getContactInfo } from "@/lib/content";

export const metadata = {
  title: "Politique de confidentialité",
  description:
    "Consultez la politique de confidentialité du site Mysoft.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function PrivacyPage() {
  const contact = await getContactInfo();
  return (
    <LegalLayout
      eyebrow="Confidentialité"
      title="Politique de confidentialité"
      description="Cette page présente les principes appliqués par Mysoft concernant les informations communiquées via son site."
    >
      <LegalSection title="1. Introduction">
        <p>
          Mysoft accorde une importance particulière à la protection des
          informations communiquées par les visiteurs et utilisateurs de
          son site.
        </p>

        <p>
          Cette politique explique de manière générale quelles
          informations peuvent être communiquées lorsque vous utilisez
          les fonctionnalités de contact du site et comment elles sont
          susceptibles d'être utilisées.
        </p>
      </LegalSection>

      <LegalSection title="2. Informations collectées">
        <p>
          Lorsque vous utilisez le formulaire de contact, certaines
          informations peuvent être demandées afin de permettre à Mysoft
          de répondre à votre demande.
        </p>

        <ul>
          <li>Nom complet</li>
          <li>Adresse e-mail</li>
          <li>Entreprise ou organisation</li>
          <li>Sujet de la demande</li>
          <li>Contenu du message</li>
        </ul>

        <p>
          Les informations effectivement collectées pourront évoluer
          lorsque les fonctionnalités backend du site seront mises en
          place.
        </p>
      </LegalSection>

      <LegalSection title="3. Utilisation des informations">
        <p>
          Les informations communiquées peuvent notamment être utilisées
          pour :
        </p>

        <ul>
          <li>répondre aux demandes envoyées à Mysoft ;</li>
          <li>échanger au sujet d'un projet ou d'une collaboration ;</li>
          <li>répondre à une demande de démonstration ;</li>
          <li>améliorer l'expérience proposée sur le site.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Conservation">
        <p>
          Les modalités précises de conservation et de suppression des
          données devront être définies lors de la mise en place du
          système backend et de la base de données.
        </p>
      </LegalSection>

      <LegalSection title="5. Partage des informations">
        <p>
          Mysoft ne doit pas utiliser les informations communiquées à
          des fins incompatibles avec la demande effectuée par
          l'utilisateur.
        </p>

        <p>
          Si des services tiers sont intégrés au site à l'avenir, leurs
          éventuelles implications en matière de données devront être
          précisées dans la présente politique.
        </p>
      </LegalSection>

      <LegalSection title="6. Sécurité">
        <p>
          Mysoft s'engage à mettre en œuvre des mesures raisonnables
          destinées à protéger les informations traitées dans le cadre
          de ses services numériques.
        </p>
      </LegalSection>

      <LegalSection title="7. Vos droits">
        <p>
          Les modalités permettant aux utilisateurs d'exercer leurs
          droits relatifs à leurs données devront être précisées en
          fonction du cadre juridique applicable et de l'architecture
          définitive du service.
        </p>
      </LegalSection>

      <LegalSection title="8. Contact">
        <p>
          Pour toute question concernant cette politique ou le
          traitement d'une demande, vous pouvez contacter Mysoft :
        </p>

        <p className="font-semibold">
          {contact.email}
        </p>
      </LegalSection>
    </LegalLayout>
  );
}

function LegalLayout({ eyebrow, title, description, children }) {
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
            {eyebrow}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-base-content/65">
            {description}
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="prose prose-lg max-w-none">

          {children}

        </div>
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
