export const siteConfig = {
  name: "Relancly",
  description:
    "Relancly relance automatiquement vos clients en retard de paiement, à votre place.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: "/og-image.png",
  locale: "fr_FR",
} as const;
