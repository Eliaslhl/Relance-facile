import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";
import type { UserProfile } from "@/types/database";

/**
 * Crée une session du Billing Portal Stripe pour l'utilisateur connecté
 * (gestion de l'abonnement, moyen de paiement, factures) et renvoie son URL.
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

    const { data: profil } = await supabase
      .from("user_profiles")
      .select("stripe_customer_id")
      .eq("id", user.id)
      .maybeSingle<Pick<UserProfile, "stripe_customer_id">>();

    if (!profil?.stripe_customer_id) {
      return NextResponse.json(
        { error: "Aucun abonnement actif" },
        { status: 400 }
      );
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: profil.stripe_customer_id,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/compte`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Échec création session Stripe Billing Portal:", err);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de l'ouverture de l'espace de gestion de l'abonnement. Veuillez réessayer ou nous contacter.",
      },
      { status: 500 }
    );
  }
}
