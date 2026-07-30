import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";
import { checkRateLimit } from "@/lib/rate-limit";
import type { UserProfile } from "@/types/database";

/**
 * Crée une session Stripe Checkout (abonnement Starter, 15 €/mois,
 * essai de 14 jours) pour l'utilisateur connecté et renvoie son URL.
 * Le client redirige lui-même vers cette URL (pas de redirect serveur ici).
 */
export async function POST() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    if (!checkRateLimit(user.id, 5, 60_000)) {
      return NextResponse.json(
        { error: "Trop de tentatives. Veuillez réessayer dans une minute." },
        { status: 429 }
      );
    }

    const { data: profil } = await supabase
      .from("user_profiles")
      .select("email, stripe_customer_id")
      .eq("id", user.id)
      .maybeSingle<Pick<UserProfile, "email" | "stripe_customer_id">>();

    const stripeCustomerId = profil?.stripe_customer_id ?? null;
    const email = profil?.email ?? user.email ?? undefined;

    const priceId = process.env.STRIPE_PRICE_ID;
    if (!priceId) {
      return NextResponse.json(
        { error: "STRIPE_PRICE_ID manquante dans les variables d'environnement" },
        { status: 500 }
      );
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      subscription_data: { trial_period_days: 14 },
      client_reference_id: user.id,
      ...(stripeCustomerId
        ? { customer: stripeCustomerId }
        : { customer_email: email }),
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/compte?checkout=success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/compte?checkout=cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Échec création session Stripe Checkout:", err);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de la création de la session de paiement. Veuillez réessayer ou nous contacter.",
      },
      { status: 500 }
    );
  }
}
