import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Facture } from "@/types/database";

const STATUT_LABELS: Record<Facture["statut"], string> = {
  en_attente: "En attente",
  en_retard: "En retard",
  payee: "Payée",
};

const STATUT_STYLES: Record<Facture["statut"], string> = {
  en_attente: "bg-slate-100 text-slate-700",
  en_retard: "bg-red-100 text-red-700",
  payee: "bg-green-100 text-green-700",
};

export default async function FacturesPage() {
  const supabase = await createClient();
  const { data: factures } = await supabase
    .from("factures")
    .select("*, clients(nom)")
    .order("date_echeance", { ascending: true })
    .returns<(Facture & { clients: { nom: string } | null })[]>();

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Factures</h1>
        <Link
          href="/factures/nouveau"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
        >
          + Nouvelle facture
        </Link>
      </div>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-slate-500">
            <th className="py-2">Client</th>
            <th className="py-2">Montant</th>
            <th className="py-2">Échéance</th>
            <th className="py-2">Statut</th>
          </tr>
        </thead>
        <tbody>
          {(factures ?? []).map((facture) => (
            <tr key={facture.id} className="border-b border-slate-100">
              <td className="py-2">{facture.clients?.nom ?? "—"}</td>
              <td className="py-2">{facture.montant.toFixed(2)} €</td>
              <td className="py-2">
                {new Date(facture.date_echeance).toLocaleDateString("fr-FR")}
              </td>
              <td className="py-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${STATUT_STYLES[facture.statut]}`}
                >
                  {STATUT_LABELS[facture.statut]}
                </span>
              </td>
            </tr>
          ))}
          {(factures ?? []).length === 0 && (
            <tr>
              <td colSpan={4} className="py-6 text-center text-slate-400">
                Aucune facture pour le moment.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </main>
  );
}
