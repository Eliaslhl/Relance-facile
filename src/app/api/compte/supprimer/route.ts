import { NextResponse } from "next/server";
import { createClient, createAdminClient } from "@/lib/supabase/server";
import type { UserProfile } from "@/types/database";

/**
 * Suppression définitive du compte utilisateur (RGPD Art. 17 — droit à
 * l'effacement).
 *
 * La suppression de l'utilisateur via l'API admin Supabase Auth entraîne,
 * grâce aux contraintes `on delete cascade` du schéma, la suppression
 * automatique de toutes les données associées (clients, factures, relances,
 * sequences_config, user_profiles) — aucune suppression manuelle
 * table par table n'est nécessaire ici.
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
      .select("plan")
      .eq("id", user.id)
      .maybeSingle<Pick<UserProfile, "plan">>();

    // On évite de supprimer un compte avec un abonnement Stripe actif, pour
    // ne pas perdre la trace de facturation pendant qu'un abonnement tourne
    // encore — l'utilisateur doit d'abord résilier depuis "Mon compte".
    if (profil?.plan === "starter") {
      return NextResponse.json(
        {
          error:
            "Veuillez d'abord résilier votre abonnement depuis la page Mon compte avant de supprimer votre compte.",
        },
        { status: 400 }
      );
    }

    const admin = createAdminClient();
    const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);

    if (deleteError) {
      console.error("Échec suppression du compte utilisateur:", deleteError);
      return NextResponse.json(
        {
          error:
            "Une erreur est survenue lors de la suppression de votre compte. Veuillez réessayer ou nous contacter.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Échec suppression du compte utilisateur:", err);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de la suppression de votre compte. Veuillez réessayer ou nous contacter.",
      },
      { status: 500 }
    );
  }
}
