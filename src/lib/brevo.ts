/**
 * Envoi d'email transactionnel via l'API Brevo (ex-Sendinblue).
 * Free tier : 300 emails/jour, largement suffisant au lancement.
 * Doc : https://developers.brevo.com/reference/sendtransacemail
 */
export async function envoyerEmail({
  destinataireEmail,
  destinataireNom,
  sujet,
  contenuHtml,
}: {
  destinataireEmail: string;
  destinataireNom: string;
  sujet: string;
  contenuHtml: string;
}) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    throw new Error("BREVO_API_KEY manquante dans les variables d'environnement");
  }

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: {
        email: process.env.BREVO_SENDER_EMAIL,
        name: process.env.BREVO_SENDER_NAME ?? "RelanceFacile",
      },
      to: [{ email: destinataireEmail, name: destinataireNom }],
      subject: sujet,
      htmlContent: contenuHtml,
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Échec envoi Brevo (${response.status}): ${body}`);
  }

  return response.json();
}
