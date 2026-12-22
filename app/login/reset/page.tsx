import Link from "next/link";
import { Button, Field } from "@/components/ui";

export const metadata = { title: "Nouveau mot de passe" };

/** Maquette seule : le lien Firebase utilise pour l’instant sa page par défaut. */
export default function ResetPasswordPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="flex w-full max-w-[480px] flex-col items-start gap-6 border border-border bg-surface p-8">
        <p className="text-[32px] font-bold leading-10">Toasterie</p>
        <h1 className="text-2xl font-semibold">Nouveau mot de passe</h1>
        <p className="text-sm text-muted">Choisissez un mot de passe d’au moins 12 caractères.</p>
        <div className="flex w-full flex-col gap-6 [&>div]:basis-auto">
          <Field label="Nouveau mot de passe" type="password" />
          <Field label="Confirmer le mot de passe" type="password" />
        </div>
        <Button>Enregistrer</Button>
        <Link href="/login" className="text-sm font-medium underline">
          Retour à la connexion
        </Link>
        <p className="text-xs text-muted">
          Le lien est à usage unique. Vos autres sessions seront déconnectées.
        </p>
      </div>
    </main>
  );
}
