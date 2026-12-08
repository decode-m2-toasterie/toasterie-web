"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useAuth } from "@/lib/auth-context";
import { ROLE_LABELS } from "@/lib/roles";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard" },
  { href: null, label: "Commandes" },
  { href: null, label: "Stock" },
  { href: null, label: "Produits" },
  { href: null, label: "Capteurs" },
  { href: null, label: "Fournisseurs" },
  { href: null, label: "Notifications" },
  { href: null, label: "Dépenses" },
  { href: null, label: "Prévisions" },
  { href: "/admin", label: "Admin", adminOnly: true },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { user, role, logout } = useAuth();
  const pathname = usePathname();
  const displayName =
    user?.displayName?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "Compte";
  const roleLabel = role ? ROLE_LABELS[role] : "Employé";

  return (
    <div className="flex min-h-full bg-[#f5f5f5]">
      <aside className="flex w-56 shrink-0 flex-col gap-2 bg-[#ebebeb] p-6">
        <p className="text-2xl font-bold leading-10 text-[#292929]">Toasterie</p>
        <p className="text-xs leading-6 text-[#292929]">Atelier-boutique · Paris</p>

        <nav className="mt-2 flex flex-col gap-0">
          {NAV_ITEMS.map((item) => {
            if ("adminOnly" in item && item.adminOnly && role !== "admin") {
              return null;
            }

            const active =
              item.href === "/"
                ? pathname === "/"
                : Boolean(item.href && pathname.startsWith(item.href));

            if (!item.href) {
              return (
                <span
                  key={item.label}
                  className="flex h-12 items-center px-2 text-sm font-medium text-[#9a9a9a]"
                >
                  {item.label}
                </span>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex h-12 items-center px-2 text-sm font-medium text-[#292929] ${
                  active ? "bg-[#ccc]" : "hover:bg-[#e0e0e0]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto text-xs leading-6 text-[#616161]">
          <p>Accès selon le rôle</p>
          <p>Employé · Gérant · Admin</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-24 items-center justify-between gap-4 border border-[#c2c2c2] bg-white p-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#292929]">
              {displayName} · {roleLabel}
            </p>
            <p className="text-xs text-[#616161]">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={() => logout()}
            className="h-12 shrink-0 border border-[#c2c2c2] bg-white px-4 text-sm font-medium text-[#292929] hover:bg-[#fafafa]"
          >
            Déconnexion
          </button>
        </header>
        <div className="flex-1 overflow-auto p-8">{children}</div>
      </div>
    </div>
  );
}
