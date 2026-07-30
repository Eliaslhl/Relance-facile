import type { Metadata } from "next";
import Link from "next/link";
import { legalConfig } from "@/config/legal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Politique de confidentialité — ${siteConfig.name}`,
  description: `Politique de confidentialité et protection des données personnelles de ${siteConfig.name}.`,
};

export default function ConfidentialitePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-2 text-2xl font-semibold">
        Politique de confidentialité
      </h1>
      <p className="text-sm text-slate-600 mb-4">
        Dernière mise à jour : {legalConfig.lastUpdated}
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Responsable du traitement
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Le responsable du traitement des données personnelles collectées via
        le site et l&apos;application {siteConfig.name} est{" "}
        {legalConfig.publisherName}
        {legalConfig.companyName ? ` (${legalConfig.companyName})` : ""},
        joignable à l&apos;adresse {legalConfig.address}. Pour toute question
        relative à la protection de vos données, vous pouvez nous contacter à
        l&apos;adresse : {legalConfig.dpoContact}.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Données collectées</h2>
      <p className="text-sm text-slate-600 mb-4">
        Dans le cadre de l&apos;utilisation de {siteConfig.name}, nous
        collectons deux catégories de données :
      </p>
      <ul className="mb-4 list-inside list-disc text-sm text-slate-600">
        <li>
          <strong>Données de votre compte utilisateur</strong> : votre adresse
          email et votre mot de passe (gérés par Supabase Auth), le nom de
          votre entreprise (optionnel), votre identifiant client Stripe et
          votre plan d&apos;abonnement.
        </li>
        <li>
          <strong>Données que vous saisissez concernant vos propres clients</strong>{" "}
          : nom, email et entreprise de vos clients, ainsi que les montants et
          échéances des factures que vous nous confiez pour organiser vos
          relances.
        </li>
      </ul>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Finalités du traitement
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Ces données sont utilisées pour : (i) fournir le service de relance
        automatique des factures impayées auquel vous avez souscrit, et (ii)
        gérer la facturation de votre abonnement {siteConfig.name}.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Bases légales</h2>
      <p className="text-sm text-slate-600 mb-4">
        Le traitement de vos données de compte repose sur l&apos;exécution du
        contrat qui nous lie (fourniture du service et de l&apos;abonnement).
        L&apos;envoi des emails de relance à vos propres clients repose sur
        l&apos;intérêt légitime de {siteConfig.name} à exécuter la prestation
        que vous nous demandez d&apos;effectuer en votre nom.{" "}
        <strong>
          Vous restez seul responsable, en tant qu&apos;utilisateur du
          service, de la licéité de l&apos;envoi de ces relances à vos propres
          clients
        </strong>{" "}
        (base légale de la relation commerciale avec vos clients, exactitude
        des données saisies, respect de leurs droits).
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Sous-traitants</h2>
      <p className="text-sm text-slate-600 mb-4">
        Nous faisons appel aux sous-traitants suivants pour fournir le
        service :
      </p>
      <ul className="mb-4 list-inside list-disc text-sm text-slate-600">
        <li>Supabase — hébergement de la base de données et authentification</li>
        <li>Resend — envoi des emails de relance et transactionnels</li>
        <li>Stripe — traitement des paiements et de l&apos;abonnement</li>
        <li>Netlify — hébergement du site et de l&apos;application</li>
      </ul>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Durée de conservation
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Vos données sont conservées tant que votre compte reste actif. Les
        données liées à la facturation de votre abonnement sont conservées
        pendant la durée requise par les obligations légales comptables et
        fiscales. À la suppression de votre compte, vos données et celles de
        vos clients saisies dans l&apos;application sont supprimées, sous
        réserve des données que nous devons conserver pour répondre à nos
        obligations légales.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Transferts hors Union européenne
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Resend, Stripe et Netlify sont des sociétés basées aux États-Unis et
        peuvent être amenées à traiter des données en dehors de l&apos;Union
        européenne. Ces transferts s&apos;appuient sur les clauses
        contractuelles types de la Commission européenne ou tout autre
        mécanisme de transfert reconnu comme offrant des garanties
        appropriées.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Vos droits
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Conformément au Règlement Général sur la Protection des Données
        (RGPD) et à la loi Informatique et Libertés, vous disposez d&apos;un
        droit d&apos;accès, de rectification, d&apos;effacement, d&apos;opposition,
        de portabilité et d&apos;un droit de retirer votre consentement à tout
        moment lorsque celui-ci est requis. Vous pouvez supprimer votre compte
        et vos données directement depuis la page{" "}
        <Link href="/compte" className="underline hover:text-slate-900">
          Mon compte
        </Link>
        , ou nous contacter à {legalConfig.dpoContact} pour exercer ces
        droits. Vous disposez également du droit d&apos;introduire une
        réclamation auprès de la Commission Nationale de l&apos;Informatique
        et des Libertés (CNIL, www.cnil.fr).
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Sécurité</h2>
      <p className="text-sm text-slate-600 mb-4">
        Vos données sont protégées par des règles de sécurité au niveau
        base de données (Row Level Security Supabase, qui garantit que
        chaque utilisateur n&apos;accède qu&apos;à ses propres données) et
        l&apos;ensemble des échanges avec le site sont chiffrés via HTTPS.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Contact</h2>
      <p className="text-sm text-slate-600 mb-4">
        Pour toute question relative à cette politique de confidentialité ou
        à l&apos;exercice de vos droits, contactez-nous à{" "}
        <a
          href={`mailto:${legalConfig.dpoContact}`}
          className="underline hover:text-slate-900"
        >
          {legalConfig.dpoContact}
        </a>
        .
      </p>
    </main>
  );
}
