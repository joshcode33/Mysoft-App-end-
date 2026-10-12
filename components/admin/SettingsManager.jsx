"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useToast } from "./AdminContext";
import { ErrorBoundary, Loading, PageHeader, getErrorMessage } from "./shared";

const FIELDS = [
  { key: "contactEmail", label: "E-mail de contact public" },
  { key: "phone", label: "Téléphone" },
  { key: "whatsapp", label: "WhatsApp" },
  { key: "address", label: "Adresse" },
  { key: "facebookUrl", label: "Page Facebook (https://...)" },
  { key: "youtubeUrl", label: "Chaîne YouTube (https://...)" },
  { key: "linkedinUrl", label: "LinkedIn (https://...)" },
  { key: "instagramUrl", label: "Instagram (https://...)" },
  { key: "footerNote", label: "Note de pied de page" },
];

function Form({ settings }) {
  const toast = useToast();
  const set = useMutation(api.settings.set);
  const [values, setValues] = useState(() => Object.fromEntries(FIELDS.map((f) => [f.key, settings[f.key] ?? ""])));
  const [saving, setSaving] = useState(false);

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    try {
      for (const f of FIELDS) {
        if ((settings[f.key] ?? "") !== values[f.key].trim()) {
          await set({ key: f.key, value: values[f.key] });
        }
      }
      toast("Paramètres enregistrés.");
    } catch (error) {
      toast(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-4 rounded-2xl border border-base-300 bg-base-100 p-6">
      {FIELDS.map((f) => (
        <div className="form-control" key={f.key}>
          <label htmlFor={`s-${f.key}`} className="mb-1 text-sm font-medium">
            {f.label}
          </label>
          <input
            id={`s-${f.key}`}
            className="input input-bordered w-full"
            maxLength={500}
            value={values[f.key]}
            onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
          />
        </div>
      ))}
      <p className="text-sm text-base-content/60">
        Ces informations sont publiques. N'y mettez jamais de mot de passe ou de clé secrète.
      </p>
      <button className="btn btn-primary" disabled={saving}>
        {saving ? "Enregistrement..." : "Enregistrer"}
      </button>
    </form>
  );
}

function Loader() {
  const settings = useQuery(api.settings.getPublic);
  if (settings === undefined) return <Loading />;
  return <Form key={JSON.stringify(settings)} settings={settings} />;
}

export default function SettingsManager() {
  return (
    <ErrorBoundary>
      <PageHeader title="Paramètres du site" description="Coordonnées et liens affichés sur le site." />
      <Loader />
    </ErrorBoundary>
  );
}
