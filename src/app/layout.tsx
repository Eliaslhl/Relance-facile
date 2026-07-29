import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RelanceFacile — Ne perdez plus vos impayés de vue",
  description:
    "RelanceFacile relance automatiquement vos clients en retard de paiement, à votre place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
