import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, GoogleAuthProvider } from "firebase/auth";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

const app = initializeApp({
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
});

export const providers = {
  google: new GoogleAuthProvider(),
};

export const auth = getAuth(app);
export const functions = getFunctions(app, "europe-west9");
/** Lecture en direct seulement : les écritures passent par l'API. */
export const db = getFirestore(app);

if (process.env.NEXT_PUBLIC_DEV === "true") {
  connectAuthEmulator(auth, process.env.NEXT_PUBLIC_DEV_AUTH_EMULATOR_URL!);
  const functionsEmulator = new URL(
    process.env.NEXT_PUBLIC_DEV_FUNCTIONS_EMULATOR_URL!,
  );
  connectFunctionsEmulator(
    functions,
    functionsEmulator.hostname,
    Number(functionsEmulator.port),
  );
  const firestoreEmulator = new URL(
    process.env.NEXT_PUBLIC_DEV_FIRESTORE_EMULATOR_URL ?? "http://127.0.0.1:8080",
  );
  connectFirestoreEmulator(db, firestoreEmulator.hostname, Number(firestoreEmulator.port));
}
