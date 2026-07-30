import type { Metadata } from "next";
import Link from "next/link";
import { legalConfig } from "@/config/legal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Conditions Générales de Vente — ${siteConfig.name}`,
  description: `Conditions Générales de Vente de l'abonnement ${siteConfig.name}.`,
};

export default function CGVPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-2 text-2xl font-semibold">
        Conditions Générales de Vente
      </h1>
      <p className="text-sm text-slate-600 mb-4">
        Dernière mise à jour : {legalConfig.lastUpdated}
      </p>
      <p className="text-sm text-slate-600 mb-4">
        Les présentes Conditions Générales de Vente (CGV) s&apos;appliquent à
        l&apos;abonnement payant au service {siteConfig.name}, souscrit par
        des professionnels agissant pour les besoins de leur activité.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Description du service</h2>
      <p className="text-sm text-slate-600 mb-4">
        {siteConfig.name} propose un abonnement « Starter » donnant accès aux
        fonctionnalités de relance automatique des factures impayées.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Prix</h2>
      <p className="text-sm text-slate-600 mb-4">
        L&apos;abonnement Starter est facturé 15&nbsp;€ par mois, sous réserve
        de la TVA applicable telle qu&apos;affichée au moment du paiement via
        Stripe.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Moyens de paiement
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Le paiement s&apos;effectue exclusivement par carte bancaire, via
        notre prestataire de paiement Stripe.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Facturation</h2>
      <p className="text-sm text-slate-600 mb-4">
        L&apos;abonnement est facturé mensuellement et se renouvelle
        automatiquement à chaque échéance, sauf résiliation avant la fin de
        la période en cours.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Essai gratuit</h2>
      <p className="text-sm text-slate-600 mb-4">
        Un essai gratuit de 14 jours est proposé à la création du compte,
        sans obligation d&apos;engagement. Aucun paiement n&apos;est prélevé
        pendant cette période.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Résiliation</h2>
      <p className="text-sm text-slate-600 mb-4">
        Vous pouvez résilier votre abonnement à tout moment depuis le Portail
        client Stripe, accessible depuis la page{" "}
        <Link href="/compte" className="underline hover:text-slate-900">
          Mon compte
        </Link>
        . La résiliation prend effet à la fin de la période de facturation en
        cours ; aucun remboursement au prorata n&apos;est effectué pour la
        période déjà entamée, sauf disposition contraire ci-dessous.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Droit de rétractation
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Conformément à l&apos;article L221-28 du Code de la consommation,
        le droit de rétractation ne s&apos;applique pas aux contrats de
        fourniture d&apos;un contenu numérique ou d&apos;un service non
        fourni sur un support matériel dont l&apos;exécution a commencé après
        accord préalable exprès du consommateur et renoncement exprès à son
        droit de rétractation. Dans la mesure où {siteConfig.name} propose un
        essai gratuit de 14 jours avant tout paiement, l&apos;utilisateur
        dispose en pratique de cette période pour évaluer le service sans
        engagement financier. Si l&apos;utilisateur demande expressément le
        commencement de l&apos;exécution du service payant avant la fin d&apos;un
        délai de rétractation de 14 jours à compter de la souscription
        payante, il pourra être considéré, sous réserve d&apos;un
        consentement exprès recueilli à cet effet, avoir renoncé à son droit
        de rétractation dès lors que le service aura été pleinement exécuté.
      </p>
      <p className="text-sm text-slate-600 mb-4">
        <strong>
          Avertissement : cette clause de renonciation au droit de
          rétractation doit impérativement être validée par un juriste avant
          toute mise en application commerciale, et le mécanisme de recueil
          du consentement exprès de l&apos;utilisateur (case à cocher dédiée
          au moment du paiement, par exemple) doit être mis en place en
          conséquence.
        </strong>
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Remboursement</h2>
      <p className="text-sm text-slate-600 mb-4">
        [À COMPLÉTER — politique de remboursement à définir par le
        propriétaire du service : par exemple, remboursement possible sous X
        jours en cas d&apos;insatisfaction, ou absence de remboursement après
        le début de l&apos;exécution du service payant. Cette politique doit
        être définie avant toute vente et validée par un juriste.]
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">
        Médiation de la consommation
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Conformément aux articles L616-1 et R616-1 du Code de la
        consommation, en cas de litige non résolu directement avec nous, vous
        pouvez recourir gratuitement au service de médiation suivant :{" "}
        {legalConfig.mediatorName} — {legalConfig.mediatorContact}.
      </p>

      <h2 className="mt-8 mb-2 text-lg font-semibold">Droit applicable</h2>
      <p className="text-sm text-slate-600 mb-4">
        Les présentes CGV sont soumises au droit français. En cas de litige,
        et à défaut de résolution amiable ou de recours à la médiation,{" "}
        {legalConfig.jurisdiction} seront seuls compétents.
      </p>
    </main>
  );
}
