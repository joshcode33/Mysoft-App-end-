// Tests de la logique pure (validation + permissions).
// Lancer : npm test   (Node 22.6 ou plus récent)
import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeContactInput,
  isValidEmail,
  isValidSlug,
  assertSafeUrl,
  assertReasonableContent,
  detectImageType,
  CONTACT_SUBJECTS,
  isArticleViewAllowed,
} from "../convex/lib/validation.ts";
import { hasPermission, permissionsFor } from "../convex/lib/permissions.ts";

const valid = {
  name: "Jean Mukendi",
  email: "Jean@Example.com",
  subject: CONTACT_SUBJECTS[0],
  message: "Bonjour, nous voulons un site web.",
};

test("contact valide : e-mail mis en minuscules", () => {
  assert.equal(normalizeContactInput(valid).email, "jean@example.com");
});

test("contact : champs obligatoires et formats rejetés", () => {
  assert.throws(() => normalizeContactInput({ ...valid, name: "" }));
  assert.throws(() => normalizeContactInput({ ...valid, email: "pas-un-email" }));
  assert.throws(() => normalizeContactInput({ ...valid, message: "court" }));
  assert.throws(() => normalizeContactInput({ ...valid, message: "x".repeat(4001) }));
  assert.throws(() => normalizeContactInput({ ...valid, subject: "Sujet inventé" }));
  assert.throws(() => normalizeContactInput({ ...valid, phone: "abc<script>" }));
  assert.throws(() => normalizeContactInput({ ...valid, name: "x".repeat(101) }));
});

test("contact : téléphone et entreprise facultatifs", () => {
  const out = normalizeContactInput({ ...valid, phone: "+243 85 119 34 95", company: "Mysoft" });
  assert.equal(out.phone, "+243 85 119 34 95");
  assert.equal(normalizeContactInput({ ...valid, phone: "  ", company: "" }).phone, undefined);
});

test("e-mail et slug", () => {
  assert.ok(isValidEmail("a@b.cd"));
  assert.ok(!isValidEmail("a@b"));
  assert.ok(isValidSlug("mon-article-2"));
  assert.ok(!isValidSlug("Mon Article"));
  assert.ok(!isValidSlug("-debut"));
});

test("vues articles : une nouvelle vue est autorisée après 30 minutes", () => {
  const now = 1_800_000_000_000;
  assert.equal(isArticleViewAllowed(undefined, now), true);
  assert.equal(isArticleViewAllowed(now - 29 * 60 * 1000, now), false);
  assert.equal(isArticleViewAllowed(now - 30 * 60 * 1000, now), true);
});

test("liens : seuls http(s) acceptés", () => {
  assert.equal(assertSafeUrl("lien", "https://mysft.site"), "https://mysft.site");
  assert.throws(() => assertSafeUrl("lien", "javascript:alert(1)"));
  assert.throws(() => assertSafeUrl("lien", "data:text/html,<b>x</b>"));
  assert.throws(() => assertSafeUrl("lien", "pas une url"));
});

test("contenu générique : URL dangereuses et tailles", () => {
  assert.throws(() => assertReasonableContent({ links: [{ label: "x", url: "javascript:1" }] }));
  assert.throws(() => assertReasonableContent({ bio: "x".repeat(100_001) }));
  assert.doesNotThrow(() => assertReasonableContent({ links: [{ label: "x", url: "https://a.b" }] }));
});

test("images : détection par les octets, pas par le nom", () => {
  assert.equal(detectImageType(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0])), "image/png");
  assert.equal(detectImageType(Uint8Array.from([0xff, 0xd8, 0xff, 0xe0])), "image/jpeg");
  assert.equal(
    detectImageType(Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50])),
    "image/webp",
  );
  assert.equal(detectImageType(new TextEncoder().encode("<svg onload=alert(1)>")), null);
  assert.equal(detectImageType(new TextEncoder().encode("MZ exécutable")), null);
});

test("permissions : refus par défaut et séparation des rôles", () => {
  assert.deepEqual(permissionsFor(undefined), []);
  assert.ok(!hasPermission(undefined, "contacts.read"));
  assert.ok(hasPermission("admin", "users.manage"));
  assert.ok(hasPermission("sales", "contacts.write"));
  assert.ok(!hasPermission("sales", "users.manage"));
  assert.ok(!hasPermission("sales", "content.write"));
  assert.ok(hasPermission("editor", "content.publish"));
  assert.ok(!hasPermission("editor", "contacts.read"), "l'éditeur n'a pas accès aux données commerciales");
  assert.ok(!hasPermission("editor", "users.manage"));
  assert.ok(!hasPermission("editor", "content.delete"));
});
