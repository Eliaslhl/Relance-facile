import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { Client } from "@/types/database";
import NouveauClientBouton from "./nouveau-client-bouton";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function ClientsPage() {
  const supabase = await createClient();
  const { data: clients } = await supabase
    .from("clients")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Client[]>();

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Clients</h1>
        <NouveauClientBouton />
      </div>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-slate-500">
            <th className="py-2">Nom</th>
            <th className="py-2">Entreprise</th>
            <th className="py-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {(clients ?? []).map((client) => (
            <tr
              key={client.id}
              className="border-b border-slate-100 transition-colors duration-150 hover:bg-emerald-50/60"
            >
              <td className="py-2">{client.nom}</td>
              <td className="py-2">{client.entreprise ?? "—"}</td>
              <td className="py-2">{client.email}</td>
            </tr>
          ))}
          {(clients ?? []).length === 0 && (
            <tr>
              <td colSpan={3} className="py-6 text-center text-slate-400">
                Aucun client pour le moment.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </main>
  );
}
