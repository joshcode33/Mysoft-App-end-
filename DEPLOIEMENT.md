# Mysoft — Installation, sécurité et déploiement

> Tout ce qui suit a été relu et vérifié statiquement (types Convex, syntaxe, tests unitaires).
> Les points marqués **[À FAIRE PAR VOUS]** nécessitent vos comptes Convex / Vercel.

## 1. Démarrage local

```bash
npm install
npx convex dev        # 1er terminal : synchronise convex/ et régénère convex/_generated
npm run dev           # 2e terminal : http://localhost:3000
npm test              # tests de validation et de permissions (Node 22.6+)
```

Copiez `.env.example` vers `.env.local` et remplissez-le (l'URL Convex).

## 2. Authentification Convex Auth (e-mail + mot de passe)

La session est gérée par Convex Auth (`convex/auth.ts`, `convex/http.ts`, `convex/auth.config.ts`) et transmise automatiquement à Convex par `ConvexAuthProvider`.

**[À FAIRE PAR VOUS]** — étapes hors du code :

```bash
npm install @convex-dev/auth @auth/core@0.37.0   # versions à valider avec la doc officielle
npx @convex-dev/auth                              # génère JWT_PRIVATE_KEY, JWKS et SITE_URL sur le déploiement Convex
```
> L'assistant `npx @convex-dev/auth` peut proposer de créer/modifier `convex/auth.ts`, `auth.config.ts`, `http.ts` et `schema.ts` : ces fichiers existent déjà dans ce projet — **gardez les vôtres** (refusez l'écrasement). Ce qui compte, ce sont les variables qu'il pose sur Convex.

Ensuite : `npx convex dev` puis `npm run dev`. Page de connexion/inscription : `/sign-in`.

Si `/admin` renvoie vers `/sign-in` en boucle après connexion : vérifiez dans le Dashboard Convex que `SITE_URL`, `JWT_PRIVATE_KEY` et `JWKS` existent sur **le bon déploiement** (dev ≠ prod).

## 3. Rôles et autorisations

| Rôle | Droits |
|---|---|
| **Administrateur** | tout : contacts, contenu, publication, suppressions, paramètres, utilisateurs/rôles, journal, statistiques |
| **Éditeur** | contenu (créer/modifier/publier/archiver), images, statistiques du contenu. Aucun accès aux demandes de contact, aux utilisateurs, ni aux suppressions définitives |
| **Commercial** | consulter et traiter les demandes (statut, notes, attribution), statistiques des demandes |
| *(aucun)* | compte connecté mais sans rôle : **aucun accès** |

La matrice est dans `convex/lib/permissions.ts` (un seul endroit).

**Premier administrateur (procédure contrôlée)** :
1. Créez votre compte sur `/sign-in` (« Créer un compte »).
2. Dans le terminal du projet : `npx convex run users:bootstrapAdmin '{"email":"vous@exemple.com"}'` (production : ajoutez `--prod`).
3. Reconnectez-vous : le tableau de bord s'affiche.

Cette fonction est `internal` : elle n'est appelable que depuis votre terminal / Dashboard Convex, jamais depuis le navigateur. Vérifiez que le nom/e-mail affiché par la commande est bien le vôtre (si quelqu'un avait créé un compte avec votre e-mail avant vous, vous ne pourriez pas vous inscrire : changez alors d'adresse).

**Attribuer / révoquer un rôle** : un administrateur → *Utilisateurs* → choisit le rôle ou désactive le compte. Garde-fous serveur : on ne modifie pas son propre rôle, on ne retire pas le dernier administrateur, aucun formulaire public n'attribue de rôle.

**Inscriptions ouvertes** : n'importe qui peut créer un compte, mais il n'a aucun droit (« Accès en attente »). Limite connue : pas de vérification de l'e-mail ni de « mot de passe oublié » (nécessitent un fournisseur d'e-mail ; à ajouter avec Resend).

## 4. Contacts

- Formulaire public sans compte ; validation serveur stricte (champs, e-mail, longueurs, sujet parmi la liste du site, rejet des données inattendues).
- Anti-spam : champ piège invisible + limite de 3 envois/heure par e-mail et 200/heure au total (`convex/contacts.ts`).
- Administration : recherche, filtres statut/sujet, tri, pagination, détail, statuts `new / in_progress / completed / archived`, notes internes, attribution, historique, archivage, suppression (admin).
- **Demandes déjà enregistrées** : lancer une fois `npx convex run contacts:backfillSearch` (rend l'ancienne base recherchable ; non destructif).

**Conservation des données personnelles (recommandation)** : conserver les demandes traitées 24 mois maximum, puis les supprimer ou les anonymiser. Archivez au lieu de supprimer tant que nécessaire. Aucune donnée n'est stockée au-delà des champs du formulaire.

## 5. Contenu, fichiers, notifications

- **Blog entièrement connecté** : `/blog` affiche les articles publiés (« À la une » = le plus récent, filtres par catégorie, recherche par mot-clé, bouton « Voir plus d'articles », temps de lecture calculé), `/blog/<slug>` affiche l'article (catégories et tags cliquables, métadonnées SEO et image de partage), le sitemap les référence et le formulaire newsletter est actif. Tant qu'**aucun** article n'est publié, la page garde son contenu d'attente d'origine. Les brouillons et archives n'apparaissent jamais publiquement ; le blog public lit les 100 articles publiés les plus récents. Mode d'emploi : Administration > Articles > Nouvel article > Enregistrer > **Publier**. Les catégories se créent sur la page Articles.
- Articles (brouillon → publié → archivé), catégories, tags, SEO ; services, solutions, projets, équipe. Seul le contenu **publié** est lisible publiquement. Page publique d'un article : `/blog/<slug>` ; la page `/blog` affiche automatiquement les articles publiés (rien tant qu'il n'y en a pas).
- **Pages publiques branchées sur l'administration** : accueil (services, projets), `/services`, `/projects` (+ `/projects/<slug>` pour les nouveaux projets), `/team`, `/blog` (+ `/blog/<slug>`), pied de page (téléphone et e-mail depuis *Paramètres du site*) et sitemap. Règle : tant qu'**aucun** élément n'est publié, la page garde son contenu actuel ; dès qu'au moins un élément est publié, la liste de la base **remplace** le contenu par défaut. Pour partir du contenu actuel, utilisez le bouton **« Importer le contenu actuel du site »** (Services, Projets) : il ne crée aucun doublon. Pour l'équipe, ajoutez les membres et leurs photos depuis l'administration (les photos actuelles sont des fichiers du dossier `public/`, non importables automatiquement).
- **Newsletter** : le formulaire de `/blog` enregistre les adresses (validation, anti-spam, aucune révélation des adresses déjà inscrites). Administration > Newsletter : liste, désinscription, suppression, export CSV. Limites : aucun e-mail n'est envoyé automatiquement, pas de confirmation par e-mail (double opt-in) ni de lien de désinscription tant qu'aucun fournisseur d'e-mail n'est configuré ; ajoutez-les avant tout envoi réel.
- **Coordonnées et réseaux** (Administration > Paramètres du site) : e-mail, téléphone, WhatsApp, Instagram, etc. alimentent le pied de page, la barre de navigation (WhatsApp, Instagram), la page Contact et les pages légales. Valeurs actuelles du site utilisées par défaut. Le bouton Instagram reste désactivé tant qu'aucun lien n'est renseigné.
- **Solutions** (accueil, `/solutions`, `/solutions/<slug>`) et **Partenaires** (`/partners`, accueil) sont gérés depuis l'administration ; bouton « Importer le contenu actuel du site » pour les solutions (Probs, Academia). Aucun partenaire n'est pré-rempli : tant qu'il n'y en a pas, le texte actuel de la page est conservé. Les pages détaillées `/solutions/probs`, `/solutions/academia` et `/projects/probs` restent des pages éditoriales statiques.
- Restent **statiques par choix** (contenu éditorial, pas de donnée serveur) : À propos, Solutions Probs/Academia (détail), pages légales (texte), section « approche » de l'accueil. Le sélecteur de langue FR/EN est désactivé (aucune version anglaise n'existe : ce n'est pas une fonction backend).
- Ces pages sont rendues à chaque visite (contenu toujours à jour) ; si Convex est indisponible, elles affichent leur contenu par défaut.
- Images : PNG/JPEG/WebP/GIF, 5 Mo max, vérifiées côté serveur **sur les octets réels** (pas seulement l'extension). Les fichiers jamais validés sont supprimés automatiquement après 24 h. Suppression refusée si l'image est encore utilisée. Limite connue : pas de stockage de documents *privés* (les URL d'images sont publiques) ; coûts : voir la tarification du stockage Convex.
- E-mails : via Resend, **uniquement** si `RESEND_API_KEY`, `NOTIFY_FROM_EMAIL`, `NOTIFY_TO_EMAIL` sont définies dans Convex. Sinon la notification est journalisée « skipped » (aucun faux succès). 3 tentatives, anti-doublon, résultats dans la table `notificationLogs`. **Non testé avec un vrai fournisseur** : envoyez une demande de contact test après configuration et vérifiez la réception.

## 6. Tests exécutés pour cette livraison

| Test | Résultat |
|---|---|
| `npm test` : validation des contacts (champs, e-mail, longueurs, sujet), liens dangereux, détection d'images par octets, matrice de permissions | 8/8 réussis |
| Vérification des types TypeScript du backend Convex | aucune erreur |
| Vérification de syntaxe de tous les composants/pages JSX | aucune erreur |
| Recherche de secrets / `dangerouslySetInnerHTML` / `localStorage` dans le code | rien trouvé |
| Contrôle d'accès : chaque requête/mutation privée appelle `requirePermission` | vérifié par relecture |

**Non exécuté (impossible sans vos comptes)** : connexion Convex Auth réelle (inscription, connexion, session), appels Convex réels, `next build`, envoi d'e-mail. Faites ce parcours après l'étape 2 :
1. Visiteur déconnecté → `/admin` redirige vers `/sign-in`.
2. Après `users:bootstrapAdmin` sur votre compte → le tableau de bord s'affiche ; actualiser la page garde la session ; « Déconnexion » ramène à `/sign-in`.
3. Envoyer une demande depuis `/contact` → elle apparaît dans *Demandes de contact*.
4. Se connecter avec un second compte → « Accès en attente » ; lui donner le rôle Commercial → il voit les demandes mais pas *Utilisateurs*.
5. `npm run build` → doit réussir.

## 7. Production **[À FAIRE PAR VOUS]**

1. `npx convex deploy` crée/utilise le déploiement **production** (distinct du `dev`). Lancez `npx @convex-dev/auth` pour ce déploiement avec `SITE_URL=https://mysft.site`, puis `npx convex run --prod users:bootstrapAdmin '{"email":"..."}'`.
2. Hébergeur Next.js (ex. Vercel) : variable `NEXT_PUBLIC_CONVEX_URL` (production). Aucune clé secrète côté Next.js. Commande de build : `npx convex deploy --cmd 'npm run build'`.
3. Notifications e-mail : variables Resend dans le Dashboard Convex (voir section 5).
4. Vérifier après déploiement : site public, formulaire de contact, connexion, `/admin`, un test de rôle.
5. **Retour arrière** : redéployer le commit Git précédent (hébergeur) ; pour Convex, `git checkout <ancien commit> && npx convex deploy`. Les données ne sont jamais modifiées de façon destructive par les déploiements.
6. **Sauvegardes** : Dashboard Convex → *Backups* (sauvegarde manuelle avant tout changement de schéma ; sauvegardes automatiques selon votre offre) ou `npx convex export --path sauvegarde.zip`. Restauration : `npx convex import --replace sauvegarde.zip` (à tester d'abord sur le déploiement dev).
7. **Clerk** : l'ancienne clé secrète de test a été partagée dans une archive — supprimez/régénérez-la dans le Dashboard Clerk, puis fermez l'application Clerk quand vous êtes sûr de ne plus revenir en arrière.

## 8. Limitations connues et suites recommandées

- Les pages Solutions, À propos et Partenaires restent statiques.
- Témoignages et partenaires : volontairement non créés (aucune donnée à inventer).
- Contenu des articles en texte simple (paragraphes + sous-titres `##`), sans HTML (pour éviter toute injection).
- Anti-spam : pas de CAPTCHA ; si le spam augmente, ajouter Cloudflare Turnstile.
- Statistiques : comptage plafonné à 2000 par catégorie (affiché « 2000+ »).
