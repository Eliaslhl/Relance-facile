import type { Metadata } from "next";
import { legalConfig } from "@/config/legal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.name}`,
  description: `Contactez l'équipe de ${siteConfig.name}.`,
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-2 text-2xl font-semibold">Contact</h1>
      <p className="text-sm text-slate-600 mb-4">
        Une question, un problème technique, ou besoin d&apos;aide avec votre
        compte {siteConfig.name} ? Écrivez-nous, nous vous répondrons dans les
        meilleurs délais.
      </p>
      <p className="text-sm text-slate-600 mb-4">
        <a
          href={`mailto:${legalConfig.contactEmail}`}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-emerald-700 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          {legalConfig.contactEmail}
        </a>
      </p>
    </main>
  );
}
