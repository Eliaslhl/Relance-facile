import Stripe from "stripe";

/**
 * Instance Stripe partagée pour les routes serveur (Checkout, Portail
 * client, webhook). Ne jamais importer ce module côté client.
 */
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  throw new Error("STRIPE_SECRET_KEY manquante dans les variables d'environnement");
}

export const stripe = new Stripe(stripeSecretKey);
