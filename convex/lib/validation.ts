// Validation pure (sans accès base de données) : facile à tester.
// Les erreurs sont des ConvexError(string) : le message arrive tel quel au
// navigateur (une `Error` ordinaire est masquée en production).
import { ConvexError } from "convex/values";

export const CONTACT_STATUSES = ["new", "in_progress", "completed", "archived"] as const;

// Doit rester identique aux options du formulaire public (app/contact/page.jsx).
export const CONTACT_SUBJECTS = [
  "Développement Web",
  "Développement Mobile",
  "Solution SaaS",
  "Intelligence artificielle",
  "Cloud & Hébergement",
  "Formation",
  "Conseil / Transformation numérique",
  "Demande de démonstration",
  "Autre",
] as const;

export const ALLOWED_SETTING_KEYS = [
  "contactEmail",
  "phone",
  "whatsapp",
  "address",
  "facebookUrl",
  "youtubeUrl",
  "linkedinUrl",
  "instagramUrl",
  "footerNote",
] as const;

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 Mo

function fail(message: string): never {
  throw new ConvexError(message);
}

export function clampText(
  label: string,
  value: string | undefined,
  min: number,
  max: number,
): string {
  const text = (value ?? "").trim();
  if (text.length < min) {
    fail(
      min === 1
        ? `Le champ « ${label} » est obligatoire.`
        : `Le champ « ${label} » doit contenir au moins ${min} caractères.`,
    );
  }
  if (text.length > max) {
    fail(`Le champ « ${label} » ne doit pas dépasser ${max} caractères.`);
  }
  return text;
}

export function isValidEmail(email: string): boolean {
  if (email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidSlug(slug: string): boolean {
  return slug.length > 0 && slug.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

export function assertSlug(slug: string): string {
  const clean = slug.trim();
  if (!isValidSlug(clean)) {
    fail("Le slug doit contenir uniquement des minuscules, chiffres et tirets (80 max).");
  }
  return clean;
}

export function isArticleViewAllowed(lastViewedAt: number | undefined, now: number): boolean {
  return lastViewedAt === undefined || now - lastViewedAt >= 30 * 60 * 1000;
}

export interface ContactInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
}

/** Nettoie et valide une demande de contact. Rejette tout ce qui est inattendu. */
export function normalizeContactInput(input: ContactInput) {
  const name = clampText("Nom", input.name, 2, 100);
  const email = clampText("E-mail", input.email, 1, 254).toLowerCase();
  if (!isValidEmail(email)) fail("L'adresse e-mail n'est pas valide.");

  let phone: string | undefined;
  if (input.phone !== undefined && input.phone.trim() !== "") {
    phone = clampText("Téléphone", input.phone, 5, 30);
    if (!/^[+0-9 ().-]+$/.test(phone)) fail("Le numéro de téléphone n'est pas valide.");
  }

  let company: string | undefined;
  if (input.company !== undefined && input.company.trim() !== "") {
    company = clampText("Entreprise", input.company, 1, 120);
  }

  const subject = input.subject.trim();
  if (!(CONTACT_SUBJECTS as readonly string[]).includes(subject)) {
    fail("Le sujet sélectionné n'est pas valide.");
  }

  const message = clampText("Message", input.message, 10, 4000);

  return { name, email, phone, company, subject, message };
}

export function buildSearchText(c: {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
}): string {
  return [c.name, c.email, c.company ?? "", c.subject, c.message].join(" ").slice(0, 5000);
}

/** Refuse les liens dangereux (javascript:, data:...). Seuls http(s) sont acceptés. */
export function assertSafeUrl(label: string, url: string): string {
  const clean = url.trim();
  if (clean.length > 500) fail(`Le lien « ${label} » est trop long.`);
  let parsed: URL;
  try {
    parsed = new URL(clean);
  } catch {
    return fail(`Le lien « ${label} » n'est pas une adresse valide.`);
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    fail(`Le lien « ${label} » doit commencer par http:// ou https://.`);
  }
  return clean;
}

/**
 * Garde-fou générique pour le contenu : tailles raisonnables + URL sûres.
 * Parcourt récursivement l'objet. Les clés nommées url/href/website/...Url
 * doivent être des liens http(s).
 */
export function assertReasonableContent(data: unknown, path = "contenu"): void {
  if (typeof data === "string") {
    if (data.length > 100_000) fail(`Le champ « ${path} » est trop long.`);
    return;
  }
  if (Array.isArray(data)) {
    if (data.length > 100) fail(`Le champ « ${path} » contient trop d'éléments.`);
    data.forEach((item, i) => assertReasonableContent(item, `${path}[${i}]`));
    return;
  }
  if (data && typeof data === "object") {
    for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
      if (typeof value === "string" && /^(url|href|website)$|Url$/.test(key) && value.trim() !== "") {
        assertSafeUrl(key, value);
      }
      assertReasonableContent(value, key);
    }
  }
}

/** Détecte le vrai type d'une image grâce à ses premiers octets (le Content-Type envoyé par le navigateur est falsifiable). */
export function detectImageType(bytes: Uint8Array): string | null {
  const startsWith = (sig: number[], offset = 0) =>
    sig.every((b, i) => bytes[offset + i] === b);
  if (startsWith([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  if (startsWith([0xff, 0xd8, 0xff])) return "image/jpeg";
  if (startsWith([0x47, 0x49, 0x46, 0x38])) return "image/gif";
  if (startsWith([0x52, 0x49, 0x46, 0x46]) && startsWith([0x57, 0x45, 0x42, 0x50], 8)) {
    return "image/webp";
  }
  return null;
}
