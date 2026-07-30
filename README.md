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
- Stripe (abonnement SaaS, 15 €/mois, essai 14 jours)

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
   - `STRIPE_SECRET_KEY` / `STRIPE_PRICE_ID` : Developers > API keys sur
     dashboard.stripe.com (créer un Price récurrent à 15 €/mois pour
     `STRIPE_PRICE_ID`), `STRIPE_WEBHOOK_SECRET` : voir section
     [Abonnement Stripe](#abonnement-stripe)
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

## Abonnement Stripe

`/compte` permet de s'abonner (Stripe Checkout, essai 14 jours) ou de gérer
un abonnement existant (Stripe Billing Portal). La route
`POST /api/stripe/webhook` maintient `user_profiles.plan` à jour à partir des
événements `checkout.session.completed`, `customer.subscription.updated` et
`customer.subscription.deleted`.

En production, créer un endpoint webhook dans **Dashboard > Developers >
Webhooks** pointant vers `<APP_URL>/api/stripe/webhook` (mêmes événements
ci-dessus), puis renseigner le secret de signature généré dans
`STRIPE_WEBHOOK_SECRET`.

## État du projet (MVP)

- `/` — page d'atterrissage
- `/login` — connexion / inscription (Supabase Auth)
- `/dashboard` — vue d'ensemble des montants en attente / en retard
- `/clients` — liste et création de clients
- `/factures` — liste, création et détail de facture (marquage "payée",
  historique des relances)
- `/parametres/sequences` — configuration des délais de relance
- `/compte` — plan et abonnement (Stripe Checkout / Customer Portal)

Reste à faire : configuration ESLint, tests automatisés, déploiement
(Netlify + secrets GitHub Actions).
