"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace("/");
    }
  }, [loading, user, router]);

  if (loading || user) {
    return (
      <div className="flex flex-1 items-center justify-center bg-[#f5f5f5] text-sm text-[#616161]">
        Chargement…
      </div>
    );
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-[#f5f5f5] px-4 py-12">
      <LoginForm />
    </div>
  );
}
