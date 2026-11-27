"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "mysoft_cookie_consent";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(null);

  useEffect(() => {
    try {
      setChoice(window.localStorage.getItem(CONSENT_KEY));
      setOpen(!window.localStorage.getItem(CONSENT_KEY));
    } catch {
      setOpen(true);
    }
  }, []);

  function save(value) {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } finally {
      setChoice(value);
      setOpen(false);
    }
  }

  if (!open && choice === null) return null;
  if (!open) return null;

  return (
    <aside
      role="dialog"
      aria-label="Préférences relatives aux cookies"
      className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-3xl rounded-2xl border border-base-300 bg-base-100 p-5 shadow-2xl sm:left-auto sm:max-w-md"
    >
      <h2 className="font-bold">Votre confidentialité sur Mysoft</h2>
      <p className="mt-2 text-sm leading-6 text-base-content/70">
        Nous utilisons uniquement les cookies ou technologies nécessaires au fonctionnement du site et à la sécurisation de vos services. Aucun cookie publicitaire ou outil tiers de mesure d'audience n'est actuellement activé.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary btn-sm" onClick={() => save("necessary")}>
          Accepter les essentiels
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => save("none")}>
          Refuser les facultatifs
        </button>
        <Link href="/legal/cookies" className="btn btn-ghost btn-sm">
          En savoir plus
        </Link>
      </div>
    </aside>
  );
}
