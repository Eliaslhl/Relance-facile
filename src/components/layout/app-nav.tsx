"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { siteConfig } from "@/config/site";

const navLinks = [
  { href: "/dashboard", label: "Tableau de bord" },
  { href: "/clients", label: "Clients" },
  { href: "/factures", label: "Factures" },
  { href: "/parametres/sequences", label: "Séquences" },
  { href: "/compte", label: "Mon compte" },
];

export default function AppNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4"
      >
        <Link
          href="/dashboard"
          className="text-lg font-semibold text-slate-900 transition-colors duration-150 hover:text-emerald-700"
        >
          {siteConfig.name}
        </Link>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {navLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-emerald-700"
                    : "text-slate-600 hover:text-emerald-600"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            onClick={handleSignOut}
            className="text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-emerald-600"
          >
            Déconnexion
          </button>
        </div>
      </nav>
    </header>
  );
}
