"use client";

import { AppShell } from "@/components/app-shell";
import { RequireAuth } from "@/components/require-auth";
import { useAuth } from "@/lib/auth-context";
import { ROLE_LABELS } from "@/lib/roles";

export default function Home() {
  const { user, role } = useAuth();

  return (
    <RequireAuth>
      <AppShell>
        <h1 className="text-2xl font-semibold text-[#292929]">Dashboard</h1>
        <p className="mt-2 text-sm leading-6 text-[#616161]">
          Connecté en tant que {user?.email ?? user?.uid}.
        </p>
        <p className="text-sm leading-6 text-[#616161]">
          Rôle :{" "}
          <span className="font-medium text-[#292929]">
            {role ? ROLE_LABELS[role] : "Employé"}
          </span>
        </p>
      </AppShell>
    </RequireAuth>
  );
}
