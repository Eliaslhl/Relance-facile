/**
 * Configuration des informations légales de RelanceFacile.
 *
 * IMPORTANT : toutes les valeurs marquées "[À COMPLÉTER]" sont des
 * placeholders et DOIVENT être remplacées par les informations réelles
 * du propriétaire de l'entreprise avant toute exploitation commerciale
 * du service (avant d'accepter le moindre client payant).
 *
 * Les pages juridiques générées à partir de cette configuration
 * (mentions légales, CGU, CGV, politique de confidentialité, cookies)
 * doivent impérativement être relues et validées par un juriste avant
 * tout usage commercial significatif. Ce fichier ne constitue pas un
 * avis juridique.
 */
export const legalConfig = {
  publisherName: "[À COMPLÉTER — nom de l'entrepreneur ou dirigeant]",
  companyName: "[À COMPLÉTER — nom de l'entreprise, ex. auto-entrepreneur]",
  legalForm: "[À COMPLÉTER — ex. Entreprise Individuelle / EURL / SASU]",
  shareCapital: "[À COMPLÉTER — si société avec capital social, sinon retirer]",
  siren: "[À COMPLÉTER]",
  siret: "[À COMPLÉTER]",
  rcs: "[À COMPLÉTER — ville d'immatriculation RCS si applicable]",
  vatNumber: "[À COMPLÉTER — numéro de TVA intracommunautaire]",
  address: "[À COMPLÉTER — adresse du siège / adresse professionnelle]",
  contactEmail: "[À COMPLÉTER — email de contact public]",
  phone: "[À COMPLÉTER — optionnel]",
  publicationDirector:
    "[À COMPLÉTER — nom du directeur de publication, souvent le même que le nom de l'entrepreneur ou dirigeant ci-dessus]",
  hostingProvider: "Netlify, Inc.",
  hostingAddress:
    "512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis",
  dpoContact: "[À COMPLÉTER — email RGPD si différent du contact général]",
  mediatorName: "[À COMPLÉTER — nom du médiateur de la consommation]",
  mediatorContact: "[À COMPLÉTER — coordonnées du médiateur]",
  jurisdiction: "[À COMPLÉTER — ex. Tribunaux de X]",
  lastUpdated: "2026-07-31",
} as const;
