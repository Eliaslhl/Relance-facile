"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface SequencesFormProps {
  joursRappel: number;
  joursRelanceFerme: number;
  joursMiseEnDemeure: number;
}

export default function SequencesForm({
  joursRappel,
  joursRelanceFerme,
  joursMiseEnDemeure,
}: SequencesFormProps) {
  const [rappel, setRappel] = useState(String(joursRappel));
  const [ferme, setFerme] = useState(String(joursRelanceFerme));
  const [miseEnDemeure, setMiseEnDemeure] = useState(String(joursMiseEnDemeure));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const joursRappelValue = Number(rappel);
    const joursFermeValue = Number(ferme);
    const joursMiseEnDemeureValue = Number(miseEnDemeure);

    if (
      !Number.isInteger(joursRappelValue) ||
      !Number.isInteger(joursFermeValue) ||
      !Number.isInteger(joursMiseEnDemeureValue) ||
      joursRappelValue <= 0 ||
      joursFermeValue <= 0 ||
      joursMiseEnDemeureValue <= 0
    ) {
      setError("Les 3 valeurs doivent être des nombres entiers positifs.");
      return;
    }

    if (
      !(joursRappelValue < joursFermeValue && joursFermeValue < joursMiseEnDemeureValue)
    ) {
      setError(
        "Les délais doivent être strictement croissants : rappel < relance ferme < mise en demeure."
      );
      return;
    }

    setLoading(true);

    const supabase = createClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setLoading(false);
      setError("Vous devez être connecté pour enregistrer ces réglages.");
      return;
    }

    const { error: upsertError } = await supabase
      .from("sequences_config")
      .upsert(
        {
          user_id: user.id,
          jours_rappel: joursRappelValue,
          jours_relance_ferme: joursFermeValue,
          jours_mise_en_demeure: joursMiseEnDemeureValue,
        },
        { onConflict: "user_id" }
      );

    setLoading(false);

    if (upsertError) {
      setError(upsertError.message);
      return;
    }

    setSuccess(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">
          Rappel courtois (jours après échéance)
        </span>
        <input
          type="number"
          value={rappel}
          onChange={(e) => setRappel(e.target.value)}
          className="w-32 rounded-lg border border-slate-300 px-3 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">
          Relance ferme (jours après échéance)
        </span>
        <input
          type="number"
          value={ferme}
          onChange={(e) => setFerme(e.target.value)}
          className="w-32 rounded-lg border border-slate-300 px-3 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">
          Mise en demeure (jours après échéance)
        </span>
        <input
          type="number"
          value={miseEnDemeure}
          onChange={(e) => setMiseEnDemeure(e.target.value)}
          className="w-32 rounded-lg border border-slate-300 px-3 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
        />
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && !error && (
        <p className="text-sm text-green-600">Enregistré.</p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="w-fit rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-emerald-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        {loading ? "..." : "Enregistrer"}
      </button>
    </form>
  );
}
