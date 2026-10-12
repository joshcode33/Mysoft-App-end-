"use client";

import { useState } from "react";
import { useAction, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useToast } from "./AdminContext";
import { getErrorMessage } from "./shared";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif" };

/** Téléverse une image : contrôle navigateur (confort) puis contrôle serveur (sécurité). */
function useImageUpload() {
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const finalizeUpload = useAction(api.files.finalizeUpload);

  return async function upload(file) {
    if (!ALLOWED[file.type]) throw new Error("Format non accepté : PNG, JPEG, WebP ou GIF.");
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (!["png", "jpg", "jpeg", "webp", "gif"].includes(ext ?? "")) {
      throw new Error("Extension de fichier non acceptée.");
    }
    if (file.size > MAX_BYTES) throw new Error("Image trop volumineuse (5 Mo maximum).");

    const postUrl = await generateUploadUrl();
    const response = await fetch(postUrl, {
      method: "POST",
      headers: { "Content-Type": file.type },
      body: file,
    });
    if (!response.ok) throw new Error("Échec du téléversement. Réessayez.");
    const { storageId } = await response.json();
    return await finalizeUpload({ storageId }); // { storageId, url }
  };
}

function errorText(error) {
  return error instanceof Error && error.message && !("data" in error)
    ? error.message
    : getErrorMessage(error);
}

/** Une image (couverture, photo...). value = id de fichier, url = adresse d'affichage. */
export function ImageField({ label, value, url, onChange }) {
  const upload = useImageUpload();
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  async function onFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      const result = await upload(file);
      onChange(result.storageId, result.url);
    } catch (error) {
      toast(errorText(error), "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="form-control">
      <span className="mb-1 text-sm font-medium">{label}</span>
      {value && url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" className="mb-2 h-32 w-auto max-w-full rounded-xl border border-base-300 object-cover" />
      )}
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="file-input file-input-bordered file-input-sm"
          onChange={onFile}
          disabled={busy}
          aria-label={label}
        />
        {value && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange(undefined, undefined)}>
            Retirer
          </button>
        )}
        {busy && <span className="loading loading-spinner loading-sm" aria-label="Téléversement en cours" />}
      </div>
    </div>
  );
}

/** Plusieurs images. values = ids, urls = adresses (même ordre). */
export function ImageListField({ label, values, urls, onChange }) {
  const upload = useImageUpload();
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  async function onFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      const result = await upload(file);
      onChange([...values, result.storageId], [...urls, result.url]);
    } catch (error) {
      toast(errorText(error), "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="form-control">
      <span className="mb-1 text-sm font-medium">{label}</span>
      <div className="mb-2 flex flex-wrap gap-3">
        {values.map((id, i) => (
          <div key={id} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={urls[i]} alt="" className="h-24 w-24 rounded-xl border border-base-300 object-cover" />
            <button
              type="button"
              className="btn btn-circle btn-error btn-xs absolute -right-2 -top-2"
              aria-label="Retirer cette image"
              onClick={() => onChange(values.filter((_, j) => j !== i), urls.filter((_, j) => j !== i))}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="file-input file-input-bordered file-input-sm"
          onChange={onFile}
          disabled={busy || values.length >= 12}
          aria-label={`Ajouter : ${label}`}
        />
        {busy && <span className="loading loading-spinner loading-sm" aria-label="Téléversement en cours" />}
      </div>
    </div>
  );
}
