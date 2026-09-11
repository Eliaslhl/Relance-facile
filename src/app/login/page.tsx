"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

/**
 * Traduit les messages d'erreur Supabase les plus courants en français
 * actionnable. Pour tout message non reconnu, on affiche le message brut
 * de Supabase plutôt que de masquer une information potentiellement utile.
 */
function translateAuthError(message: string): string {
  const known: Record<string, string> = {
    "Email not confirmed":
      "Votre email n'a pas encore été confirmé. Vérifiez votre boîte de réception ou renvoyez l'email de confirmation.",
    "Invalid login credentials": "Email ou mot de passe incorrect.",
  };
  return known[message] ?? message;
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isSignup = searchParams.get("mode") === "signup";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResend, setShowResend] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [resetError, setResetError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResendMessage(null);
    setResetMessage(null);
    setResetError(null);
    const supabase = createClient();

    const { error } = isSignup
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) {
      setError(translateAuthError(error.message));
      setShowResend(error.message === "Email not confirmed");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  async function handleResendConfirmation() {
    setResendMessage(null);
    if (!email) {
      setError("Veuillez saisir votre email pour renvoyer la confirmation.");
      return;
    }
    setResendLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.resend({ type: "signup", email });
    setResendLoading(false);

    if (error) {
      setError(translateAuthError(error.message));
      return;
    }

    setResendMessage("Email de confirmation renvoyé.");
  }

  async function handleForgotPassword() {
    setResetMessage(null);
    setResetError(null);

    if (!email) {
      setResetError(
        "Veuillez saisir votre email avant de demander une réinitialisation."
      );
      return;
    }

    setResetLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo:
        typeof window !== "undefined"
          ? `${window.location.origin}/login`
          : undefined,
    });
    setResetLoading(false);

    if (error) {
      setResetError(translateAuthError(error.message));
      return;
    }

    setResetMessage("Email de réinitialisation envoyé.");
  }

  return (
    <main className="mx-auto flex max-w-sm flex-col gap-6 px-6 py-24 animate-fade-in-up">
      <h1 className="text-2xl font-semibold">
        {isSignup ? "Créer un compte" : "Se connecter"}
      </h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label htmlFor="email" className="sr-only">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
        />
        <label htmlFor="password" className="sr-only">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={isSignup ? "new-password" : "current-password"}
          placeholder="Mot de passe"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-2 transition-colors duration-150 focus:border-emerald-500 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-500"
        />
        {error && (
          <div className="flex flex-col gap-2">
            <p className="text-sm text-red-600">{error}</p>
            {showResend && (
              <button
                type="button"
                onClick={handleResendConfirmation}
                disabled={resendLoading}
                className="self-start text-sm font-medium text-emerald-700 underline hover:text-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {resendLoading
                  ? "Envoi en cours..."
                  : "Renvoyer l'email de confirmation"}
              </button>
            )}
          </div>
        )}
        {resendMessage && (
          <p className="text-sm text-emerald-700">{resendMessage}</p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-emerald-700 px-4 py-2 font-medium text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-emerald-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          {loading ? "..." : isSignup ? "Créer mon compte" : "Se connecter"}
        </button>
      </form>
      {!isSignup && (
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={handleForgotPassword}
            disabled={resetLoading}
            className="self-start text-sm text-slate-500 underline hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {resetLoading ? "Envoi en cours..." : "Mot de passe oublié ?"}
          </button>
          {resetMessage && (
            <p className="text-sm text-emerald-700">{resetMessage}</p>
          )}
          {resetError && <p className="text-sm text-red-600">{resetError}</p>}
        </div>
      )}
      <p className="text-sm text-slate-600">
        {isSignup ? (
          <>
            Vous avez déjà un compte ?{" "}
            <Link
              href="/login"
              className="font-medium text-emerald-700 underline hover:text-emerald-800"
            >
              Se connecter
            </Link>
          </>
        ) : (
          <>
            Pas encore de compte ?{" "}
            <Link
              href="/login?mode=signup"
              className="font-medium text-emerald-700 underline hover:text-emerald-800"
            >
              Essayer gratuitement
            </Link>
          </>
        )}
      </p>
      {isSignup && (
        <p className="text-xs text-slate-500">
          En créant un compte, vous acceptez nos{" "}
          <Link href="/cgu" className="underline hover:text-slate-700">
            CGU
          </Link>{" "}
          et notre{" "}
          <Link
            href="/confidentialite"
            className="underline hover:text-slate-700"
          >
            politique de confidentialité
          </Link>
          .
        </p>
      )}
    </main>
  );
}
