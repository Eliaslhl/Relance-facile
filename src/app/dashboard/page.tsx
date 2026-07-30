import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { Facture } from "@/types/database";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: factures } = await supabase
    .from("factures")
    .select("*")
    .returns<Facture[]>();

  const enAttente = (factures ?? []).filter((f) => f.statut === "en_attente");
  const enRetard = (factures ?? []).filter((f) => f.statut === "en_retard");

  const totalEnAttente = enAttente.reduce((sum, f) => sum + f.montant, 0);
  const totalEnRetard = enRetard.reduce((sum, f) => sum + f.montant, 0);

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="mb-8 text-2xl font-semibold">Tableau de bord</h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="animate-fade-in-up rounded-xl border border-emerald-200 bg-emerald-50/50 p-6 transition-shadow duration-200 hover:shadow-md">
          <p className="text-sm text-emerald-700">En attente de paiement</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {totalEnAttente.toFixed(2)} €
          </p>
          <p className="text-sm text-slate-500">
            {enAttente.length} facture(s)
          </p>
        </div>
        <div
          className="animate-fade-in-up rounded-xl border border-red-200 bg-red-50 p-6 transition-shadow duration-200 hover:shadow-md"
          style={{ animationDelay: "100ms" }}
        >
          <p className="text-sm text-red-600">En retard</p>
          <p className="mt-2 text-3xl font-bold text-red-700">
            {totalEnRetard.toFixed(2)} €
          </p>
          <p className="text-sm text-red-600">{enRetard.length} facture(s)</p>
        </div>
      </div>
    </main>
  );
}
