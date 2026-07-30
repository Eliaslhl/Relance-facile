import { Resend } from "resend";

/**
 * Envoi d'email transactionnel via l'API Resend.
 * Free tier : 3000 emails/mois, largement suffisant au lancement.
 * Doc : https://resend.com/docs/api-reference/emails/send-email
 */
export async function envoyerEmail({
  destinataireEmail,
  // destinataireNom n'est pas utilisé par le SDK Resend (le nom du destinataire
  // n'est pas requis dans `to`), mais reste dans la signature pour ne pas
  // casser les appelants (ex. src/app/api/cron/relances/route.ts).
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  destinataireNom,
  sujet,
  contenuHtml,
}: {
  destinataireEmail: string;
  destinataireNom: string;
  sujet: string;
  contenuHtml: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY manquante dans les variables d'environnement");
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: `${process.env.RESEND_SENDER_NAME ?? "RelanceFacile"} <${process.env.RESEND_SENDER_EMAIL}>`,
    to: [destinataireEmail],
    subject: sujet,
    html: contenuHtml,
  });

  if (error) {
    throw new Error(`Échec envoi Resend: ${error.message}`);
  }
}
