# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Indépendants et TPE françaises, sans profil ou secteur prioritaire — le
produit vise large (freelances comme petites structures avec quelques
salariés), sans distinction de taille confirmée pour l'instant. Situation
commune : ils ont émis une facture qui reste impayée après échéance et
n'ont ni le temps ni l'envie de gérer eux-mêmes la relance client.

## Product Purpose

Automatiser la relance des factures impayées à la place de
l'indépendant/TPE, pour qu'il ne perde plus d'argent (ni de temps, ni de
confort relationnel avec ses clients) à cause des retards de paiement.
Succès = les factures en retard sont relancées automatiquement et
professionnellement jusqu'au paiement, sans action manuelle de
l'utilisateur.

## Positioning

Alternative volontairement légère et moins chère qu'une suite de
facturation/gestion complète. RelanceFacile ne cherche pas à tout faire
(facturation, comptabilité, etc.) : il fait une seule chose — la relance
automatique des impayés — et la fait bien, à un prix et une complexité
nettement inférieurs à un outil complet.

## Operating Context

- L'utilisateur crée/gère ses clients (`/clients`) et ses factures
  (`/factures`), configure sa séquence de relance dans
  `/parametres/sequences`, et suit ses montants en attente/en retard sur
  `/dashboard`.
- La relance elle-même est invisible pour l'utilisateur : un cron
  quotidien (GitHub Actions → `GET /api/cron/relances`) scanne les
  factures en retard et envoie l'email correspondant à l'étape de
  séquence via Resend.
- Séquence de relance par défaut (configurable par utilisateur) : rappel
  courtois à J+3 après échéance, relance ferme à J+15, mise en demeure à
  J+30.
- Abonnement et compte gérés sur `/compte` (Stripe Checkout + Billing Portal).

## Capabilities and Constraints

- Auth et isolation des données par utilisateur via Supabase (RLS activé
  sur toutes les tables).
- Emails transactionnels via Resend (free tier 3000/mois), tant que le
  volume reste sous ce seuil.
- Hébergement Netlify (choix motivé par l'autorisation explicite d'usage
  commercial sur son free tier, contrairement à Vercel Hobby).
- Paiement Stripe intégré (Checkout + Billing Portal), essai gratuit 14
  jours avant le premier prélèvement.
- Prix de lancement : 15 €/mois, essai gratuit 14 jours.
- Périmètre volontairement exclu du MVP, à ne pas réintroduire sans
  décision explicite : facturation électronique conforme, lettre
  recommandée électronique intégrée, comptabilité complète, app mobile,
  multi-utilisateurs, intégrations comptables tierces, IA de rédaction
  personnalisée des relances.

## Evidence on Hand

Aucune preuve client réelle à ce stade (MVP) : pas de témoignages, cas
clients, chiffres ou logos à utiliser. Le travail futur ne doit rien
inventer sur ce plan (pas de faux témoignage, pas de fausse statistique).

## Product Principles

1. Faire une seule chose très bien (la relance automatique des impayés)
   plutôt que d'étendre vers une suite de facturation/gestion complète.
2. Ne jamais se substituer à l'outil de facturation existant de
   l'utilisateur — RelanceFacile s'ajoute en couche de relance, il ne
   remplace rien.
3. Garder un prix et une complexité nettement inférieurs à une suite
   complète : c'est la condition de la position "alternative légère et
   moins chère".
4. Respecter le périmètre volontairement exclu du MVP (voir Capacités et
   contraintes) : ne pas y ajouter de fonctionnalités qui rapprocheraient
   le produit d'une suite complète sans décision explicite.
