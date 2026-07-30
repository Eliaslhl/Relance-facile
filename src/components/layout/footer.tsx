import Link from "next/link";
import { siteConfig } from "@/config/site";

const legalLinks = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/cgu", label: "CGU" },
  { href: "/cgv", label: "CGV" },
  { href: "/cookies", label: "Cookies" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 py-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 px-6 text-xs text-slate-500">
        <nav aria-label="Liens légaux">
          <ul className="flex flex-wrap gap-4">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors duration-150 hover:text-emerald-700"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          &copy; {year} {siteConfig.name}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
