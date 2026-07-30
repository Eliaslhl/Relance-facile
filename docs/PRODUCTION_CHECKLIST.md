# Checklist avant mise en production — RelanceFacile

## Juridique
- [ ] Compléter toutes les valeurs `[À COMPLÉTER]` dans `src/config/legal.ts`
- [ ] Faire relire les pages légales (mentions légales, CGU, CGV, confidentialité) par un juriste
- [ ] Définir la politique de remboursement dans `src/app/cgv/page.tsx`
- [ ] Renseigner un médiateur de la consommation réel

## Sécurité
- [x] En-têtes de sécurité configurés (CSP, HSTS, X-Frame-Options, etc. — voir `next.config.mjs`)
- [x] Aucun secret dans le code (vérifié, `.env.local` gitignoré, `.env.example` ne contient que des clés vides)
- [x] Suppression de compte + export de données RGPD implémentés (`src/app/api/compte/supprimer/route.ts`, `src/app/api/compte/export/route.ts`)
- [ ] Passer les clés Stripe en mode live avant le premier vrai paiement
- [ ] Créer un webhook Stripe live séparé (le webhook actuel est en mode test)

## SEO
- [x] robots.txt et sitemap.xml générés (`src/app/robots.ts`, `src/app/sitemap.ts`)
- [x] Metadata Open Graph/Twitter, noindex sur pages privées
- [ ] Soumettre le site à Google Search Console une fois le domaine final choisi
- [ ] Créer une vraie image de partage `og-image.png` (référencée par `siteConfig.ogImage` dans `src/config/site.ts`, mais le dossier `public/` n'existe pas encore dans le projet — le fichier image doit être créé avant mise en production, sinon l'URL Open Graph pointera vers une image inexistante)

## Accessibilité
- [x] Labels associés aux champs de formulaire (login, clients, factures)
- [x] Modal client : rôle dialogue, fermeture Échap, focus initial
- [ ] Audit accessibilité complet avec un outil comme axe DevTools avant lancement public
- [ ] Piège de focus (focus trap) complet dans le modal client : seul un focus initial + fermeture Échap ont été mis en place, la navigation au clavier ne boucle pas encore à l'intérieur du modal

## Emails
- [ ] Vérifier un domaine réel dans Resend (le projet utilise Resend, pas Brevo — voir `src/lib/resend.ts` ; sans domaine vérifié, l'envoi est limité à l'adresse du compte propriétaire et ne peut pas atteindre de vrais clients)

## Déploiement
- [x] Site déployé sur Netlify (voir `netlify.toml`)
- [x] Secrets GitHub Actions configurés (`APP_URL`, `CRON_SECRET` — voir `.github/workflows/relances-quotidiennes.yml`)
- [ ] Domaine personnalisé si souhaité

## Tests
- [x] Suite de tests unitaires Vitest (séquences de relance, robots.ts, sitemap.ts)
- [ ] Pas de tests end-to-end (Playwright/Cypress) à ce stade — à envisager avant un lancement public
