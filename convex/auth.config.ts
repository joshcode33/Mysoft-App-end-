// Convex Auth émet et signe lui-même les jetons : le « domaine » est l'URL du
// déploiement Convex (variable fournie automatiquement par Convex, rien à saisir).
export default {
  providers: [
    {
      domain: process.env.CONVEX_SITE_URL,
      applicationID: "convex",
    },
  ],
};
