import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type {
  UserProfile,
  Client,
  Facture,
  Relance,
  SequenceConfig,
} from "@/types/database";

/**
 * Export des données personnelles de l'utilisateur connecté (RGPD Art. 20 —
 * droit à la portabilité).
 *
 * Utilise le client Supabase "normal" (pas admin) pour bénéficier du
 * scoping RLS par utilisateur — pas besoin de filtrer manuellement par
 * user_id, les policies s'en chargent déjà.
 */
export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  try {
    const [profilRes, clientsRes, facturesRes, sequenceRes] =
      await Promise.all([
        supabase
          .from("user_profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle<UserProfile>(),
        supabase.from("clients").select("*").order("created_at", {
          ascending: true,
        }),
        supabase
          .from("factures")
          .select("*, clients(nom, email, entreprise)")
          .order("created_at", { ascending: true }),
        supabase
          .from("sequences_config")
          .select("*")
          .eq("user_id", user.id)
          .maybeSingle<SequenceConfig>(),
      ]);

    const clients = (clientsRes.data ?? []) as Client[];
    const factures = (facturesRes.data ??
      []) as Array<Facture & { clients: Pick<Client, "nom" | "email" | "entreprise"> | null }>;

    const factureIds = factures.map((f) => f.id);
    let relances: Relance[] = [];
    if (factureIds.length > 0) {
      // La policy RLS "relances_self" autorise la lecture des relances dont
      // la facture appartient à l'utilisateur courant.
      const { data: relancesData } = await supabase
        .from("relances")
        .select("*")
        .in("facture_id", factureIds)
        .order("date_envoi", { ascending: true });
      relances = (relancesData ?? []) as Relance[];
    }

    const data = {
      exporte_le: new Date().toISOString(),
      profil: profilRes.data ?? null,
      clients,
      factures,
      relances,
      sequences_config: sequenceRes.data ?? null,
    };

    return NextResponse.json(data, {
      headers: {
        "Content-Disposition": 'attachment; filename="relancefacile-export.json"',
      },
    });
  } catch (err) {
    console.error("Échec export des données utilisateur:", err);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de la génération de votre export de données. Veuillez réessayer ou nous contacter.",
      },
      { status: 500 }
    );
  }
}
