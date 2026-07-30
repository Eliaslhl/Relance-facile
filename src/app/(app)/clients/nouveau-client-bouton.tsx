"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function NouveauClientBouton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [entreprise, setEntreprise] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const nomInputRef = useRef<HTMLInputElement>(null);

  function fermerEtReinitialiser() {
    setOpen(false);
    setNom("");
    setEmail("");
    setEntreprise("");
    setError(null);
  }

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        fermerEtReinitialiser();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      nomInputRef.current?.focus();
    }
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setLoading(false);
      setError("Vous devez être connecté pour créer un client.");
      return;
    }

    const { error: insertError } = await supabase.from("clients").insert({
      user_id: user.id,
      nom,
      email,
      entreprise: entreprise.trim() === "" ? null : entreprise.trim(),
    });

    setLoading(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    fermerEtReinitialiser();
    router.refresh();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-emerald-700 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        + Nouveau client
      </button>
      {open && (
        <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="nouveau-client-titre"
            className="animate-scale-in w-full max-w-sm rounded-lg bg-white p-6 shadow-xl"
          >
            <h2 id="nouveau-client-titre" className="mb-4 text-lg font-semibold">
              Nouveau client
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label htmlFor="client-nom" className="sr-only">
                Nom
              </label>
              <input
                id="client-nom"
                ref={nomInputRef}
                type="text"
                placeholder="Nom"
                required
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                className="rounded-lg border border-slate-300 px-4 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
              />
              <label htmlFor="client-email" className="sr-only">
                Email
              </label>
              <input
                id="client-email"
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg border border-slate-300 px-4 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
              />
              <label htmlFor="client-entreprise" className="sr-only">
                Entreprise (optionnel)
              </label>
              <input
                id="client-entreprise"
                type="text"
                placeholder="Entreprise (optionnel)"
                value={entreprise}
                onChange={(e) => setEntreprise(e.target.value)}
                className="rounded-lg border border-slate-300 px-4 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
              />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="mt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={fermerEtReinitialiser}
                  disabled={loading}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700 disabled:opacity-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-emerald-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                  {loading ? "..." : "Créer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
