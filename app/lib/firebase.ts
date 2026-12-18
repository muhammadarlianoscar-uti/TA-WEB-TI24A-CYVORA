import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';

const isConfigured =
  firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('YOUR_');

let app: FirebaseApp | null = null;
let auth: Auth | null = null;

if (isConfigured) {
    app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    auth = getAuth(app);
}

export { app, auth, isConfigured as isFirebaseConfigured };

export async function firebaseSignIn(email: string, password: string) {
  if (!auth) return null;
  return signInWithEmailAndPassword(auth, email, password);
}

export async function firebaseSignUp(email: string, password: string) {
  if (!auth) return null;
  return createUserWithEmailAndPassword(auth, email, password);
}

export async function firebaseLogout() {
  if (!auth) return;
  await signOut(auth);
}