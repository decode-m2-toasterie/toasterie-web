"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth } from "@/lib/firebase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setSent(true);
    } catch (err) {
      if (err instanceof FirebaseError && err.code === "auth/invalid-email") {
        setError("Adresse email invalide.");
      } else {
        // Same message whether the account exists or not (Figma/system note).
        setSent(true);
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-background px-4 py-12">
      <div className="flex w-full max-w-[480px] flex-col gap-6 panel p-8">
        <p className="font-display text-[32px] font-bold leading-10 text-primary">
          Toasterie
        </p>
        <h1 className="text-2xl font-semibold leading-10 text-foreground">
          {sent ? "Lien envoyé" : "Mot de passe oublié"}
        </h1>
        <p className="text-sm leading-6 text-muted">
          {sent
            ? "Si un compte existe pour cette adresse, un lien de réinitialisation a été envoyé."
            : "Saisissez votre email pour recevoir un lien de réinitialisation."}
        </p>

        {sent ? (
          <Link
            href="/login"
            className="btn-primary w-fit"
          >
            Retour à la connexion
          </Link>
        ) : (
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
                className="control w-full"
              />
            </label>

            {error ? (
              <p className="text-sm leading-6 text-danger" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={pending}
              className="btn-primary w-fit"
            >
              {pending ? "Envoi…" : "Envoyer le lien"}
            </button>
          </form>
        )}

        <Link
          href="/login"
          className="text-sm font-medium leading-6 text-foreground hover:underline"
        >
          Retour à la connexion
        </Link>

        <p className="text-xs leading-6 text-muted">
          Accès sécurisé · Authentification Firebase
        </p>
      </div>
    </div>
  );
}
