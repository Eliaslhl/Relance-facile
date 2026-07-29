import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { envoyerEmail } from "@/lib/brevo";
import { genererContenuRelance } from "@/lib/relances/templates";
import type { Facture, Client, SequenceConfig, TypeRelance } from "@/types/database";

/**
 * Route appelée une fois par jour par un workflow GitHub Actions
 * (voir .github/workflows/relances-quotidiennes.yml).
 * Protégée par un secret partagé (CRON_SECRET) transmis en en-tête Authorization.
 *
 * Logique :
 * 1. Récupère toutes les factures non payées dont l'échéance est passée.
 * 2. Calcule le nombre de jours de retard.
 * 3. Compare aux seuils de la séquence de relance de l'utilisateur.
 * 4. Envoie l'email correspondant si l'étape n'a pas déjà été envoyée.
 */
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const supabase = createAdminClient();
  const aujourdhui = new Date();

  const { data: factures, error } = await supabase
    .from("factures")
    .select("*, clients(*), sequences_config:user_id(*)")
    .neq("statut", "payee")
    .lt("date_echeance", aujourdhui.toISOString());

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const resultats: Array<{ facture_id: string; type: TypeRelance | null }> = [];

  for (const facture of (factures ?? []) as Array<
    Facture & { clients: Client; sequences_config: SequenceConfig[] }
  >) {
    const config = facture.sequences_config?.[0];
    if (!config || !config.actif) continue;

    const joursDeRetard = Math.floor(
      (aujourdhui.getTime() - new Date(facture.date_echeance).getTime()) /
        (1000 * 60 * 60 * 24)
    );

    let typeAEnvoyer: TypeRelance | null = null;
    if (joursDeRetard >= config.jours_mise_en_demeure) {
      typeAEnvoyer = "mise_en_demeure";
    } else if (joursDeRetard >= config.jours_relance_ferme) {
      typeAEnvoyer = "ferme";
    } else if (joursDeRetard >= config.jours_rappel) {
      typeAEnvoyer = "rappel";
    }

    if (!typeAEnvoyer) continue;

    // Évite d'envoyer deux fois la même étape de relance pour cette facture.
    const { data: dejaEnvoyee } = await supabase
      .from("relances")
      .select("id")
      .eq("facture_id", facture.id)
      .eq("type", typeAEnvoyer)
      .maybeSingle();

    if (dejaEnvoyee) continue;

    const { sujet, html } = genererContenuRelance({
      type: typeAEnvoyer,
      clientNom: facture.clients.nom,
      montant: facture.montant,
      numeroFacture: facture.id.slice(0, 8),
      dateEcheance: facture.date_echeance,
      nomEntreprise: "RelanceFacile", // TODO: remplacer par le nom d'entreprise réel de l'utilisateur
    });

    try {
      await envoyerEmail({
        destinataireEmail: facture.clients.email,
        destinataireNom: facture.clients.nom,
        sujet,
        contenuHtml: html,
      });

      await supabase.from("relances").insert({
        facture_id: facture.id,
        type: typeAEnvoyer,
        statut_envoi: "envoye",
      });

      await supabase
        .from("factures")
        .update({ statut: "en_retard" })
        .eq("id", facture.id);

      resultats.push({ facture_id: facture.id, type: typeAEnvoyer });
    } catch (err) {
      await supabase.from("relances").insert({
        facture_id: facture.id,
        type: typeAEnvoyer,
        statut_envoi: "echec",
      });
      console.error(`Échec relance facture ${facture.id}:`, err);
    }
  }

  return NextResponse.json({ traitees: resultats.length, resultats });
}
