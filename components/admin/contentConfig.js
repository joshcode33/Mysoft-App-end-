// Description des modules de contenu « simples » gérés par ContentManager.
// Pour ajouter un champ : l'ajouter ici ET dans le fichier convex/<module>.ts.

export const CONTENT_KINDS = {
  services: {
    label: "Services",
    singular: "service",
    titleField: "title",
    hasSlug: true,
    canImport: true,
    fields: [
      { name: "title", label: "Titre", type: "text", required: true, max: 120 },
      { name: "summary", label: "Résumé", type: "textarea", required: true, max: 400 },
      { name: "description", label: "Description détaillée", type: "textarea", max: 5000 },
      { name: "details", label: "Ce que cela peut inclure (un élément par ligne)", type: "lines" },
      { name: "icon", label: "Icône (nom ou emoji)", type: "text", max: 60 },
    ],
  },
  solutions: {
    label: "Solutions",
    singular: "solution",
    titleField: "name",
    hasSlug: true,
    canImport: true,
    fields: [
      { name: "name", label: "Nom", type: "text", required: true, max: 120 },
      { name: "tagline", label: "Accroche", type: "text", required: true, max: 200 },
      { name: "description", label: "Description", type: "textarea", max: 5000 },
      { name: "category", label: "Catégorie (ex. : Intelligence artificielle)", type: "text", max: 80 },
      { name: "badge", label: "Étiquette (ex. : Produit phare)", type: "text", max: 60 },
      { name: "url", label: "Lien externe (https://...)", type: "text", max: 300 },
    ],
  },
  projects: {
    label: "Projets",
    singular: "projet",
    titleField: "title",
    hasSlug: true,
    canImport: true,
    fields: [
      { name: "title", label: "Titre", type: "text", required: true, max: 160 },
      { name: "category", label: "Catégorie", type: "text", required: true, max: 80 },
      { name: "description", label: "Description", type: "textarea", required: true, max: 5000 },
      { name: "technologies", label: "Technologies (séparées par des virgules)", type: "tags" },
      { name: "results", label: "Résultats vérifiables (uniquement des faits)", type: "textarea", max: 2000 },
      { name: "coverImage", label: "Image de couverture", type: "image" },
      { name: "images", label: "Galerie d'images", type: "images" },
      { name: "seoTitle", label: "Titre SEO", type: "text", max: 70 },
      { name: "seoDescription", label: "Description SEO", type: "textarea", max: 170 },
    ],
  },
  team: {
    label: "Équipe",
    singular: "membre",
    titleField: "name",
    hasSlug: false,
    fields: [
      { name: "name", label: "Nom", type: "text", required: true, max: 100 },
      { name: "role", label: "Fonction", type: "text", required: true, max: 100 },
      { name: "bio", label: "Biographie", type: "textarea", max: 2000 },
      { name: "photo", label: "Photo", type: "image" },
      { name: "links", label: "Liens professionnels (une ligne : Libellé | https://...)", type: "links" },
    ],
  },
  partners: {
    label: "Partenaires",
    singular: "partenaire",
    titleField: "name",
    hasSlug: false,
    fields: [
      { name: "name", label: "Nom", type: "text", required: true, max: 120 },
      { name: "description", label: "Description", type: "textarea", max: 600 },
      { name: "logo", label: "Logo", type: "image" },
      { name: "url", label: "Site web (https://...)", type: "text", max: 300 },
    ],
  },
};
