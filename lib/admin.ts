'use client';
import {
  collection,
  doc,
  getCount,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  startAfter,
  Timestamp,
  where,
  writeBatch,
  type QueryDocumentSnapshot,
} from 'firebase/firestore/lite';
import { baza } from './firebase';
import { keshQoy } from './sayt';
import type { Mavzu } from './tur';
export type Odam = {
  uid: string;
  ism: string;
  email: string;
  soni: number;
  foiz: number;
  mavzu: Mavzu;
  yaratilgan: Date | null;
  faol: Date | null;
};
export const BET = 25;
const qil = (d: QueryDocumentSnapshot): Odam => {
  const x = d.data();
  let mavzu: Mavzu = {};
  try {
    mavzu = JSON.parse(x.mavzu);
  } catch {
    /* bo'sh */
  }
  return {
    uid: d.id,
    ism: x.ism,
    email: x.email,
    soni: x.soni,
    foiz: x.foiz,
    mavzu,
    yaratilgan: x.yaratilgan?.toDate?.() ?? null,
    faol: x.faol?.toDate?.() ?? null,
  };
};
const odamlar = () => collection(baza(), 'foydalanuvchi');
/** Sanoq so'rovi: 1000 ta hujjat uchun atigi 1 ta o'qish hisoblanadi */
export async function sanoq() {
  const h = Timestamp.fromMillis(Date.now() - 7 * 864e5),
    c = odamlar();
  const [a, b, d, e] = await Promise.all([
    getCount(query(c)),
    getCount(query(c, where('yaratilgan', '>=', h))),
    getCount(query(c, where('faol', '>=', h))),
    getCount(query(c, where('soni', '>', 0))),
  ]);
  return { jami: a.data().count, yangi: b.data().count, faol: d.data().count, yechgan: e.data().count };
}
export async function odamOl(qidir: string, oxiri: QueryDocumentSnapshot | null) {
  const q = qidir.trim().toLowerCase(),
    c = odamlar(),
    dav = oxiri ? [startAfter(oxiri)] : [];
  const r = await getDocs(
    q
      ? query(c, where('email', '>=', q), where('email', '<', q + '\uf8ff'), orderBy('email'), ...dav, limit(BET))
      : query(c, orderBy('yaratilgan', 'desc'), ...dav, limit(BET)),
  );
  return { list: r.docs.map(qil), oxiri: r.docs.length === BET ? r.docs[BET - 1] : null };
}
export async function odamOchir(uid: string) {
  const b = writeBatch(baza());
  b.delete(doc(baza(), 'foydalanuvchi', uid));
  b.delete(doc(baza(), 'holat', uid));
  await b.commit();
}
export async function ochiqYukla<T>(id: string): Promise<T | null> {
  const d = await getDoc(doc(baza(), 'ochiq', id));
  return d.exists() ? (JSON.parse(d.data().json) as T) : null;
}
export async function ochiqSaqla(id: string, q: unknown) {
  await setDoc(doc(baza(), 'ochiq', id), { json: JSON.stringify(q), vaqt: serverTimestamp() });
  keshQoy(id, q);
}
