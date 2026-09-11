"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Client } from "@/types/database";

function aujourdhui() {
  return new Date().toISOString().slice(0, 10);
}

export default function NouvelleFactureForm({
  clients,
}: {
  clients: Client[];
}) {
  const router = useRouter();
  const [clientId, setClientId] = useState(clients[0]?.id ?? "");
  const [montant, setMontant] = useState("");
  const [dateEmission, setDateEmission] = useState(aujourdhui());
  const [dateEcheance, setDateEcheance] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!clientId) {
      setError("Veuillez sélectionner un client.");
      return;
    }

    const montantNombre = Number(montant);
    if (!montant || Number.isNaN(montantNombre) || montantNombre <= 0) {
      setError("Le montant doit être un nombre supérieur à 0.");
      return;
    }

    if (!dateEcheance) {
      setError("La date d'échéance est requise.");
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
      setError("Vous devez être connecté pour créer une facture.");
      return;
    }

    const { error: insertError } = await supabase.from("factures").insert({
      user_id: user.id,
      client_id: clientId,
      montant: montantNombre,
      date_emission: dateEmission,
      date_echeance: dateEcheance,
    });

    setLoading(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    router.push("/factures");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm text-slate-600">
        Client
        <select
          required
          value={clientId}
          onChange={(e) => setClientId(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
        >
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.nom}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm text-slate-600">
        Montant (€)
        <input
          type="number"
          step="0.01"
          min="0.01"
          placeholder="Montant"
          required
          value={montant}
          onChange={(e) => setMontant(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm text-slate-600">
        Date d&apos;émission
        <input
          type="date"
          required
          value={dateEmission}
          onChange={(e) => setDateEmission(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm text-slate-600">
        Date d&apos;échéance
        <input
          type="date"
          required
          value={dateEcheance}
          onChange={(e) => setDateEcheance(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
        />
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="mt-2 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => router.push("/factures")}
          disabled={loading}
          className="rounded-lg px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700 disabled:opacity-50"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-emerald-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          {loading ? "..." : "Créer"}
        </button>
      </div>
    </form>
  );
}
