export default function ComptePage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="mb-8 text-2xl font-semibold">Mon compte</h1>
      <div className="rounded-xl border border-slate-200 p-6">
        <p className="text-sm text-slate-500">Plan actuel</p>
        <p className="mt-1 text-lg font-medium">Essai gratuit — 14 jours</p>
        {/* TODO: brancher Stripe Checkout / Customer Portal une fois
            le premier client validé (cf. plan de lancement). */}
        <button className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
          Passer à l&apos;abonnement (15 €/mois)
        </button>
      </div>
    </main>
  );
}
