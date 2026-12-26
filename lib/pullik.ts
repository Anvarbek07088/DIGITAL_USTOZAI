'use client';
// Informatika 86+ pullik testlari: ruxsat, maxsus kod va savollarni olish.
// Haqiqiy himoya firestore.rules da: ruxsati yo'q odamga server savollarni bermaydi.
import { useEffect } from 'react';
import { yoz } from './faoliyat';
import { ULANGAN } from './firebase-sozlama';
import { useHisob } from './hisob';
import { bolim86 } from './kitob86';
import { ol, qoy, useOmbor } from './ombor';
import type { TestSavol } from './tur';
import { aralash } from './yordam';
export type Xom86 = [savol: string, variantlar: string[], togri: number, kod?: string, jadval?: string[][]];
export type Holat86 = Record<string, string>;
const yukla = () => Promise.all([import('./firebase'), import('firebase/firestore/lite')]);
const xotira = new Map<string, Xom86[]>();
/** undefined: tekshirilmoqda. Ruxsat bir marta so'raladi, keyin brauzerda eslab qolinadi */
export function useRuxsat(): boolean | undefined {
  const h = useHisob(),
    r = useOmbor<string>('ruxsat', ''),
    yoq = useOmbor<string>('ruxsat_yoq', ''),
    uid = h.uid;
  useEffect(() => {
    if (h.holat === 'kirgan' && uid && !h.admin && ULANGAN) void ruxsatTekshir(uid);
  }, [h.holat, uid, h.admin]);
  if (h.holat === 'mehmon') return false;
  if (h.holat !== 'kirgan') return r ? true : undefined;
  if (h.admin || r === uid) return true;
  return yoq === uid ? false : undefined;
}
let sorov = '';
async function ruxsatTekshir(uid: string) {
  if (sorov === uid) return;
  sorov = uid;
  try {
    const [fb, F] = await yukla();
    const bor = (await F.getDoc(F.doc(fb.baza(), 'ruxsat', uid))).exists();
    qoy('ruxsat', bor ? uid : null, true);
    qoy('ruxsat_yoq', bor ? null : uid, true);
  } catch {
    sorov = '';
    if (ol('ruxsat', '') !== uid) qoy('ruxsat_yoq', uid, true);
  }
}
export const kodTozala = (s: string) => {
  const x = s
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .replace(/^86/, '');
  return x.length === 10 ? `86-${x.slice(0, 5)}-${x.slice(5)}` : '';
};
/** Kodni shu hisobga biriktiradi. Kod bir marta ishlaydi, buni server qoidalari ta'minlaydi */
export async function kodYoq(xom: string, uid: string, email: string) {
  const kod = kodTozala(xom);
  if (!kod) throw new Error('Kod 86-XXXXX-XXXXX ko‘rinishida bo‘ladi. Harf va raqamlarni tekshiring.');
  try {
    const [fb, F] = await yukla(),
      db = fb.baza(),
      b = F.writeBatch(db);
    b.update(F.doc(db, 'kodlar', kod), { uid, olgan: F.serverTimestamp() });
    b.set(F.doc(db, 'ruxsat', uid), { kod, email, vaqt: F.serverTimestamp() });
    await b.commit();
  } catch (e) {
    const c = (e as { code?: string }).code ?? '';
    throw new Error(
      /permission|not-found|failed-precondition/.test(c)
        ? 'Bu kod noto‘g‘ri yoki avval ishlatilgan. Adminga yozing.'
        : 'Internetga ulanib bo‘lmadi. Aloqani tekshirib, qayta urinib ko‘ring.',
    );
  }
  qoy('ruxsat', uid, true);
  qoy('ruxsat_yoq', null, true);
  yoz('86+ testlarini kod bilan ochdi');
}
export class RuxsatYoq extends Error {}
export async function bolimOl(id: string): Promise<Xom86[]> {
  const bor = xotira.get(id);
  if (bor) return bor;
  const [fb, F] = await yukla();
  try {
    const d = await F.getDoc(F.doc(fb.baza(), 'kitob', id));
    if (!d.exists()) throw new Error('Bu bo‘lim hali yuklanmagan. Adminga yozing.');
    const q = JSON.parse(d.data().json) as Xom86[];
    xotira.set(id, q);
    return q;
  } catch (e) {
    if ((e as { code?: string }).code === 'permission-denied') {
      qoy('ruxsat', null, true);
      qoy('ruxsat_yoq', ol('egasi', ''), true);
      throw new RuxsatYoq('86+ testlari bu hisobda ochilmagan.');
    }
    throw e;
  }
}
/** Har savol uchun bitta belgi: 0 yechilmagan, 1 to'g'ri, 2 xato */
export const belgilar = (h: Holat86, id: string) => (h[id] ?? '').padEnd(bolim86(id)?.soni ?? 0, '0');
export const hisob86 = (h: Holat86, id: string) => {
  const s = belgilar(h, id),
    ok = s.split('1').length - 1,
    xato = s.split('2').length - 1;
  return { ok, xato, yechgan: ok + xato, jami: s.length };
};
export type Tur86 = 'yangi' | 'sinov' | 'hammasi' | 'xato' | 'imtihon';
export async function savol86(id: string, tur: Tur86): Promise<TestSavol[]> {
  const Q = await bolimOl(id),
    b = belgilar(ol<Holat86>('k86', {}), id),
    c = bolim86(id)?.c ?? 0;
  let I = Q.map((_, i) => i);
  if (tur === 'yangi') I = I.filter((i) => b[i] === '0').slice(0, 20);
  if (tur === 'xato') I = aralash(I.filter((i) => b[i] === '2')).slice(0, 30);
  if (tur === 'sinov') I = aralash(I).slice(0, 20);
  return I.map((i) => {
    const [q, v, k, kod, jad] = Q[i];
    return { c, l: 0, q, k: v[k], v: aralash(v), x: '', b: id, i, ...(kod ? { kod } : {}), ...(jad ? { jad } : {}) };
  });
}
