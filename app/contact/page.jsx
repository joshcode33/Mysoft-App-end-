"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { contactFromSettings } from "@/lib/contact";
import { api } from "../../convex/_generated/api";

import Link from "next/link";

const buildContactInfo = (contact) => [
  {
    title: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    description: "Pour toute demande générale ou professionnelle.",
  },
  {
    title: "Téléphone",
    value: contact.phone,
    href: `tel:${contact.phoneTel}`,
    description: "Échangeons directement sur votre projet.",
  },
  {
    title: "Localisation",
    value: "Kinshasa, RDC",
    href: null,
    description: "Mysoft — Startup technologique congolaise.",
  },
];

const subjects = [
  "Développement Web",
  "Développement Mobile",
  "Solution SaaS",
  "Intelligence artificielle",
  "Cloud & Hébergement",
  "Formation",
  "Conseil / Transformation numérique",
  "Demande de démonstration",
  "Autre",
];

export default function ContactPage() {
  const contact = contactFromSettings(useQuery(api.settings.getPublic));
  
const createContact = useMutation(api.contacts.createContact);



const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    website: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

async function handleSubmit(event) {
  event.preventDefault();

  setLoading(true);
  setError("");

  try {
    await createContact({
      name: formData.name,
      email: formData.email,
      company: formData.company || undefined,
      subject: formData.subject,
      message: formData.message,
      website: formData.website || undefined,
    });

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      company: "",
      subject: "",
      message: "",
      website: "",
    });
  } catch (err) {
    console.error(err);

    setError(
      typeof err?.data === "string"
        ? err.data
        : "Une erreur est survenue lors de l'envoi de votre demande. Veuillez réessayer."
    );
  } finally {
    setLoading(false);
  }
}

  return (
    <div className="bg-base-100">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-base-200">

        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">

          <div className="max-w-4xl">

            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Contact
            </p>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Parlons de votre
              <span className="block text-primary">
                prochain projet.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-base-content/70">
              Une idée, un besoin numérique, une demande de démonstration
              ou simplement une question ? L'équipe Mysoft est disponible
              pour échanger avec vous.
            </p>

          </div>

        </div>
      </section>

      {/* CONTACT INFO + FORM */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr]">

          {/* LEFT */}
          <div>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Parlons-nous
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight">
              Nous sommes à votre écoute.
            </h2>

            <p className="mt-5 leading-7 text-base-content/65">
              Décrivez-nous votre besoin et nous reviendrons vers vous
              pour comprendre votre projet plus en détail.
            </p>

            {/* INFO */}
            <div className="mt-10 space-y-4">

              {buildContactInfo(contact).map((info) => (
                <div
                  key={info.title}
                  className="rounded-2xl border border-base-300 p-5"
                >

                  <p className="text-xs font-semibold uppercase tracking-wider text-base-content/45">
                    {info.title}
                  </p>

                  {info.href ? (
                    <a
                      href={info.href}
                      className="mt-2 block text-lg font-bold transition-colors hover:text-primary"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-lg font-bold">
                      {info.value}
                    </p>
                  )}

                  <p className="mt-2 text-sm leading-6 text-base-content/55">
                    {info.description}
                  </p>

                </div>
              ))}

            </div>

            {/* WHATSAPP */}
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-between rounded-2xl border border-base-300 bg-base-200/40 p-5 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
            >

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-base-content/45">
                  WhatsApp
                </p>

                <p className="mt-2 text-lg font-bold">
                  Écrire directement
                </p>

                <p className="mt-1 text-sm text-base-content/55">
                  Contactez-nous rapidement par WhatsApp.
                </p>
              </div>

              <span className="text-2xl transition-transform hover:translate-x-1">
                →
              </span>

            </a>

            {/* SOCIAL — liens à renseigner avant publication */}
            <div className="mt-10">

              <p className="text-sm font-semibold">
                Retrouvez également Mysoft
              </p>

              <p className="mt-3 text-sm leading-6 text-base-content/55">
                Les liens officiels des réseaux sociaux seront ajoutés après
                validation. Aucun lien non vérifié n’est affiché.
              </p>

            </div>

          </div>

          {/* FORM */}
          <div className="rounded-[2rem] border border-base-300 bg-base-200/30 p-6 sm:p-8 lg:p-10">

            {!submitted ? (
              <form onSubmit={handleSubmit}>
                {/* Champ piège anti-robots : invisible pour les humains */}
                <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 0, height: 0, overflow: "hidden" }}>
                  <label htmlFor="website">Ne pas remplir ce champ</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} />
                </div>


                <div className="mb-10">

                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                    Votre demande
                  </p>

                  <h2 className="mt-3 text-3xl font-bold">
                    Décrivez-nous votre projet.
                  </h2>

                </div>

                <div className="grid gap-6 sm:grid-cols-2">

                  {/* NAME */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Nom complet
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      className="input input-bordered h-14 w-full rounded-2xl bg-base-100"
                    />
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Adresse e-mail
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="vous@example.com"
                      className="input input-bordered h-14 w-full rounded-2xl bg-base-100"
                    />
                  </div>

                  {/* COMPANY */}
                  <div>
                    <label
                      htmlFor="company"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Entreprise / Organisation
                    </label>

                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Nom de votre organisation"
                      className="input input-bordered h-14 w-full rounded-2xl bg-base-100"
                    />
                  </div>

                  {/* SUBJECT */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Sujet
                    </label>

                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="select select-bordered h-14 w-full rounded-2xl bg-base-100"
                    >
                      <option value="" disabled>
                        Choisir un sujet
                      </option>

                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>

                </div>

                {/* MESSAGE */}
                <div className="mt-6">

                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Votre message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={7}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Expliquez-nous votre besoin, votre idée ou votre projet..."
                    className="textarea textarea-bordered w-full resize-none rounded-2xl bg-base-100 p-4"
                  />

                </div>

                {/* SUBMIT */}
                <div className="mt-8">

                  <button
                    type="submit"
                    className="btn btn-primary h-14 w-full rounded-full text-base"
                  >
                    Envoyer ma demande →
                  </button>

                  <p className="mt-4 text-center text-xs leading-5 text-base-content/45">
                    En envoyant ce formulaire, vous acceptez que les
                    informations fournies soient utilisées pour répondre
                    à votre demande.
                  </p>

                </div>

              </form>
            ) : (
              /* SUCCESS */
              <div className="flex min-h-[500px] flex-col items-center justify-center text-center">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/10 text-3xl text-success">
                  ✓
                </div>

                <h2 className="mt-8 text-3xl font-bold">
                  Formulaire envoyé.
                </h2>

                <p className="mt-4 max-w-md leading-7 text-base-content/65">
                  Merci. Votre demande a été valider avec success, 
                  
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn btn-outline mt-8 rounded-full px-7"
                >
                  Envoyer un autre message
                </button>

              </div>
            )}

          </div>

        </div>

      </section>

      {/* DEMO CTA */}
      <section className="bg-base-200/40 px-6 py-24 lg:px-8">

        <div className="mx-auto max-w-5xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Vous voulez voir une solution ?
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Demandez une démonstration.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-base-content/65">
            Vous souhaitez découvrir une solution Mysoft ou discuter
            d'une possibilité de collaboration ? Faites-nous parvenir
            votre demande.
          </p>

          <a
            href={`mailto:${contact.email}?subject=Demande%20de%20d%C3%A9monstration`}
            className="btn btn-primary mt-8 rounded-full px-8"
          >
            Demander une démo
          </a>

        </div>

      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 py-24 lg:px-8">

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Questions
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight">
            Avant de nous contacter
          </h2>

        </div>

        <div className="mt-12 space-y-3">

          <div className="collapse collapse-plus border border-base-300 bg-base-100">
            <input type="checkbox" />

            <div className="collapse-title text-lg font-semibold">
              Quels types de projets développez-vous ?
            </div>

            <div className="collapse-content">
              <p className="leading-7 text-base-content/65">
                Mysoft intervient notamment dans le développement web,
                mobile, les solutions SaaS, le cloud, les données,
                l'automatisation, la formation et le conseil.
              </p>
            </div>
          </div>

          <div className="collapse collapse-plus border border-base-300 bg-base-100">
            <input type="checkbox" />

            <div className="collapse-title text-lg font-semibold">
              Puis-je demander une démonstration ?
            </div>

            <div className="collapse-content">
              <p className="leading-7 text-base-content/65">
                Oui. Vous pouvez nous contacter en précisant la solution
                ou le produit que vous souhaitez découvrir.
              </p>
            </div>
          </div>

          <div className="collapse collapse-plus border border-base-300 bg-base-100">
            <input type="checkbox" />

            <div className="collapse-title text-lg font-semibold">
              Travaillez-vous uniquement à Kinshasa ?
            </div>

            <div className="collapse-content">
              <p className="leading-7 text-base-content/65">
                Mysoft est basée à Kinshasa, en RDC. Les modalités de
                collaboration peuvent être discutées selon le projet.
              </p>
            </div>
          </div>

        </div>

      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-24 lg:px-8">

        <div className="mx-auto max-w-7xl rounded-[2rem] bg-neutral px-8 py-16 text-neutral-content lg:px-16">

          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">

            <div className="max-w-2xl">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Mysoft
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Une idée mérite d'être explorée.
              </h2>

              <p className="mt-5 text-lg leading-8 text-neutral-content/60">
                Commençons par en parler.
              </p>

            </div>

            <a
              href={`mailto:${contact.email}`}
              className="btn btn-primary rounded-full px-8"
            >
              Écrire à Mysoft
            </a>

          </div>

        </div>

      </section>

    </div>
  );
}
