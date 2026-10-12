# Migration Clerk → Convex Auth : ce qui a changé et pourquoi

## Statut honnête
- **Fait et vérifié ici** : le code est écrit ; les types du backend passent (avec des *stubs* temporaires, car `@convex-dev/auth` n'est pas installable sans réseau) ; la syntaxe JSX est valide ; les 8 tests unitaires (`npm test`) passent.
- **Non vérifié ici** : l'installation réelle de `@convex-dev/auth`, sa compatibilité exacte avec Next.js 16.3.4, la connexion/inscription réelles, `next build`. J'ai utilisé uniquement les API que je connais de Convex Auth (`convexAuth`, `Password`, `getAuthUserId`, `authTables`, `ConvexAuthProvider`, `useAuthActions`) et **aucun middleware Next.js** pour éviter un risque d'incompatibilité avec Next 16. Si `npm install` ou `npx convex dev` signale une différence d'API, c'est le premier endroit à corriger (`convex/auth.ts`, `components/ConvexClientProvider.jsx`).
- **Rollback** : l'ancienne version Clerk est conservée dans `Mysoft_F_final.zip`. Clerk n'est supprimé de cette version qu'au niveau du code ; rien n'a été supprimé côté compte Clerk.

## Concepts (pour comprendre)
- *Avant* : Clerk authentifiait l'utilisateur et Convex devait valider un jeton Clerk (configuration fragile : issuer, intégration, variables).
- *Maintenant* : Convex Auth fait tout dans Convex. Il crée la session, signe les jetons et stocke les comptes dans votre base. Plus de service externe.
- `getAuthUserId(ctx)` (backend) renvoie l'identifiant de l'utilisateur de la session vérifiée. Notre `requirePermission` s'appuie dessus : **être connecté ne donne aucun droit**, seul le `role` stocké en base compte.
- Le navigateur n'envoie jamais de rôle : il est lu en base côté serveur.
- Sans middleware Next.js, la session vit dans le navigateur : la redirection de `/admin` vers `/sign-in` est une aide d'affichage ; la vraie protection est dans chaque fonction Convex (un appel direct au backend sans droit est refusé).

## Éléments remplacés ou retirés
| Élément | Devenu |
|---|---|
| `@clerk/nextjs` (package.json) | retiré (ajoutez `@convex-dev/auth`, `@auth/core` : voir DEPLOIEMENT.md) |
| `ClerkProvider` (app/layout.jsx) | supprimé ; `ConvexAuthProvider` dans `ConvexClientProvider.jsx` |
| `proxy.ts` (clerkMiddleware) | supprimé (inutile avec ce choix) |
| `convex/auth.config.ts` (issuer Clerk) | utilise `CONVEX_SITE_URL` |
| `<SignIn />`, `<UserButton />`, `useUser` | `components/auth/SignInForm.jsx`, bouton « Déconnexion », page `/account` |
| `MYSOFT_ADMIN_USER_ID`, `CLERK_*` | supprimés ; admin initial = `users:bootstrapAdmin` (CLI) |
| table `users` (clerkId...) | table `users` de Convex Auth + `role`, `active` (jamais déployée avant : aucune donnée perdue) |
| `users.ensureUser` | supprimé (la fiche est créée par Convex Auth à l'inscription) |

Inchangés : table `contacts` et ses données, formulaire de contact, pages publiques, design, rôles/permissions, journal d'audit.

## Fichiers ajoutés / modifiés
Ajoutés : `convex/auth.ts`, `convex/http.ts`, `components/auth/SignInForm.jsx`, `MIGRATION_CONVEX_AUTH.md`.
Modifiés : `convex/schema.ts`, `convex/auth.config.ts`, `convex/lib/auth.ts`, `convex/users.ts`, `app/layout.jsx`, `app/admin/layout.jsx`, `app/sign-in/[[...sign-in]]/page.jsx`, `app/account/page.jsx`, `components/ConvexClientProvider.jsx`, `components/admin/AdminShell.jsx`, `components/admin/UsersManager.jsx`, `package.json`, `.env.example`, `DEPLOIEMENT.md`.
Supprimé : `proxy.ts`.

## À faire par vous (dans l'ordre)
1. `npm install` puis `npm install @convex-dev/auth @auth/core@0.37.0` (vérifiez les versions sur https://labs.convex.dev/auth).
2. `npx @convex-dev/auth` (pose `SITE_URL`, `JWT_PRIVATE_KEY`, `JWKS` sur Convex ; gardez vos fichiers existants).
3. `npx convex dev` + `npm run dev`.
4. Créer votre compte sur `/sign-in`, puis `npx convex run users:bootstrapAdmin '{"email":"vous@exemple.com"}'`.
5. Tester : déconnecté → `/admin` redirige ; connecté admin → tableau de bord ; second compte → « Accès en attente » ; envoi d'un contact depuis `/contact` ; `npm run build`.
6. Seulement ensuite : supprimer l'application Clerk et ses clés.
