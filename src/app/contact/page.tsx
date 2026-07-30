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
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          {legalConfig.contactEmail}
        </a>
      </p>
    </main>
  );
}
