"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useAuth } from "@/lib/auth-context";
import { ROLE_LABELS } from "@/lib/roles";
import { NAV } from "@/lib/routes";

export function AppShell({ children }: { children: ReactNode }) {
  const { user, role, logout } = useAuth();
  const pathname = usePathname();
  const displayName =
    user?.displayName?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "Compte";
  const roleLabel = role ? ROLE_LABELS[role] : "Aucun rôle";

  const linkClass = (active: boolean) =>
    `flex min-h-12 items-center rounded-control px-3 text-sm font-semibold ${
      active ? "bg-surface-active" : "hover:bg-surface"
    }`;

  return (
    <div className="flex flex-1 flex-col md:flex-row">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:bg-surface focus:p-4">
        Aller au contenu
      </a>
      <aside className="flex shrink-0 flex-col gap-2 bg-surface-nav p-6 md:w-56">
        <p className="font-display text-3xl font-bold leading-10 text-primary">Toasterie</p>
        <p className="text-xs leading-6">Atelier-boutique · Paris</p>

        <nav aria-label="Menu principal" className="mt-2 flex flex-col gap-1">
          {NAV.filter((item) => !item.adminOnly || role === "admin").map((item) => {
            const open =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <div key={item.href} className="flex flex-col">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={linkClass(open)}
                >
                  {item.label}
                </Link>
                {open &&
                  item.children?.map(([href, label]) => (
                    <Link
                      key={href}
                      href={href}
                      aria-current={pathname === href ? "page" : undefined}
                      className={`${linkClass(pathname === href)} pl-6`}
                    >
                      {label}
                    </Link>
                  ))}
              </div>
            );
          })}
        </nav>

        <div className="mt-auto text-xs leading-6 text-muted">
          <p>Accès selon le rôle</p>
          <p>Employé · Gérant · Admin</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center gap-4 border-b border-border bg-surface p-4">
          <input
            type="search"
            aria-label="Rechercher dans Toasterie"
            placeholder="Rechercher dans Toasterie"
            className="control w-full max-w-[352px]"
          />
          <Link href="/notifications" className="mr-auto text-sm font-medium underline">
            Notifications
          </Link>
          <div className="min-w-0 text-xs leading-6">
            <p className="truncate text-sm font-semibold">
              {displayName} · {roleLabel}
            </p>
            <p>
              <Link href="/compte" className="underline">
                Compte & Réglages
              </Link>
              {" · "}
              <Link href="/rgpd" className="underline">
                RGPD
              </Link>
            </p>
          </div>
          <button
            type="button"
            onClick={() => logout()}
            className="btn-secondary shrink-0"
          >
            Déconnexion
          </button>
        </header>
        <main id="contenu" className="flex flex-1 flex-col p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
