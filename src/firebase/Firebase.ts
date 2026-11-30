import type { FirebaseOptions } from "firebase/app";
import  { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth, onAuthStateChanged, type Unsubscribe, type User } from "firebase/auth";
import { getFunctions } from "firebase/functions";


export const firebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
};




export const app = initializeApp(firebaseConfig);
export const auth = getAuth();

// Offline demo (npm run dev:demo): sign-ins go to the local Firebase Auth
// emulator started by "npm run demo" in the API, never to a real project.
const authEmulator = import.meta.env.VITE_FIREBASE_AUTH_EMULATOR_HOST;
if (authEmulator) {
  connectAuthEmulator(auth, `http://${authEmulator}`, { disableWarnings: true });
}

export const functions = getFunctions(app)

export const onAuthStateChangedListener = (callback: (user: User | null) => void): Unsubscribe => {
  return onAuthStateChanged(auth, callback);
};

