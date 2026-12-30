import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import type { SiteId } from "@/lib/api";
import { db } from "@/lib/firebase";

/**
 * Lecture en direct d'une collection, pour un site. Les écritures passent par l'API.
 * `live` est faux quand Firestore ne sert plus que son cache (connexion perdue).
 */
export function useLive<T>(name: "stock" | "lots", siteId: SiteId) {
  const key = `${name}:${siteId}`;
  const [state, setState] = useState<{
    key: string;
    items: T[];
    live: boolean;
    error: string | null;
  }>({ key: "", items: [], live: false, error: null });

  useEffect(
    () =>
      onSnapshot(
        query(collection(db, name), where("siteId", "==", siteId)),
        { includeMetadataChanges: true },
        (snapshot) =>
          setState({
            key,
            items: snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }) as T),
            live: !snapshot.metadata.fromCache,
            error: null,
          }),
        (failure) =>
          setState({
            key,
            items: [],
            live: false,
            error:
              failure.code === "permission-denied"
                ? "Accès refusé : votre compte ne permet pas de consulter le stock."
                : "Impossible de lire le stock. Rechargez la page.",
          }),
      ),
    [name, siteId, key],
  );

  // Changement de site : ne pas montrer les lignes de l'ancien.
  const current = state.key === key;
  return {
    items: current ? state.items : [],
    live: current && state.live,
    error: current ? state.error : null,
    // Hors ligne et cache vide : on ne sait rien, ne pas annoncer un stock vide.
    loading: !current || (!state.live && !state.error && state.items.length === 0),
  };
}
