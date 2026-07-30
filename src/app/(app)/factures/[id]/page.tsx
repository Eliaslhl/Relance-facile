import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Facture, Relance } from "@/types/database";
import { STATUT_LABELS, STATUT_STYLES } from "../statut";
import MarquerPayeeBouton from "./marquer-payee-bouton";
import { DocumentTextIcon } from "@/components/icons";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const TYPE_RELANCE_LABELS: Record<Relance["type"], string> = {
  rappel: "Rappel",
  ferme: "Relance ferme",
  mise_en_demeure: "Mise en demeure",
};

const STATUT_ENVOI_LABELS: Record<Relance["statut_envoi"], string> = {
  envoye: "Envoyée",
  echec: "Échec",
  en_attente: "En attente",
};

interface FactureDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function FactureDetailPage({
  params,
}: FactureDetailPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: facture } = await supabase
    .from("factures")
    .select("*, clients(nom)")
    .eq("id", id)
    .maybeSingle<Facture & { clients: { nom: string } | null }>();

  if (!facture) {
    notFound();
  }

  const { data: relances } = await supabase
    .from("relances")
    .select("*")
    .eq("facture_id", id)
    .order("date_envoi", { ascending: false })
    .returns<Relance[]>();

  return (
    <main className="mx-auto max-w-4xl px-6 py-12 animate-fade-in-up">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <Link
            href="/factures"
            className="text-sm text-slate-500 transition-colors duration-150 hover:text-emerald-700 hover:underline"
          >
            ← Retour aux factures
          </Link>
          <div className="mt-2 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-violet-700">
              <DocumentTextIcon className="h-5 w-5" />
            </div>
            <h1 className="text-2xl font-semibold">
              Facture — {facture.clients?.nom ?? "—"}
            </h1>
          </div>
        </div>
        {facture.statut !== "payee" && (
          <MarquerPayeeBouton factureId={facture.id} />
        )}
      </div>

      <dl className="mb-10 grid grid-cols-2 gap-4 rounded-lg border border-slate-200 p-6 text-sm shadow-md sm:grid-cols-4">
        <div>
          <dt className="text-slate-500">Client</dt>
          <dd className="mt-1 font-medium">{facture.clients?.nom ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Montant</dt>
          <dd className="mt-1 font-medium">{facture.montant.toFixed(2)} €</dd>
        </div>
        <div>
          <dt className="text-slate-500">Date d&apos;émission</dt>
          <dd className="mt-1 font-medium">
            {new Date(facture.date_emission).toLocaleDateString("fr-FR")}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Date d&apos;échéance</dt>
          <dd className="mt-1 font-medium">
            {new Date(facture.date_echeance).toLocaleDateString("fr-FR")}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Statut</dt>
          <dd className="mt-1">
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${STATUT_STYLES[facture.statut]}`}
            >
              {STATUT_LABELS[facture.statut]}
            </span>
          </dd>
        </div>
      </dl>

      <h2 className="mb-4 text-lg font-semibold">Historique des relances</h2>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-slate-500">
            <th className="py-2">Type</th>
            <th className="py-2">Date d&apos;envoi</th>
            <th className="py-2">Statut</th>
          </tr>
        </thead>
        <tbody>
          {(relances ?? []).map((relance) => (
            <tr key={relance.id} className="border-b border-slate-100">
              <td className="py-2">{TYPE_RELANCE_LABELS[relance.type]}</td>
              <td className="py-2">
                {new Date(relance.date_envoi).toLocaleDateString("fr-FR")}
              </td>
              <td className="py-2">{STATUT_ENVOI_LABELS[relance.statut_envoi]}</td>
            </tr>
          ))}
          {(relances ?? []).length === 0 && (
            <tr>
              <td colSpan={3} className="py-6 text-center text-slate-400">
                Aucune relance envoyée pour le moment.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </main>
  );
}
