/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-Frame-Options", value: "DENY" },
          // HSTS : Netlify l'ajoute déjà automatiquement en HTTPS, mais on le
          // déclare aussi ici par précaution (redondant, sans risque).
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          // Content-Security-Policy :
          // - 'unsafe-inline' sur script-src est nécessaire pour l'instant car
          //   Next.js injecte des scripts inline pour l'hydratation (à resserrer
          //   plus tard avec des nonces si besoin).
          // - 'unsafe-eval' n'est ajouté qu'en développement : les outils de
          //   debug de React (reconstruction de stack traces) utilisent eval()
          //   en dev uniquement — React ne l'utilise jamais en production.
          // - js.stripe.com / checkout.stripe.com sont nécessaires pour Stripe
          //   Checkout/Elements.
          // - *.supabase.co est nécessaire pour les appels API Supabase depuis
          //   le navigateur.
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV !== "production" ? " 'unsafe-eval'" : ""} https://js.stripe.com`,
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https:",
              "font-src 'self'",
              "connect-src 'self' https://*.supabase.co https://api.stripe.com",
              "frame-src https://js.stripe.com https://checkout.stripe.com",
              "frame-ancestors 'none'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
