'use client';
import {
  collection,
  deleteDoc,
  doc,
  documentId,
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
  const [a, b, d, e, s] = await Promise.all([
    getCount(query(c)),
    getCount(query(c, where('yaratilgan', '>=', h))),
    getCount(query(c, where('faol', '>=', h))),
    getCount(query(c, where('soni', '>', 0))),
    getCount(query(seanslar(), where('oxiri', '>=', Timestamp.fromMillis(Date.now() - SAYTDA)))),
  ]);
  return { jami: a.data().count, yangi: b.data().count, faol: d.data().count, yechgan: e.data().count, hozir: s.data().count };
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
export type Seans = {
  id: string;
  uid: string;
  ism: string;
  email: string;
  boshi: number;
  oxiri: number;
  chiqdi: boolean;
  hozir: boolean;
  qurilma: string;
  amallar: [number, string][];
};
const seanslar = () => collection(baza(), 'seanslar');
const SAYTDA = 6 * 6e4;
export async function seansOl(uid: string | undefined, dav: QueryDocumentSnapshot | null) {
  const N = uid ? 15 : 30,
    d = dav ? [startAfter(dav)] : [];
  // Hujjat nomi uid va teskari vaqtdan iborat, shuning uchun bitta odamniki tayyor tartibda keladi (qo'shimcha indeks kerak emas)
  const r = await getDocs(
    uid
      ? query(seanslar(), where(documentId(), '>=', uid + '_'), where(documentId(), '<', uid + '`'), orderBy(documentId()), ...d, limit(N))
      : query(seanslar(), orderBy('oxiri', 'desc'), ...d, limit(N)),
  );
  const list = r.docs.map((h): Seans => {
    const x = h.data(),
      oxiri: number = x.oxiri?.toMillis?.() ?? 0;
    // Foydalanuvchi qurilmasining soati noto'g'ri bo'lsa, server vaqti bo'yicha tuzatiladi
    const farq = Math.abs(oxiri - x.mijoz) > 12e4 ? oxiri - x.mijoz : 0;
    let amallar: [number, string][] = [];
    try {
      amallar = (JSON.parse(x.amallar) as [number, string][]).map(([v, m]) => [v + farq, String(m)]);
    } catch {
      /* bo'sh */
    }
    return {
      id: h.id,
      uid: x.uid,
      ism: x.ism,
      email: x.email,
      boshi: x.boshi + farq,
      oxiri,
      chiqdi: x.chiqdi,
      hozir: !x.chiqdi && Date.now() - oxiri < SAYTDA,
      qurilma: x.qurilma,
      amallar,
    };
  });
  return { list, oxiri: r.docs.length === N ? r.docs[N - 1] : null };
}
async function seansOchir(q: ReturnType<typeof query>) {
  let n = 0;
  for (;;) {
    const r = await getDocs(q);
    if (!r.docs.length) return n;
    const b = writeBatch(baza());
    r.docs.forEach((d) => b.delete(d.ref));
    await b.commit();
    n += r.docs.length;
    if (r.docs.length < 300) return n;
  }
}
export const eskiSeansOchir = () =>
  seansOchir(query(seanslar(), where('oxiri', '<', Timestamp.fromMillis(Date.now() - 90 * 864e5)), orderBy('oxiri'), limit(300)));
export async function odamBitta(uid: string): Promise<Odam | null> {
  const d = await getDoc(doc(baza(), 'foydalanuvchi', uid));
  return d.exists() ? qil(d as QueryDocumentSnapshot) : null;
}
export type Blok = { uid: string; sabab: string; vaqt: Date | null };
const blokQil = (d: QueryDocumentSnapshot): Blok => ({ uid: d.id, sabab: d.data().sabab ?? '', vaqt: d.data().vaqt?.toDate?.() ?? null });
export async function bloklar() {
  return (await getDocs(query(collection(baza(), 'bloklangan'), orderBy('vaqt', 'desc'), limit(200)))).docs.map(blokQil);
}
export async function blokBitta(uid: string) {
  const d = await getDoc(doc(baza(), 'bloklangan', uid));
  return d.exists() ? blokQil(d as QueryDocumentSnapshot) : null;
}
export const blokla = (uid: string, sabab: string) => setDoc(doc(baza(), 'bloklangan', uid), { sabab, vaqt: serverTimestamp() });
export const blokdanOl = (uid: string) => deleteDoc(doc(baza(), 'bloklangan', uid));
export async function odamOchir(uid: string) {
  await seansOchir(query(seanslar(), where('uid', '==', uid), limit(300)));
  const b = writeBatch(baza());
  b.delete(doc(baza(), 'foydalanuvchi', uid));
  b.delete(doc(baza(), 'holat', uid));
  b.delete(doc(baza(), 'ishtirok', uid));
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

// ---- Informatika 86+ kodlari ----
export type Kod = { kod: string; izoh: string; vaqt: Date | null; uid: string; olgan: Date | null; email: string; faol: boolean };
const HARFLAR = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
/** Taxmin qilib bo'lmaydigan tasodifiy kod, adashtiradigan belgilarsiz (0 va O, 1 va I) */
function tasodifKod() {
  let s = '';
  while (s.length < 10) for (const x of crypto.getRandomValues(new Uint8Array(20))) if (x < 248 && s.length < 10) s += HARFLAR[x % 31];
  return `86-${s.slice(0, 5)}-${s.slice(5)}`;
}
export async function kodYarat(izoh: string, soni: number) {
  const b = writeBatch(baza()),
    K = Array.from({ length: soni }, tasodifKod);
  K.forEach((k) => b.set(doc(baza(), 'kodlar', k), { izoh, vaqt: serverTimestamp(), uid: '', olgan: null }));
  await b.commit();
  return K;
}
export async function kodlar(): Promise<Kod[]> {
  const [k, r] = await Promise.all([
      getDocs(query(collection(baza(), 'kodlar'), orderBy('vaqt', 'desc'), limit(300))),
      getDocs(query(collection(baza(), 'ruxsat'), orderBy('vaqt', 'desc'), limit(300))),
    ]),
    R = new Map(r.docs.map((d) => [d.id, d.data()]));
  return k.docs.map((d) => {
    const x = d.data(),
      y = R.get(x.uid);
    return {
      kod: d.id,
      izoh: x.izoh,
      vaqt: x.vaqt?.toDate?.() ?? null,
      uid: x.uid,
      olgan: x.olgan?.toDate?.() ?? null,
      email: y?.email ?? '',
      faol: y?.kod === d.id,
    };
  });
}
export const kodOchir = (k: string) => deleteDoc(doc(baza(), 'kodlar', k));
export const ruxsatBormi = async (uid: string) => (await getDoc(doc(baza(), 'ruxsat', uid))).exists();
export const ruxsatBer = (uid: string, email: string) =>
  setDoc(doc(baza(), 'ruxsat', uid), { kod: 'admin', email, vaqt: serverTimestamp() });
export const ruxsatOl = (uid: string) => deleteDoc(doc(baza(), 'ruxsat', uid));
export const bolimSoni = async () => (await getCount(query(collection(baza(), 'kitob')))).data().count;
export const bolimSaqla = (id: string, q: unknown) =>
  setDoc(doc(baza(), 'kitob', id), { json: JSON.stringify(q), vaqt: serverTimestamp() });

// ---- Bayram sovg'alari ----
export type Ishtirok = { uid: string; raqam: string; ism: string; email: string };
/** Raqam olganlar. Bloklanganlar va shu adminning o'zi o'yinga kirmaydi */
export async function ishtirokchilar(men: string) {
  const [r, b] = await Promise.all([getDocs(query(collection(baza(), 'ishtirok'))), getDocs(query(collection(baza(), 'bloklangan')))]),
    B = new Set(b.docs.map((d) => d.id));
  return r.docs
    .filter((d) => d.id !== men && !B.has(d.id))
    .map((d): Ishtirok => ({ uid: d.id, raqam: d.data().raqam, ism: d.data().ism, email: d.data().email }));
}
