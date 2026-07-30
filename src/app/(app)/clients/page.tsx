import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { Client } from "@/types/database";
import NouveauClientBouton from "./nouveau-client-bouton";
import { UsersIcon } from "@/components/icons";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const AVATAR_COLORS = ["bg-emerald-500", "bg-violet-500", "bg-amber-500", "bg-sky-500"];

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
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <UsersIcon className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-semibold">Clients</h1>
        </div>
        <NouveauClientBouton />
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-2 shadow-md sm:p-4">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-2">Nom</th>
              <th className="py-2">Entreprise</th>
              <th className="py-2">Email</th>
            </tr>
          </thead>
          <tbody>
            {(clients ?? []).map((client, index) => (
              <tr
                key={client.id}
                className="border-b border-slate-100 transition-colors duration-150 hover:bg-emerald-50/60"
              >
                <td className="py-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium text-white ${AVATAR_COLORS[index % AVATAR_COLORS.length]}`}
                    >
                      {client.nom.charAt(0).toUpperCase()}
                    </span>
                    {client.nom}
                  </div>
                </td>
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
      </div>
    </main>
  );
}
