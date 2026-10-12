// Lecture du contenu publié dans Convex, pour les pages publiques (rendues côté serveur).
// Règle : si la requête échoue ou ne renvoie rien, la page affiche son contenu par défaut
// (le site ne devient jamais vide, même si Convex est indisponible).
import { fetchQuery } from "convex/nextjs";
import { api } from "../convex/_generated/api";
import { contactFromSettings } from "./contact";

export async function fetchPublished(functionReference) {
  try {
    const rows = await fetchQuery(functionReference, {});
    return Array.isArray(rows) ? rows : [];
  } catch (error) {
    console.error("Contenu dynamique indisponible, contenu par défaut utilisé.", error);
    return [];
  }
}

export async function fetchSettings(functionReference) {
  try {
    return (await fetchQuery(functionReference, {})) ?? {};
  } catch {
    return {};
  }
}

export function pad(index) {
  return String(index + 1).padStart(2, "0");
}

/** Coordonnées publiques pour les composants serveur (pages légales, etc.). */
export async function getContactInfo() {
  return contactFromSettings(await fetchSettings(api.settings.getPublic));
}
