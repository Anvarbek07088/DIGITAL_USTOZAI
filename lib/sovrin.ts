'use client';
// Bayram sovg'alari: har bir hisobga bitta takrorlanmas raqam. Takror bo'lmasligini firestore.rules ta'minlaydi.
import { useEffect } from 'react';
import { yoz } from './faoliyat';
import { ULANGAN } from './firebase-sozlama';
import { useHisob } from './hisob';
import { ol, qoy, useOmbor } from './ombor';
import { ochiqOl } from './sayt';
/** Sovg'alar aniqlanadigan vaqt */
export const VAQT = new Date('2026-12-27T18:00:00+05:00').getTime();
/** Shu vaqtdan keyin bosh sahifaga kun savoli qaytadi */
export const TUGASH = VAQT + 3 * 864e5;
/** Sovg'a va chegirma uchun kimga yoziladi */
export const SOVRIN_ADMIN = { att: 'Kuzgi_att_admin', ic3: 'Digital_Ustoz_admin' } as const;
/** Yutmagan qatnashchilarga bitta mahsulot yoki kurs uchun chegirma, foizda */
export const TASALLI = 10;
export const SOVGALAR: { belgi: string; soni: number; nom: string; kim: keyof typeof SOVRIN_ADMIN }[] = [
  { belgi: '🤓', soni: 5, nom: '“Informatika 86+” elektron kitobi', kim: 'att' },
  { belgi: '📕', soni: 5, nom: '“Level UP” kitobi', kim: 'att' },
  { belgi: '🔣', soni: 5, nom: 'IC3 GS6 kurslari uchun 200 000 so‘mlik vaucher', kim: 'ic3' },
  { belgi: '🎟️', soni: 5, nom: 'IC3 GS6 kurslari uchun 100 000 so‘mlik vaucher', kim: 'ic3' },
  { belgi: '🤩', soni: 10, nom: 'IC3 GS6 nazariy kitobi (bitta level)', kim: 'ic3' },
];
export const JAMI = SOVGALAR.reduce((a, x) => a + x.soni, 0);
/** g: [sovg'a tartibi, raqam]; y: almashtirilgan raqamlar */
export type Natijalar = { g: [number, string][]; y: string[]; tugadi: boolean };
export const BOSH_N: Natijalar = { g: [], y: [], tugadi: false };
const KESH: { t: number; q: Natijalar | null } = { t: 0, q: null };
/** 18:00 gacha serverga so'rov yuborilmaydi, o'yin paytida 15 soniyada bir yangilanadi */
export function useNatija(): Natijalar {
  const k = useOmbor<typeof KESH>('ochiq_sovrin', KESH),
    q = k.q ?? BOSH_N;
  useEffect(() => {
    const f = () => {
      const n = Date.now(),
        t = ol<typeof KESH>('ochiq_sovrin', KESH).q?.tugadi;
      if (n >= VAQT && (n < TUGASH || !t) && !document.hidden) void ochiqOl<Natijalar>('sovrin', t ? 12e4 : 14e3);
    };
    f();
    const v = setInterval(f, 15e3);
    return () => clearInterval(v);
  }, []);
  return q;
}
type R = { uid: string; n: string };
const BR: R = { uid: '', n: '' };
const yukla = () => Promise.all([import('./firebase'), import('firebase/firestore/lite')]);
let sorov = '';
/** undefined: tekshirilmoqda, '': hali olmagan */
export function useRaqam(): string | undefined {
  const h = useHisob(),
    r = useOmbor<R>('sovrin_r', BR),
    uid = h.uid;
  useEffect(() => {
    if (h.holat !== 'kirgan' || !uid || !ULANGAN || sorov === uid) return;
    const k = ol<R>('sovrin_r', BR);
    if (k.uid === uid && k.n) return;
    sorov = uid;
    void meniki(uid)
      .then((n) => qoy('sovrin_r', { uid, n }, true))
      .catch(() => qoy('sovrin_r', { uid, n: '' }, true))
      .finally(() => (sorov = ''));
  }, [h.holat, uid]);
  if (h.holat === 'mehmon') return '';
  if (h.holat === 'yuklanmoqda') return r.n || undefined;
  return r.uid === uid ? r.n : undefined;
}
async function meniki(uid: string) {
  const [fb, F] = await yukla(),
    d = await F.getDoc(F.doc(fb.baza(), 'ishtirok', uid));
  return d.exists() ? String(d.data().raqam) : '';
}
/** 1000 dan 9999 gacha, bir xil ehtimol bilan */
const yangi = () => {
  for (;;) {
    const x = crypto.getRandomValues(new Uint16Array(1))[0];
    if (x < 63000) return String(1000 + (x % 9000));
  }
};
export async function raqamOl(uid: string, ism: string, email: string) {
  let n = '';
  try {
    n = await meniki(uid);
    const [fb, F] = await yukla(),
      db = fb.baza();
    // Raqam band bo'lsa server rad etadi, boshqasi sinab ko'riladi
    for (let i = 0; !n && i < 6; i++) {
      const x = yangi(),
        b = F.writeBatch(db),
        vaqt = F.serverTimestamp();
      b.set(F.doc(db, 'raqamlar', x), { uid, vaqt });
      b.set(F.doc(db, 'ishtirok', uid), { raqam: x, ism: ism.slice(0, 60), email, vaqt });
      try {
        await b.commit();
        n = x;
        yoz(`Sovg‘a o‘yini uchun raqam oldi: ${x}`);
      } catch (e) {
        if ((e as { code?: string }).code !== 'permission-denied') throw e;
      }
    }
  } catch {
    throw new Error('Internetga ulanib bo‘lmadi. Aloqani tekshirib, qayta bosing.');
  }
  if (!n) throw new Error('Raqam olinmadi. Qayta bosing, takrorlansa adminga yozing.');
  qoy('sovrin_r', { uid, n }, true);
  return n;
}
