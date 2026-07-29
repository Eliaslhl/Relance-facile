import type { TypeRelance } from "@/types/database";

/**
 * Modèles de texte pour chaque étape de la séquence de relance.
 * Ton volontairement progressif : courtois -> ferme -> mise en demeure.
 * Ces modèles sont un point de départ ; à faire relire par un professionnel
 * avant un usage à grande échelle, en particulier la mise en demeure.
 */
export function genererContenuRelance(params: {
  type: TypeRelance;
  clientNom: string;
  montant: number;
  numeroFacture: string;
  dateEcheance: string;
  nomEntreprise: string;
}) {
  const { type, clientNom, montant, numeroFacture, dateEcheance, nomEntreprise } =
    params;
  const montantStr = montant.toFixed(2);
  const dateStr = new Date(dateEcheance).toLocaleDateString("fr-FR");

  if (type === "rappel") {
    return {
      sujet: `Petit rappel — facture ${numeroFacture}`,
      html: `<p>Bonjour ${clientNom},</p>
        <p>Je me permets de vous rappeler que la facture ${numeroFacture} d'un montant de ${montantStr} €,
        échue le ${dateStr}, n'a pas encore été réglée à ce jour.</p>
        <p>Il s'agit probablement d'un simple oubli — n'hésitez pas à me contacter si vous avez besoin
        d'un duplicata ou d'un délai.</p>
        <p>Cordialement,<br/>${nomEntreprise}</p>`,
    };
  }

  if (type === "ferme") {
    return {
      sujet: `Relance — facture ${numeroFacture} toujours impayée`,
      html: `<p>Bonjour ${clientNom},</p>
        <p>Sauf erreur de notre part, la facture ${numeroFacture} de ${montantStr} €, échue le ${dateStr},
        demeure impayée malgré un premier rappel.</p>
        <p>Merci de bien vouloir procéder au règlement sous 8 jours, ou de me contacter rapidement
        en cas de difficulté.</p>
        <p>Cordialement,<br/>${nomEntreprise}</p>`,
    };
  }

  return {
    sujet: `Mise en demeure — facture ${numeroFacture}`,
    html: `<p>Bonjour ${clientNom},</p>
      <p>Malgré nos précédentes relances, la facture ${numeroFacture} de ${montantStr} €,
      échue le ${dateStr}, reste impayée à ce jour.</p>
      <p>Nous vous mettons en demeure de procéder au règlement intégral sous 15 jours à compter
      de la réception de ce message, faute de quoi nous nous réservons le droit d'engager
      les démarches de recouvrement nécessaires.</p>
      <p>Cordialement,<br/>${nomEntreprise}</p>`,
  };
}
