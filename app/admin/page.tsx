"use client";

import { AppShell } from "@/components/app-shell";
import { RequireAuth } from "@/components/require-auth";
import { UsersTable } from "@/components/users-table";

export default function AdminPage() {
  return (
    <RequireAuth role="admin">
      <AppShell>
        <UsersTable />
      </AppShell>
    </RequireAuth>
  );
}
