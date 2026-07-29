# RelanceFacile

Relance automatique des factures impayées pour indépendants et TPE.
« Ne perdez plus d'argent à cause des impayés : RelanceFacile relance vos
clients à votre place, automatiquement et professionnellement, jusqu'au
paiement. »

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Supabase (base de données PostgreSQL + authentification)
- Resend (envoi d'emails transactionnels, 3000/mois gratuits)
- GitHub Actions (déclenchement quotidien de la relance automatique)
- Stripe (abonnement SaaS — à brancher une fois les premiers clients validés)

## Démarrage local

1. Installer les dépendances :
   ```bash
   npm install
   ```
2. Copier `.env.example` en `.env.local` et remplir les variables :
   - `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` /
     `SUPABASE_SERVICE_ROLE_KEY` : Project Settings > API sur supabase.com
   - `RESEND_API_KEY` / `RESEND_SENDER_EMAIL` : compte gratuit sur resend.com
   - `CRON_SECRET` : n'importe quelle chaîne aléatoire longue (utilisée pour
     protéger la route de relance automatique)
3. Créer un projet Supabase gratuit, puis exécuter le contenu de
   `supabase/schema.sql` dans l'éditeur SQL du projet.
4. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```

## Déploiement

Hébergement recommandé : **Netlify** (free tier explicitement autorisé en
usage commercial, contrairement au plan Hobby de Vercel). Connecter le repo
GitHub à Netlify, renseigner les mêmes variables d'environnement que
`.env.local` dans les paramètres du site.

## Relances automatiques

La route `GET /api/cron/relances` scanne chaque jour les factures en retard
et envoie l'email correspondant à l'étape de la séquence (rappel → relance
ferme → mise en demeure). Elle est protégée par le header
`Authorization: Bearer <CRON_SECRET>`.

Le déclenchement quotidien est géré gratuitement par
`.github/workflows/relances-quotidiennes.yml` (GitHub Actions, cron gratuit).
Il faut renseigner deux secrets dans **Settings > Secrets and variables >
Actions** du repo GitHub :

- `APP_URL` : l'URL de production du site (ex. `https://relancefacile.netlify.app`)
- `CRON_SECRET` : la même valeur que dans les variables d'environnement du site

## État du projet (MVP)

Les pages suivantes sont scaffoldées avec une structure fonctionnelle mais
des actions encore à brancher (marquées `// TODO` dans le code) :

- `/` — page d'atterrissage
- `/login` — connexion / inscription (Supabase Auth, déjà fonctionnel)
- `/dashboard` — vue d'ensemble des montants en attente / en retard
- `/clients` — liste des clients (création à brancher)
- `/factures` — liste des factures (création à brancher)
- `/parametres/sequences` — configuration des délais de relance (sauvegarde à brancher)
- `/compte` — plan et abonnement (Stripe à brancher)

Prochaines étapes suggérées : formulaires de création (clients, factures),
sauvegarde de la configuration de séquence, intégration Stripe Checkout pour
l'abonnement à 15 €/mois.
