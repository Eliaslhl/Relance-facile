import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Client } from "@/types/database";
import NouvelleFactureForm from "./nouvelle-facture-form";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function NouvelleFacturePage() {
  const supabase = await createClient();
  const { data: clients } = await supabase
    .from("clients")
    .select("*")
    .order("nom", { ascending: true })
    .returns<Client[]>();

  return (
    <main className="mx-auto max-w-lg px-6 py-12">
      <h1 className="mb-8 text-2xl font-semibold">Nouvelle facture</h1>
      {(clients ?? []).length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
          <p className="mb-4">
            Vous devez d&apos;abord créer un client avant de pouvoir créer une
            facture.
          </p>
          <Link
            href="/clients"
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-emerald-700 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            Créer un client
          </Link>
        </div>
      ) : (
        <NouvelleFactureForm clients={clients ?? []} />
      )}
    </main>
  );
}
