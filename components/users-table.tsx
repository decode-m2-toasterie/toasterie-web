"use client";

import { useEffect, useMemo, useState } from "react";
import { httpsCallable } from "firebase/functions";
import { functions } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import { ROLE_LABELS, ROLES, type Role, isRole } from "@/lib/roles";

type ListedUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: Role | null;
  disabled: boolean;
};

export function UsersTable() {
  const { setUserRole, user: currentUser } = useAuth();
  const [users, setUsers] = useState<ListedUser[]>([]);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "all">("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pendingUid, setPendingUid] = useState<string | null>(null);

  async function loadUsers() {
    setLoading(true);
    setError(null);
    try {
      const callable = httpsCallable(functions, "listUsers");
      const result = await callable({});
      const payload = result.data as { users: ListedUser[] };
      setUsers(payload.users);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Impossible de charger les comptes.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadUsers();
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return users.filter((entry) => {
      if (roleFilter !== "all" && entry.role !== roleFilter) return false;
      if (!needle) return true;
      const haystack = `${entry.displayName ?? ""} ${entry.email ?? ""}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [users, query, roleFilter]);

  async function onRoleChange(uid: string, role: Role) {
    setPendingUid(uid);
    setError(null);
    try {
      await setUserRole(uid, role);
      setUsers((prev) =>
        prev.map((entry) => (entry.uid === uid ? { ...entry, role } : entry)),
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Impossible de changer le rôle.",
      );
    } finally {
      setPendingUid(null);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            Admin · Atelier Paris
          </p>
          <p className="text-xs text-muted">Toasterie / Admin</p>
          <h1 className="mt-2 text-[32px] font-semibold leading-10 text-foreground">
            Comptes et rôles
          </h1>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <label className="flex w-full max-w-xs flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Rechercher</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Nom ou adresse email"
            className="h-12 border border-field-border bg-surface px-2 text-sm text-foreground focus:border-primary"
          />
        </label>
        <label className="flex w-full max-w-xs flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Rôle</span>
          <select
            value={roleFilter}
            onChange={(event) => {
              const value = event.target.value;
              setRoleFilter(value === "all" ? "all" : (value as Role));
            }}
            className="h-12 border border-field-border bg-surface px-2 text-sm text-foreground focus:border-primary"
          >
            <option value="all">Tous les rôles</option>
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {ROLE_LABELS[role]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error ? (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}

      <div className="overflow-x-auto border border-border bg-surface">
        <table className="min-w-full text-left text-[13px] text-foreground">
          <thead className="bg-surface-subtle">
            <tr className="h-14">
              <th className="px-4 font-semibold">Membre</th>
              <th className="px-4 font-semibold">Email</th>
              <th className="px-4 font-semibold">Rôle</th>
              <th className="px-4 font-semibold">Statut</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr className="h-14 border-t border-surface-subtle">
                <td className="px-4" colSpan={4}>
                  Chargement…
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr className="h-14 border-t border-surface-subtle">
                <td className="px-4" colSpan={4}>
                  Aucun compte.
                </td>
              </tr>
            ) : (
              filtered.map((entry) => (
                <tr key={entry.uid} className="h-14 border-t border-surface-subtle">
                  <td className="px-4">
                    {entry.displayName ||
                      entry.email?.split("@")[0] ||
                      entry.uid.slice(0, 8)}
                    {entry.uid === currentUser?.uid ? " (vous)" : ""}
                  </td>
                  <td className="px-4">{entry.email ?? "—"}</td>
                  <td className="px-4">
                    <select
                      value={entry.role ?? ""}
                      disabled={pendingUid === entry.uid}
                      onChange={(event) => {
                        const next = event.target.value;
                        if (isRole(next)) void onRoleChange(entry.uid, next);
                      }}
                      className="h-10 border border-field-border bg-surface px-2 text-[13px] focus:border-primary disabled:opacity-60"
                    >
                      {entry.role ? null : (
                        <option value="" disabled>
                          Aucun rôle
                        </option>
                      )}
                      {ROLES.map((role) => (
                        <option key={role} value={role}>
                          {ROLE_LABELS[role]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4">
                    <span className="inline-flex h-8 items-center bg-surface-subtle px-2 text-xs font-medium">
                      {entry.disabled ? "Suspendu" : "Actif"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-muted">
        {filtered.length} résultat{filtered.length > 1 ? "s" : ""}. Employé :
        stock et réception · Gérant : commandes et analyses · Admin : rôles,
        capteurs et référentiels.
      </p>
    </div>
  );
}
