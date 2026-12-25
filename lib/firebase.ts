'use client';
// Firebase faqat kerak bo'lganda yuklanadi (dynamic import), oddiy o'quvchi uni umuman yuklamaydi.
import { initializeApp, getApps } from 'firebase/app';
import { initializeAuth, getAuth, indexedDBLocalPersistence, browserLocalPersistence, connectAuthEmulator, type Auth } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, type Firestore } from 'firebase/firestore/lite';
import { EMU, FB } from './firebase-sozlama';
let a: Auth | undefined, d: Firestore | undefined;
function boshla() {
  if (a && d) return;
  const bor = getApps()[0],
    app = bor ?? initializeApp(FB);
  a = bor ? getAuth(app) : initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
  d = getFirestore(app);
  if (EMU && !bor) {
    connectAuthEmulator(a, 'http://127.0.0.1:9099', { disableWarnings: true });
    connectFirestoreEmulator(d, '127.0.0.1', 8080);
  }
}
export const auth = () => {
  boshla();
  return a!;
};
export const baza = () => {
  boshla();
  return d!;
};
