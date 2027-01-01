import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
import { firebaseConfig } from "./firebaseConfig";

/** `npm run dev:local` talks to the Firebase emulators instead of a real project. */
const useEmulators = import.meta.env.VITE_FIREBASE_EMULATORS === "true";

export const isFirebaseConfigured =
  useEmulators || Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

const app = initializeApp(
  useEmulators || !isFirebaseConfigured
    ? { apiKey: "not-configured", projectId: "demo-forex", authDomain: "demo-forex.firebaseapp.com" }
    : firebaseConfig,
);

export const auth = getAuth(app);
export const db = getFirestore(app);

if (useEmulators) {
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8085);
}
