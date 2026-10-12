// Rôles et permissions de Mysoft.
// Fichier volontairement SANS import : il est testé directement par `npm test`.
//
// Principe : refus par défaut. Un rôle n'a que les permissions listées ici.
// Pour ajouter un rôle plus tard : l'ajouter dans ROLES, dans PERMISSIONS_BY_ROLE,
// puis dans le validateur `role` de convex/lib/validators.ts.

export const ROLES = ["admin", "editor", "sales"] as const;
export type Role = (typeof ROLES)[number];

export const PERMISSIONS = [
  "contacts.read", // voir les demandes de contact
  "contacts.write", // statut, notes, attribution, archivage
  "contacts.delete", // suppression définitive d'une demande
  "content.read", // voir le contenu (y compris brouillons)
  "content.write", // créer / modifier le contenu
  "content.publish", // publier, dépublier, archiver
  "content.delete", // suppression définitive du contenu
  "files.write", // téléverser des images
  "settings.write", // paramètres du site
  "users.manage", // gérer les utilisateurs et les rôles
  "audit.read", // consulter le journal d'audit
  "stats.contacts", // statistiques des demandes
  "stats.content", // statistiques du contenu
] as const;
export type Permission = (typeof PERMISSIONS)[number];

export const PERMISSIONS_BY_ROLE: Record<Role, readonly Permission[]> = {
  admin: PERMISSIONS,
  editor: [
    "content.read",
    "content.write",
    "content.publish",
    "files.write",
    "stats.content",
  ],
  sales: ["contacts.read", "contacts.write", "stats.contacts"],
};

export function permissionsFor(role: Role | undefined | null): readonly Permission[] {
  if (!role) return [];
  return PERMISSIONS_BY_ROLE[role] ?? [];
}

export function hasPermission(
  role: Role | undefined | null,
  permission: Permission,
): boolean {
  return permissionsFor(role).includes(permission);
}
