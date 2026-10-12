# Mysoft — Rapport d'audit et de synchronisation

**Limite générale** : l'environnement de travail n'avait ni réseau, ni accès à vos déploiements Convex, ni dépôt Git (`.git` absent de l'archive), ni binaires Windows exécutables. **Aucun parcours n'a été exécuté de bout en bout** (connexion, appels Convex réels, `next build`, lint). Aucune fonctionnalité n'est donc marquée « Fonctionnel et vérifié » sauf la logique pure testée automatiquement.

## A. État initial (principaux problèmes)
| Gravité | Problème |
|---|---|
| Critique | Authentification Clerk non transmise à Convex (« Non authentifié »), requête privée lancée avant l'initialisation de l'auth |
| Critique | `createContact` sans validation serveur ni limite anti-spam ; autorisation = un seul ID admin en variable |
| Élevée | Aucun contrôle de rôle, aucun index, lecture non bornée des contacts |
| Élevée | Clé secrète Clerk présente dans l'archive partagée (à régénérer) |
| Moyenne | Pages publiques (services, projets, équipe, blog, solutions, partenaires, coordonnées) entièrement statiques : l'administration n'avait aucun effet visible |
| Moyenne | Newsletter : champ et bouton désactivés, aucun backend |
| Moyenne | Coordonnées (téléphone, e-mail, WhatsApp) dupliquées en dur dans 10 fichiers |

## B. Corrections réalisées
Clerk → Convex Auth (`convex/auth.ts`, `http.ts`, `auth.config.ts`, `components/auth/SignInForm.jsx`, `app/account`), rôles et permissions (`convex/lib/permissions.ts`, `lib/auth.ts`), validation (`lib/validation.ts`), anti-spam (`lib/rateLimit.ts`), audit (`lib/audit.ts`), contacts complets, utilisateurs, journal, statistiques, articles/catégories, services, solutions, projets, équipe, partenaires, paramètres, fichiers (contrôle par octets), notifications, newsletter, tâches de nettoyage horaires, administration complète, pages publiques branchées. Détail : `MIGRATION_CONVEX_AUTH.md` et `DEPLOIEMENT.md`.

## C. Connexions frontend → backend
Contrôle automatique : **40 appels `api.*` du frontend, tous associés à une fonction backend existante** ; champs des formulaires d'administration = validateurs backend (5 modules).

| Fonctionnalité | Frontend | Backend Convex | État |
|---|---|---|---|
| Formulaire de contact | `app/contact/page.jsx` | `contacts.createContact` | Non vérifié (code + validation testée) |
| Admin contacts (liste, filtre, détail, statut, notes, attribution, archivage, suppression) | `components/admin/Contacts*` | `contacts.list/get/updateStatus/addNote/assign/remove` | Non vérifié |
| Connexion / inscription / déconnexion | `components/auth/SignInForm.jsx`, `AdminShell` | Convex Auth | Non vérifié (API de la bibliothèque non confrontée à la version installée) |
| Rôles et utilisateurs | `UsersManager` | `users.*` | Non vérifié |
| Blog public (liste, filtres, recherche, détail) | `app/blog`, `BlogListing`, `app/blog/[slug]` | `articles.listForBlog/getBySlug` | Non vérifié |
| Articles admin | `ArticlesManager`, `ArticleEditor` | `articles.*`, `categories.*` | Non vérifié |
| Newsletter | `NewsletterForm`, `NewsletterManager` | `newsletter.*` | Non vérifié |
| Services, solutions, projets, équipe, partenaires (public + admin) | pages publiques, `ContentManager` | `services/solutions/projects/team/partners.*` | Non vérifié |
| Coordonnées et réseaux | Navbar, Footer, Contact, pages légales | `settings.getPublic/set` | Non vérifié |
| Images | `ImageFields` | `files.*` | Non vérifié |
| Notifications e-mail | — | `notifications.send` | Non fonctionnel tant que Resend n'est pas configuré (journalisé « skipped ») |
| Validation des contacts, permissions, liens, détection d'images | — | `convex/lib/*` | **Fonctionnel et vérifié** (8 tests unitaires) |

## D. Authentification et sécurité (inspection du code)
- 36 fonctions Convex exportées ; seules **8 sont publiques sans identité, volontairement** : `articles.listPublished/listForBlog/getBySlug`, `categories.list`, `settings.getPublic`, `contacts.createContact`, `newsletter.subscribe`, `users.me` (renvoie null si non connecté). Toutes les autres appellent `requirePermission`/`requireUser`. Les `listPublished` des modules services/solutions/projets/équipe/partenaires sont publics par construction et ne renvoient que le contenu publié.
- Le rôle est lu en base côté serveur ; aucune valeur du navigateur n'est crue. Pas d'auto-attribution, dernier admin protégé, premier admin par commande CLI interne.
- Aucun secret dans le code client ni dans `NEXT_PUBLIC_*` (contrôle par recherche). `.env.local` exclu de l'archive.
- Risques restants : inscriptions ouvertes (comptes sans droit), pas de vérification d'e-mail ni de réinitialisation de mot de passe, pas de CAPTCHA, anciens comptes Clerk non migrés (aucune donnée utilisateur Clerk n'a été supprimée ni importée).

## E. Tests
Exécutés (réels) : `npm test` → 8/8 ; `tsc` sur le backend avec stubs temporaires pour `@convex-dev/auth` → 0 erreur ; vérification de syntaxe et de noms de tous les composants JSX → 0 erreur ; contrôle croisé des appels API → 0 écart ; recherche de secrets → rien.
**Non exécutés** : `npm install`, lint, `next build`, Convex réel, connexion, soumission de formulaire, tests après actualisation, erreurs réseau, tests mobile.

## F. Lacunes restantes
- Bouton de langue **EN** désactivé : la version anglaise n'existe pas (hors périmètre backend).
- Pages « À propos », « Solutions/Probs », « Solutions/Academia », pages légales : textes éditoriaux statiques volontairement conservés (conformément à la consigne de ne pas inventer de dynamisme).
- Newsletter : pas d'envoi ni de double confirmation tant qu'aucun fournisseur d'e-mail n'est configuré.
- Documents privés non pris en charge ; ancienne table `users` : champs hérités `clerkId`, `createdAt`, `lastSeenAt` à retirer du schéma après nettoyage.
- Pas de lint configuré dans l'archive, pas de tests d'intégration automatisés.

## G. Prochaines actions (ordre de priorité)
1. `npm install` puis `npm install @convex-dev/auth @auth/core@0.37.0`, `npx convex dev` : corriger toute différence d'API signalée (premiers fichiers : `convex/auth.ts`, `ConvexClientProvider.jsx`).
2. Créer le compte, `npx convex run users:bootstrapAdmin '{"email":"..."}'`, vérifier `/admin`.
3. `npm run build` et corriger les éventuelles erreurs.
4. Dérouler le parcours de test de `DEPLOIEMENT.md` (contact → admin → statut ; second compte refusé ; article publié → `/blog`).
5. Importer le contenu actuel (Services, Projets, Solutions) puis publier équipe/partenaires.
6. Régénérer la clé secrète Clerk ; configurer Resend avant tout envoi e-mail ou newsletter ; décider de la suppression de Clerk.
