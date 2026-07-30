import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";
import type { UserProfile } from "@/types/database";

/**
 * Webhook Stripe : source de vérité pour la mise à jour du plan
 * (`user_profiles.plan`) suite aux événements d'abonnement.
 * Authentification via la signature Stripe uniquement (pas de session
 * utilisateur ni de secret applicatif ici).
 */
export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json(
      { error: "Configuration webhook Stripe incomplète" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Signature invalide";
    console.error("Échec vérification signature webhook Stripe:", message);
    return NextResponse.json({ error: `Webhook Error: ${message}` }, { status: 400 });
  }

  const supabase = createAdminClient();

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.client_reference_id;
      const customerId =
        typeof session.customer === "string"
          ? session.customer
          : session.customer?.id;

      if (!userId || !customerId) {
        console.error(
          "checkout.session.completed sans client_reference_id ou customer:",
          session.id
        );
        break;
      }

      // On récupère le profil existant pour ne pas écraser nom_entreprise
      // (ni l'email si déjà connu) lors de l'upsert.
      const { data: profilExistant } = (await supabase
        .from("user_profiles")
        .select("email, nom_entreprise")
        .eq("id", userId)
        .maybeSingle()) as { data: Pick<UserProfile, "email" | "nom_entreprise"> | null };

      let email = profilExistant?.email;
      if (!email) {
        const { data: authUser } = await supabase.auth.admin.getUserById(userId);
        email = authUser?.user?.email ?? "";
      }

      await supabase.from("user_profiles").upsert(
        {
          id: userId,
          email,
          nom_entreprise: profilExistant?.nom_entreprise ?? null,
          plan: "starter",
          stripe_customer_id: customerId,
        },
        { onConflict: "id" }
      );

      break;
    }

    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      const customerId =
        typeof subscription.customer === "string"
          ? subscription.customer
          : subscription.customer?.id;

      if (!customerId) {
        console.error(`${event.type} sans customer:`, subscription.id);
        break;
      }

      const nouveauPlan =
        subscription.status === "active" || subscription.status === "trialing"
          ? "starter"
          : "essai";

      await supabase
        .from("user_profiles")
        .update({ plan: nouveauPlan })
        .eq("stripe_customer_id", customerId);

      break;
    }

    default:
      break;
  }

  return NextResponse.json({ received: true });
}
