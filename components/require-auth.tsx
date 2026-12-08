"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import type { Role } from "@/lib/roles";

export function RequireAuth({
  children,
  role,
}: {
  children: ReactNode;
  role?: Role;
}) {
  const { user, role: currentRole, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (role && currentRole !== role) {
      router.replace("/");
    }
  }, [loading, user, currentRole, role, router]);

  if (loading || !user || (role && currentRole !== role)) {
    return (
      <div className="flex flex-1 items-center justify-center bg-[#f5f5f5] text-sm text-[#616161]">
        Chargement…
      </div>
    );
  }

  return children;
}
