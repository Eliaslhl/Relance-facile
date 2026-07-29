import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-24 text-center">
      <h1 className="text-4xl font-bold tracking-tight">
        Ne perdez plus d&apos;argent à cause des impayés
      </h1>
      <p className="text-lg text-slate-600">
        RelanceFacile relance vos clients à votre place, automatiquement et
        professionnellement, jusqu&apos;au paiement.
      </p>
      <div className="flex gap-4">
        <Link
          href="/login"
          className="rounded-lg bg-slate-900 px-6 py-3 font-medium text-white hover:bg-slate-700"
        >
          Se connecter
        </Link>
        <Link
          href="/login?mode=signup"
          className="rounded-lg border border-slate-300 px-6 py-3 font-medium hover:bg-slate-100"
        >
          Essai gratuit 14 jours
        </Link>
      </div>
    </main>
  );
}
