"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function NewsletterForm() {
  const subscribe = useMutation(api.newsletter.subscribe);
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // champ piège anti-robots
  const [state, setState] = useState({ status: "idle", message: "" });

  async function onSubmit(event) {
    event.preventDefault();
    setState({ status: "loading", message: "" });
    try {
      await subscribe({ email, website: website || undefined });
      setEmail("");
      setState({ status: "success", message: "Merci ! Votre adresse a bien été enregistrée." });
    } catch (error) {
      setState({
        status: "error",
        message:
          typeof error?.data === "string"
            ? error.data
            : "Une erreur est survenue. Veuillez réessayer.",
      });
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-10 max-w-xl">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Votre adresse e-mail
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="Votre adresse e-mail"
          className="input input-bordered h-14 flex-1 rounded-full bg-base-100 px-6"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 0, height: 0, overflow: "hidden" }}>
          <label htmlFor="newsletter-website">Ne pas remplir</label>
          <input id="newsletter-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary h-14 rounded-full px-8" disabled={state.status === "loading"}>
          {state.status === "loading" ? "Envoi..." : "S'abonner"}
        </button>
      </div>
      {state.message && (
        <p role="status" className={`mt-4 text-sm ${state.status === "error" ? "text-error" : "text-success"}`}>
          {state.message}
        </p>
      )}
    </form>
  );
}
