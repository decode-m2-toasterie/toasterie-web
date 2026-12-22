"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { FirebaseError } from "firebase/app";
import { useAuth } from "@/lib/auth-context";
import { GoogleIcon } from "@/components/google-icon";

function authErrorMessage(error: unknown) {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/invalid-credential":
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-email":
        return "Email ou mot de passe incorrect.";
      case "auth/too-many-requests":
        return "Trop de tentatives. Réessayez plus tard.";
      case "auth/popup-closed-by-user":
        return "Connexion Google annulée.";
      default:
        return "Impossible de se connecter. Réessayez.";
    }
  }
  return "Impossible de se connecter. Réessayez.";
}

export function LoginForm() {
  const { signInWithEmail, signInWithGoogle } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<"email" | "google" | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending("email");
    try {
      await signInWithEmail(email.trim(), password);
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setPending(null);
    }
  }

  async function handleGoogle() {
    setError(null);
    setPending("google");
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setPending(null);
    }
  }

  return (
    <div className="flex w-full max-w-[480px] flex-col gap-6 border border-border bg-surface p-8">
      <p className="text-[32px] font-bold leading-10 text-foreground">Toasterie</p>
      <h1 className="text-2xl font-semibold leading-10 text-foreground">
        Connexion
      </h1>
      <p className="text-sm leading-6 text-muted">
        Retrouvez le stock et les livraisons de votre atelier.
      </p>

      <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium leading-6 text-foreground">
            Adresse email
          </span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="martin@toasterie.fr"
            className="h-12 w-full border border-field-border bg-surface px-2 text-sm text-foreground placeholder:text-muted focus:border-primary"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium leading-6 text-foreground">
            Mot de passe
          </span>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••••••"
            className="h-12 w-full border border-field-border bg-surface px-2 text-sm text-foreground placeholder:text-muted focus:border-primary"
          />
        </label>

        {error ? (
          <p className="text-sm leading-6 text-danger" role="alert">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={pending !== null}
          className="h-12 bg-primary px-4 text-sm font-semibold text-white transition-opacity disabled:opacity-60"
        >
          {pending === "email" ? "Connexion…" : "Se connecter"}
        </button>
      </form>

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted">ou</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <button
        type="button"
        onClick={handleGoogle}
        disabled={pending !== null}
        className="flex h-12 items-center justify-center gap-3 border border-border bg-surface px-4 text-sm font-semibold text-foreground transition-colors hover:bg-background disabled:opacity-60"
      >
        <GoogleIcon />
        {pending === "google" ? "Connexion…" : "Continuer avec Google"}
      </button>

      <Link
        href="/login/forgot"
        className="text-sm font-medium leading-6 text-foreground hover:underline"
      >
        Mot de passe oublié ?
      </Link>

      <div className="text-xs leading-6 text-muted">
        <p>Employé · Gérant · Admin</p>
        <p>Vos accès dépendent de votre rôle.</p>
      </div>

      <p className="text-xs leading-6 text-muted">
        Accès sécurisé · Authentification Firebase
      </p>
    </div>
  );
}
