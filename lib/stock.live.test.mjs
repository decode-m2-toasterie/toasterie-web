// Temps réel de bout en bout : SDK web + règles Firestore + API, sur les émulateurs.
// Démarrer le backend (npm start) puis « npm run seed », et lancer avec le même SEED_PASSWORD.
import assert from "node:assert/strict";
import { test } from "node:test";
import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth, signInWithEmailAndPassword } from "firebase/auth";
import {
  collection, connectFirestoreEmulator, getDocs, getFirestore, onSnapshot, query, terminate, where,
} from "firebase/firestore";

const password = process.env.SEED_PASSWORD;
const API = "http://127.0.0.1:5001/demo-toasterie/europe-west9/api";

test("une sortie saisie apparaît en direct en moins de 2 s", { skip: !password && "SEED_PASSWORD absent" }, async (t) => {
  const app = initializeApp({ projectId: "demo-toasterie", apiKey: "demo" });
  const auth = getAuth(app);
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  const db = getFirestore(app);
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  const magasin = (name) => query(collection(db, name), where("siteId", "==", "magasin"));

  await assert.rejects(getDocs(magasin("stock")), { code: "permission-denied" });
  const { user } = await signInWithEmailAndPassword(auth, "employe@example.com", password);
  await getDocs(magasin("lots"));

  let seen;
  const unsubscribe = onSnapshot(magasin("stock"), (snapshot) => {
    seen?.(snapshot.docs.find((doc) => doc.id === "magasin_far-065")?.data().quantity);
  });
  t.after(async () => {
    unsubscribe();
    await terminate(db);
  });
  const next = (accept) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("rien reçu en 2 s")), 2000);
      seen = (quantity) => {
        if (accept(quantity)) {
          clearTimeout(timer);
          resolve(quantity);
        }
      };
    });
  const before = await new Promise((resolve) => (seen = resolve));

  // Démarrage à froid de la fonction hors mesure.
  await fetch(`${API}/me`, { headers: { Authorization: `Bearer ${await user.getIdToken()}` } });
  const update = next((quantity) => quantity === before - 1);
  const response = await fetch(`${API}/stock/movements`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await user.getIdToken()}`,
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
    },
    body: JSON.stringify({ lotId: "seed-magasin_far-065", type: "sortie", quantity: 1 }),
  });
  assert.equal(response.status, 201);
  assert.equal(await update, before - 1);
});
