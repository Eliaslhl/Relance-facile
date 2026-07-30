import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden px-6 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center"
      >
        <div className="h-96 w-[36rem] rounded-full bg-emerald-200/50 blur-3xl" />
      </div>
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center animate-fade-in-up">
        <span className="rounded-full bg-emerald-50 px-4 py-1 text-sm font-medium text-emerald-700">
          Relances automatiques, sans effort
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Ne perdez plus{" "}
          <span className="bg-linear-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
            d&apos;argent
          </span>{" "}
          à cause des impayés
        </h1>
        <p className="text-lg text-slate-600">
          RelanceFacile relance vos clients à votre place, automatiquement et
          professionnellement, jusqu&apos;au paiement.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/login"
            className="rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-emerald-700 hover:shadow-md active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            Se connecter
          </Link>
          <Link
            href="/login?mode=signup"
            className="rounded-lg border border-slate-300 px-6 py-3 font-medium text-slate-900 transition-all duration-200 hover:scale-105 hover:border-emerald-300 hover:bg-emerald-50 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            Essai gratuit 14 jours
          </Link>
        </div>
      </div>
    </main>
  );
}
