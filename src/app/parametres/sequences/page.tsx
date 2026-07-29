import { createClient } from "@/lib/supabase/server";
import type { SequenceConfig } from "@/types/database";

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
      {/* TODO: transformer en formulaire contrôlé + action serveur de sauvegarde */}
      <div className="flex flex-col gap-6">
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">
            Rappel courtois (jours après échéance)
          </span>
          <input
            type="number"
            defaultValue={config.jours_rappel}
            className="w-32 rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">
            Relance ferme (jours après échéance)
          </span>
          <input
            type="number"
            defaultValue={config.jours_relance_ferme}
            className="w-32 rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">
            Mise en demeure (jours après échéance)
          </span>
          <input
            type="number"
            defaultValue={config.jours_mise_en_demeure}
            className="w-32 rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
        <button className="w-fit rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
          Enregistrer
        </button>
      </div>
    </main>
  );
}
