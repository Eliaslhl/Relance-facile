# Décisions d'architecture stables — RelanceFacile

Fichier court, à lire uniquement quand une tâche en dépend réellement (pas
chargé automatiquement à chaque session).

- **Idée retenue** : relance automatique des factures impayées pour
  indépendants/TPE françaises. Prix de lancement : 15 €/mois, essai
  gratuit 14 jours.
- **Hébergement** : Netlify plutôt que Vercel — le plan Hobby gratuit de
  Vercel interdit officiellement l'usage commercial ; Netlify l'autorise
  explicitement sur son free tier.
- **Base de données/auth** : Supabase (PostgreSQL + Auth), RLS activé sur
  toutes les tables pour isoler les données par utilisateur (voir
  `supabase/schema.sql`).
- **Email transactionnel** : Resend (free tier 3000 emails/mois) plutôt
  qu'un service payant, tant que le volume reste sous ce seuil. Brevo avait
  été retenu initialement mais s'est révélé inutilisable pour cet
  utilisateur (raison externe, hors de notre contrôle), d'où la bascule.
- **Déclenchement des relances** : GitHub Actions (cron gratuit quotidien)
  appelle `GET /api/cron/relances`, protégée par le secret `CRON_SECRET`
  transmis en en-tête `Authorization: Bearer`.
- **Séquence de relance par défaut** : rappel courtois à J+3 après
  échéance, relance ferme à J+15, mise en demeure à J+30 — configurable
  par utilisateur dans `sequences_config`.
- **Paiement de l'abonnement** : Stripe Checkout + Billing Portal, intégré
  le 30/07/2026 (décision initiale d'attendre les premiers clients pilotes
  revue à la demande de l'utilisateur). Webhook `/api/stripe/webhook`
  maintient `user_profiles.plan` à jour.
- **Périmètre volontairement exclu du MVP** : facturation électronique
  conforme, lettre recommandée électronique intégrée, comptabilité
  complète, app mobile, multi-utilisateurs, intégrations comptables
  tierces, IA de rédaction personnalisée des relances.
