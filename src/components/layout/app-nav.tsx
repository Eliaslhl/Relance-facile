"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { siteConfig } from "@/config/site";
import {
  ClockIcon,
  UsersIcon,
  DocumentTextIcon,
  AdjustmentsIcon,
  UserCircleIcon,
} from "@/components/icons";

const navLinks = [
  { href: "/dashboard", label: "Tableau de bord", icon: ClockIcon },
  { href: "/clients", label: "Clients", icon: UsersIcon },
  { href: "/factures", label: "Factures", icon: DocumentTextIcon },
  { href: "/parametres/sequences", label: "Séquences", icon: AdjustmentsIcon },
  { href: "/compte", label: "Mon compte", icon: UserCircleIcon },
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
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-1.5 pb-1 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-emerald-700 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-emerald-600"
                    : "text-slate-600 hover:text-emerald-600"
                }`}
              >
                <Icon className="h-4 w-4" />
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
