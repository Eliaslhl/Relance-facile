import type { Metadata } from "next";
import { legalConfig } from "@/config/legal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Mentions légales — ${siteConfig.name}`,
  description: `Mentions légales du site ${siteConfig.name}.`,
};

export default function MentionsLegalesPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-2 text-2xl font-semibold">Mentions légales</h1>
      <p className="text-sm text-slate-600 mb-4">
        Dernière mise à jour : {legalConfig.lastUpdated}
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Éditeur du site</h2>
      <p className="text-sm text-slate-600 mb-4">
        Le site {siteConfig.name} est édité par {legalConfig.publisherName}
        {legalConfig.companyName ? ` (${legalConfig.companyName})` : ""},{" "}
        {legalConfig.legalForm}
        {legalConfig.shareCapital
          ? `, au capital social de ${legalConfig.shareCapital}`
          : ""}
        .
      </p>
      <ul className="mb-4 list-inside list-disc text-sm text-slate-600">
        <li>SIREN : {legalConfig.siren}</li>
        <li>SIRET : {legalConfig.siret}</li>
        <li>RCS : {legalConfig.rcs}</li>
        <li>Numéro de TVA intracommunautaire : {legalConfig.vatNumber}</li>
        <li>Adresse : {legalConfig.address}</li>
        <li>Email de contact : {legalConfig.contactEmail}</li>
        {legalConfig.phone && <li>Téléphone : {legalConfig.phone}</li>}
      </ul>
      <p className="text-sm text-slate-600 mb-4">
        Les champs affichés ci-dessus sous la forme « [À COMPLÉTER] »
        correspondent à des informations que le propriétaire du site doit
        renseigner avant toute exploitation commerciale du service. Ces
        informations sont obligatoires au titre de l&apos;article 6 de la loi
        n° 2004-575 du 21 juin 2004 pour la confiance dans l&apos;économie
        numérique.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Directeur de la publication
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        {legalConfig.publicationDirector}
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Hébergement</h2>
      <p className="text-sm text-slate-600 mb-4">
        Le site {siteConfig.name} est hébergé par {legalConfig.hostingProvider}
        , {legalConfig.hostingAddress}.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Propriété intellectuelle
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        L&apos;ensemble des contenus présents sur le site {siteConfig.name}{" "}
        (textes, logo, interface, code source, base de données, etc.) est,
        sauf mention contraire, la propriété exclusive de {legalConfig.publisherName}{" "}
        ou de ses concédants et est protégé par le droit d&apos;auteur et le
        droit des marques. Toute reproduction, représentation, modification
        ou exploitation, totale ou partielle, sans autorisation préalable est
        interdite. Le nom « {siteConfig.name} » ainsi que les logos associés
        ne peuvent être utilisés sans accord préalable.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Contact</h2>
      <p className="text-sm text-slate-600 mb-4">
        Pour toute question relative au site ou au service, vous pouvez nous
        contacter à l&apos;adresse suivante :{" "}
        <a
          href={`mailto:${legalConfig.contactEmail}`}
          className="underline hover:text-slate-900"
        >
          {legalConfig.contactEmail}
        </a>
        .
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Limitation de responsabilité
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        {siteConfig.name} met tout en œuvre pour assurer l&apos;exactitude et
        la mise à jour des informations diffusées sur ce site, sans pouvoir
        toutefois garantir l&apos;exhaustivité ou l&apos;absence d&apos;erreur.
        L&apos;éditeur ne saurait être tenu responsable des dommages directs
        ou indirects résultant de l&apos;accès ou de l&apos;utilisation du
        site, y compris l&apos;inaccessibilité, les pertes de données ou la
        présence de virus.
      </p>
    </main>
  );
}
