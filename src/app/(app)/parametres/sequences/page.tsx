import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { SequenceConfig } from "@/types/database";
import SequencesForm from "./sequences-form";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function SequencesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("sequences_config")
    .select("*")
    .maybeSingle<SequenceConfig>();

  const config = data ?? {
    jours_rappel: 3,
    jours_relance_ferme: 15,
    jours_mise_en_demeure: 30,
    actif: true,
  };

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="mb-2 text-2xl font-semibold">Séquence de relance</h1>
      <p className="mb-8 text-sm text-slate-500">
        Définissez à quel moment chaque type de relance est envoyé après
        l&apos;échéance d&apos;une facture impayée.
      </p>
      <SequencesForm
        joursRappel={config.jours_rappel}
        joursRelanceFerme={config.jours_relance_ferme}
        joursMiseEnDemeure={config.jours_mise_en_demeure}
      />
    </main>
  );
}
