import type { Metadata } from "next";
import { legalConfig } from "@/config/legal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Conditions Générales d'Utilisation — ${siteConfig.name}`,
  description: `Conditions Générales d'Utilisation du service ${siteConfig.name}.`,
};

export default function CGUPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-2 text-2xl font-semibold">
        Conditions Générales d&apos;Utilisation
      </h1>
      <p className="text-sm text-slate-600 mb-4">
        Dernière mise à jour : {legalConfig.lastUpdated}
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Objet</h2>
      <p className="text-sm text-slate-600 mb-4">
        Les présentes Conditions Générales d&apos;Utilisation (CGU) régissent
        l&apos;accès et l&apos;utilisation du service {siteConfig.name},
        permettant à ses utilisateurs de relancer automatiquement leurs
        propres clients en cas de factures impayées ou en retard de paiement.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Création de compte</h2>
      <p className="text-sm text-slate-600 mb-4">
        L&apos;utilisation du service nécessite la création d&apos;un compte
        au moyen d&apos;une adresse email et d&apos;un mot de passe. Vous vous
        engagez à fournir des informations exactes et à maintenir la
        confidentialité de vos identifiants de connexion.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Responsabilité de l&apos;utilisateur
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Vous êtes seul responsable de l&apos;exactitude des données que vous
        saisissez concernant vos propres clients (nom, email, montants et
        échéances de factures) ainsi que du respect de vos obligations légales
        et réglementaires, notamment en matière de protection des données
        personnelles (RGPD), à l&apos;égard de vos propres clients lorsque
        vous utilisez {siteConfig.name} pour leur envoyer des relances. Vous
        garantissez disposer d&apos;une base légale valable pour traiter ces
        données et pour leur adresser des communications de relance.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Sécurité du compte
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Vous devez nous informer sans délai de toute utilisation non autorisée
        de votre compte ou de toute atteinte à la sécurité de celui-ci dont
        vous auriez connaissance.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Usages interdits</h2>
      <p className="text-sm text-slate-600 mb-4">
        Il est interdit d&apos;utiliser {siteConfig.name} pour envoyer des
        communications non sollicitées (spam), pour traiter des données de
        tiers sans base légale valable, ou pour toute finalité illicite,
        frauduleuse ou contraire à l&apos;ordre public.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Disponibilité du service
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        {siteConfig.name} propose un essai gratuit de 14 jours, sans
        engagement. Nous nous efforçons d&apos;assurer la disponibilité
        continue du service mais ne garantissons pas une disponibilité de
        100&nbsp;%. Des interruptions peuvent survenir pour des opérations de
        maintenance ou pour des raisons indépendantes de notre volonté.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Propriété intellectuelle
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Le service, sa marque, son interface et son code source demeurent la
        propriété exclusive de {legalConfig.publisherName}. Aucune licence ou
        droit ne vous est concédé en dehors du droit d&apos;utiliser le
        service conformément aux présentes CGU.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Suspension et suppression de compte
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Nous nous réservons le droit de suspendre ou de supprimer tout compte
        en cas de non-respect des présentes CGU, notamment en cas d&apos;usage
        abusif ou illicite du service. Vous pouvez à tout moment demander la
        suppression de votre compte depuis la page « Mon compte ».
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Limitation de responsabilité
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        {siteConfig.name} met en œuvre des moyens raisonnables pour assurer le
        bon fonctionnement du service, mais ne saurait être tenu responsable
        des conséquences résultant d&apos;une mauvaise utilisation du service,
        d&apos;une saisie erronée de données, ou du non-respect par
        l&apos;utilisateur de ses propres obligations légales vis-à-vis de ses
        clients.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Évolution du service
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Nous pouvons faire évoluer les fonctionnalités du service et les
        présentes CGU. Les utilisateurs seront informés de toute modification
        substantielle.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Contact</h2>
      <p className="text-sm text-slate-600 mb-4">
        Pour toute question relative aux présentes CGU, contactez-nous à{" "}
        <a
          href={`mailto:${legalConfig.contactEmail}`}
          className="underline hover:text-slate-900"
        >
          {legalConfig.contactEmail}
        </a>
        .
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Droit applicable</h2>
      <p className="text-sm text-slate-600 mb-4">
        Les présentes CGU sont soumises au droit français. En cas de litige,
        et à défaut de résolution amiable, {legalConfig.jurisdiction} seront
        seuls compétents.
      </p>
    </main>
  );
}
