import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Facture } from "@/types/database";
import { STATUT_LABELS, STATUT_STYLES } from "./statut";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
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
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-emerald-700 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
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
            <tr
              key={facture.id}
              className="border-b border-slate-100 transition-colors duration-150 hover:bg-emerald-50/60"
            >
              <td>
                <Link href={`/factures/${facture.id}`} className="block py-2">
                  {facture.clients?.nom ?? "—"}
                </Link>
              </td>
              <td>
                <Link href={`/factures/${facture.id}`} className="block py-2">
                  {facture.montant.toFixed(2)} €
                </Link>
              </td>
              <td>
                <Link href={`/factures/${facture.id}`} className="block py-2">
                  {new Date(facture.date_echeance).toLocaleDateString("fr-FR")}
                </Link>
              </td>
              <td>
                <Link href={`/factures/${facture.id}`} className="block py-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${STATUT_STYLES[facture.statut]}`}
                  >
                    {STATUT_LABELS[facture.statut]}
                  </span>
                </Link>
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
