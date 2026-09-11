"use client";

import { useState } from "react";
import type { UserProfile } from "@/types/database";

export default function CompteActions({ plan }: { plan: UserProfile["plan"] }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);

    const url = plan === "starter" ? "/api/stripe/portal" : "/api/stripe/checkout";

    try {
      const res = await fetch(url, { method: "POST" });
      const data = await res.json();

      if (!res.ok || !data.url) {
        setError(data.error ?? "Une erreur est survenue.");
        setLoading(false);
        return;
      }

      window.location.href = data.url;
    } catch {
      setError("Une erreur est survenue.");
      setLoading(false);
    }
  }

  return (
    <>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <button
        onClick={handleClick}
        disabled={loading}
        className="mt-4 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-emerald-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        {loading
          ? "..."
          : plan === "starter"
            ? "Gérer mon abonnement"
            : "Passer à l'abonnement (15 €/mois)"}
      </button>
    </>
  );
}
