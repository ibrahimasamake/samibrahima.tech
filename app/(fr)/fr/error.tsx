"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-page grid min-h-[60vh] place-items-center py-24 text-center">
      <div className="max-w-lg">
        <p className="eyebrow">Erreur</p>
        <h1 className="mt-4 text-4xl font-semibold text-fg">Quelque chose s’est mal passé.</h1>
        <p className="mt-4 text-lg text-muted">Réessayez. Si ça continue, l’adresse e-mail en bas de page fonctionne toujours.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button onClick={reset}>Réessayer</Button>
          <ButtonLink href="/fr/" variant="secondary">
            Accueil
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
