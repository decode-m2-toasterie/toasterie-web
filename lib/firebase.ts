import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, GoogleAuthProvider } from "firebase/auth";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";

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
}
