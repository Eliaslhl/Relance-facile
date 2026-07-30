import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { UserProfile } from "@/types/database";
import CompteActions from "./compte-actions";
import SupprimerCompteBouton from "./supprimer-compte-bouton";
import { UserCircleIcon } from "@/components/icons";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function ComptePage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { checkout } = await searchParams;

  const supabase = await createClient();
  const { data } = await supabase
    .from("user_profiles")
    .select("*")
    .maybeSingle<UserProfile>();

  const plan = data?.plan ?? "essai";

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-violet-700">
          <UserCircleIcon className="h-5 w-5" />
        </div>
        <h1 className="text-2xl font-semibold">Mon compte</h1>
      </div>

      {checkout === "success" && (
        <p className="mb-6 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
          Abonnement activé avec succès.
        </p>
      )}
      {checkout === "cancel" && (
        <p className="mb-6 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-700">
          Paiement annulé — vous pouvez réessayer à tout moment.
        </p>
      )}

      <div className="animate-fade-in-up rounded-xl border border-slate-200 p-6 shadow-md">
        <p className="text-sm text-slate-500">Plan actuel</p>
        <p className="mt-1 text-lg font-medium">
          {plan === "starter" ? "Starter — 15 €/mois" : "Essai gratuit — 14 jours"}
        </p>
        <CompteActions plan={plan} />
      </div>

      <a
        href="/api/compte/export"
        download
        className="mt-6 inline-block rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium transition-colors duration-150 hover:border-emerald-300 hover:bg-emerald-50"
      >
        Télécharger mes données
      </a>

      <h2 className="mt-12 mb-2 text-lg font-semibold text-red-700">
        Zone dangereuse
      </h2>
      <p className="text-sm text-slate-600">
        La suppression de votre compte est définitive et effacera toutes vos
        données (clients, factures, historique de relances).
      </p>
      <SupprimerCompteBouton />
    </main>
  );
}
