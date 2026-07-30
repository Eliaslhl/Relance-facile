import type { Metadata } from "next";
import { legalConfig } from "@/config/legal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Politique de cookies — ${siteConfig.name}`,
  description: `Informations sur l'utilisation des cookies par ${siteConfig.name}.`,
};

export default function CookiesPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-2 text-2xl font-semibold">Politique de cookies</h1>
      <p className="text-sm text-slate-600 mb-4">
        Dernière mise à jour : {legalConfig.lastUpdated}
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Le seul cookie utilisé sur {siteConfig.name}
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        {siteConfig.name} utilise un unique cookie : le cookie de session
        généré par Supabase Auth, notre prestataire d&apos;authentification.
        Ce cookie est strictement nécessaire au fonctionnement du service :
        il permet de vous maintenir connecté à votre compte et de sécuriser
        l&apos;accès à vos données. Conformément à la réglementation
        applicable (directive ePrivacy et recommandations de la CNIL), ce
        type de cookie, strictement nécessaire à la fourniture du service
        expressément demandé par l&apos;utilisateur, est exempté de recueil
        du consentement préalable.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Aucun autre cookie
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        {siteConfig.name} n&apos;utilise aujourd&apos;hui aucun cookie de
        mesure d&apos;audience (analytics), aucun cookie publicitaire et
        aucun cookie tiers. Aucun outil de suivi ou de profilage n&apos;est
        installé sur ce site.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Évolution future
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Si des cookies non essentiels (par exemple des cookies de mesure
        d&apos;audience) venaient à être ajoutés à l&apos;avenir, un bandeau
        de recueil de consentement conforme à la réglementation serait alors
        mis en place avant tout dépôt de ces cookies, et la présente page
        serait mise à jour en conséquence.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Gestion des cookies
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Vous pouvez à tout moment supprimer le cookie de session via les
        réglages de votre navigateur. La suppression de ce cookie vous
        déconnectera du service {siteConfig.name} et vous devrez vous
        reconnecter pour y accéder à nouveau.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Contact</h2>
      <p className="text-sm text-slate-600 mb-4">
        Pour toute question relative à cette politique de cookies,
        contactez-nous à{" "}
        <a
          href={`mailto:${legalConfig.contactEmail}`}
          className="underline hover:text-slate-900"
        >
          {legalConfig.contactEmail}
        </a>
        .
      </p>
    </main>
  );
}
