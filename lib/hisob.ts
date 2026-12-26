'use client';
// Hisob: ro'yxatdan o'tish, kirish va natijalarni qurilmalar orasida bir xil saqlash.
// Yozuvlar to'planib, test tugagach bir marta yuboriladi.
import { useSyncExternalStore } from 'react';
import type { User } from 'firebase/auth';
import { ULANGAN } from './firebase-sozlama';
import { egaQoy, radKuzat, yubor } from './faoliyat';
import { BOSH, BOSHOB, ol, qoy, yozuvniKuzat } from './ombor';
import type { Kun, Mavzu, Natija, Savol } from './tur';
export type Hisob = {
  holat: 'mehmon' | 'yuklanmoqda' | 'kirgan';
  uid?: string;
  email?: string;
  ism?: string;
  tasdiq?: boolean;
  admin?: boolean;
};
const KALIT = ['his', 'mavzu', 'xato', 'reja', 'dars', 'fav', 'kun', 'k86'];
const MEHMON: Hisob = { holat: 'mehmon' },
  YUK: Hisob = { holat: 'yuklanmoqda' };
let H: Hisob = YUK,
  U: User | null = null,
  boshlandi: Promise<void> | null = null,
  vaqt: ReturnType<typeof setTimeout> | undefined,
  yangiIsm = '',
  sabab = '',
  ozgardi = false;
const tk = new Set<() => void>();
const ozgar = (h: Hisob) => {
  H = h;
  tk.forEach((f) => f());
};
export const useHisob = () =>
  useSyncExternalStore(
    (f) => {
      tk.add(f);
      return () => {
        tk.delete(f);
      };
    },
    () => H,
    () => YUK,
  );
const yukla = () => Promise.all([import('./firebase'), import('firebase/auth'), import('firebase/firestore/lite')]);

/** Sahifa ochilganda chaqiriladi. Oldin kirmagan odam uchun Firebase umuman yuklanmaydi. */
export function hisobTekshir() {
  if (H !== YUK) return;
  if (ULANGAN && ol('kirgan', false)) void ulan().catch(() => ozgar(MEHMON));
  else ozgar(MEHMON);
}
function ulan() {
  return (boshlandi ??= (async () => {
    const [fb, A] = await yukla();
    yozuvniKuzat((k) => {
      if (U && KALIT.includes(k)) {
        ozgardi = true;
        qoy('oz_yangi', true, true);
        rejala();
      }
    });
    addEventListener('visibilitychange', () => {
      if (document.hidden && U && ol('oz_yangi', false)) void saqla();
    });
    await new Promise<void>((tugadi) =>
      A.onAuthStateChanged(fb.auth(), async (u) => {
        U = u;
        if (!u) {
          qoy('kirgan', null);
          egaQoy(null);
          ozgar(MEHMON);
        } else {
          qoy('kirgan', true);
          await kirdi(u);
        }
        tugadi();
      }),
    );
  })().catch((e) => {
    boshlandi = null;
    throw e;
  }));
}
/** Bloklangan bo'lsa sababini qaytaradi, aks holda null */
async function blokOl(uid: string) {
  const [fb, , F] = await yukla();
  const d = await F.getDoc(F.doc(fb.baza(), 'bloklangan', uid));
  return d.exists() ? String(d.data().sabab ?? '') : null;
}
const blokMatn = (s: string) =>
  `Hisobingiz bloklangan.${s ? ` Sabab: ${s.replace(/[.!?]*$/, '')}.` : ''} Savol bo‘lsa, Aloqa sahifasi orqali adminga yozing.`;
async function chiqar(u: User, sabab?: string) {
  const [fb, A] = await yukla();
  U = null;
  clearTimeout(vaqt);
  egaQoy(null);
  tozala(u.uid);
  if (sabab != null) qoy('blok', blokMatn(sabab));
  await A.signOut(fb.auth());
}
radKuzat(() => {
  const u = U;
  if (u)
    void blokOl(u.uid)
      .then((b) => (b != null && U?.uid === u.uid ? chiqar(u, b) : undefined))
      .catch(() => {});
});
const birlash = <T>(a: T[], b: T[], k: (x: T) => string) => [...new Map([...a, ...b].map((x) => [k(x), x])).values()];
async function kirdi(u: User) {
  const asos: Hisob = {
    holat: 'kirgan',
    uid: u.uid,
    email: u.email ?? '',
    ism: u.displayName || yangiIsm || (u.email ?? '').split('@')[0],
    tasdiq: u.emailVerified,
    admin: ol<string>('adm', '') === u.uid,
  };
  ozgar(asos);
  egaQoy({ uid: u.uid, ism: asos.ism ?? '', email: u.email ?? '', token: () => u.getIdToken() }, sabab);
  sabab = '';
  const egasi = ol<string>('egasi', ''),
    yangi = ol('oz_yangi', false),
    bel = 'sinx_' + u.uid;
  try {
    if (sessionStorage.getItem(bel) && egasi === u.uid) {
      if (yangi) rejala();
      return;
    }
  } catch {
    /* yopiq xotira */
  }
  try {
    const [fb, , F] = await yukla();
    const [h, a, bl] = await Promise.all([
      F.getDoc(F.doc(fb.baza(), 'holat', u.uid)),
      F.getDoc(F.doc(fb.baza(), 'adminlar', u.uid)),
      blokOl(u.uid),
    ]);
    if (U?.uid !== u.uid) return;
    if (bl != null) return void (await chiqar(u, bl));
    const adm = a.exists();
    qoy('adm', adm ? u.uid : null);
    ozgar({ ...H, admin: adm });
    const R = h.exists() ? (JSON.parse(h.data().json) as Record<string, unknown>) : null;
    const mehmon = !egasi,
      meniki = egasi === u.uid;
    if (R)
      for (const k of KALIT) {
        const r = R[k] ?? null,
          l = ol<unknown>(k, null);
        let q: unknown = r;
        if (meniki && yangi && k !== 'his') q = l ?? r;
        if ((meniki && yangi) || mehmon) {
          if (k === 'his')
            q = birlash((r ?? []) as Natija[], (l ?? []) as Natija[], (x) => `${x.t ?? ''}|${x.d}|${x.ok}|${x.n}|${x.m}`).slice(-100);
          if (mehmon) {
            if (k === 'mavzu') {
              const m = structuredClone((r ?? {}) as Mavzu);
              for (const [c, v] of Object.entries((l ?? {}) as Mavzu)) m[c] = [(m[c]?.[0] ?? 0) + v[0], (m[c]?.[1] ?? 0) + v[1]];
              q = m;
            }
            if (k === 'xato') q = birlash((r ?? []) as Savol[], (l ?? []) as Savol[], (x) => x[2]).slice(-100);
            if (k === 'fav' || k === 'dars') q = birlash((r ?? []) as string[], (l ?? []) as string[], (x) => x);
            if (k === 'reja') q = r ?? l;
            if (k === 'kun') q = ((l as Kun)?.d ?? 0) > ((r as Kun)?.d ?? 0) ? l : r;
          }
        }
        qoy(k, q, true);
      }
    else if (!mehmon && !meniki) KALIT.forEach((k) => qoy(k, null, true));
    qoy('egasi', u.uid, true);
    try {
      sessionStorage.setItem(bel, '1');
    } catch {
      /* yopiq xotira */
    }
    const mehmonda = mehmon && KALIT.some((k) => ol<unknown>(k, null) != null);
    if (!h.exists()) await saqla(true);
    else if (yangi || mehmonda) await saqla();
  } catch (e) {
    console.warn('Hisob ma’lumoti yuklanmadi', e);
  }
}
function rejala() {
  clearTimeout(vaqt);
  vaqt = setTimeout(() => void saqla(), 12000);
}
async function saqla(birinchi = false) {
  clearTimeout(vaqt);
  const u = U;
  if (!u) return;
  const S = Object.fromEntries(KALIT.map((k) => [k, ol<unknown>(k, null)])),
    his = ol<Natija[]>('his', BOSH);
  ozgardi = false;
  try {
    const [fb, , F] = await yukla(),
      db = fb.baza(),
      b = F.writeBatch(db);
    b.set(
      F.doc(db, 'foydalanuvchi', u.uid),
      {
        ism: (H.ism ?? '').slice(0, 60),
        email: u.email,
        faol: F.serverTimestamp(),
        soni: his.length,
        foiz: his.length ? Math.round(his.reduce((a, x) => a + x.pc, 0) / his.length) : 0,
        mavzu: JSON.stringify(ol<Mavzu>('mavzu', BOSHOB)),
        ...(birinchi ? { yaratilgan: F.serverTimestamp() } : {}),
      },
      { merge: true },
    );
    b.set(F.doc(db, 'holat', u.uid), { json: JSON.stringify(S), vaqt: F.serverTimestamp() });
    await b.commit();
    // Belgi faqat server qabul qilgach olinadi: sahifa yopilib qolsa, keyingi kirishda qayta yuboriladi
    if (!ozgardi) qoy('oz_yangi', null, true);
  } catch (e) {
    qoy('oz_yangi', true, true);
    console.warn('Natija hozircha faqat shu qurilmada saqlandi', e);
  }
}

const XATO: Record<string, string> = {
  'auth/email-already-in-use': 'Bu Gmail bilan hisob ochilgan. “Kirish” sahifasidan kiring.',
  'auth/invalid-email': 'Gmail manzili noto‘g‘ri yozilgan.',
  'auth/weak-password': 'Parol juda oddiy. Kamida 8 ta belgi, harf va raqam aralash bo‘lsin.',
  'auth/password-does-not-meet-requirements': 'Parol juda oddiy. Kamida 8 ta belgi, harf va raqam aralash bo‘lsin.',
  'auth/invalid-credential': 'Gmail yoki parol noto‘g‘ri.',
  'auth/wrong-password': 'Gmail yoki parol noto‘g‘ri.',
  'auth/user-not-found': 'Gmail yoki parol noto‘g‘ri.',
  'auth/too-many-requests': 'Urinishlar ko‘payib ketdi. Bir necha daqiqadan keyin qayta urinib ko‘ring.',
  'auth/network-request-failed': 'Internetga ulanib bo‘lmadi. Aloqani tekshirib, qayta urinib ko‘ring.',
  'auth/user-disabled': 'Bu hisob to‘xtatilgan. Admin bilan bog‘laning.',
};
const izoh = (e: unknown) =>
  new Error(XATO[(e as { code?: string })?.code ?? ''] ?? 'Amal bajarilmadi. Birozdan keyin qayta urinib ko‘ring.');
const kerak = () => {
  if (!ULANGAN) throw new Error('Hisoblar tez orada ishga tushadi. Hozircha saytdan kirmasdan foydalanavering.');
};
export async function royxat(ism: string, email: string, parol: string) {
  kerak();
  yangiIsm = ism.trim();
  try {
    await ulan();
    const [fb, A] = await yukla();
    sabab = 'Ro‘yxatdan o‘tdi';
    const c = await A.createUserWithEmailAndPassword(fb.auth(), email.trim(), parol);
    await A.updateProfile(c.user, { displayName: yangiIsm });
    ozgar({ ...H, ism: yangiIsm });
    await A.sendEmailVerification(c.user).catch(() => {});
  } catch (e) {
    sabab = '';
    throw izoh(e);
  }
}
export async function kir(email: string, parol: string) {
  kerak();
  try {
    await ulan();
    const [fb, A] = await yukla();
    sabab = 'Hisobga kirdi';
    const c = await A.signInWithEmailAndPassword(fb.auth(), email.trim(), parol);
    const b = await blokOl(c.user.uid).catch(() => null);
    if (b != null) {
      if (U) await chiqar(c.user, b);
      throw new Error('blok');
    }
  } catch (e) {
    sabab = '';
    if ((e as Error).message === 'blok') throw new Error('Bu hisob bloklangan.');
    throw izoh(e);
  }
}
export async function tikla(email: string) {
  kerak();
  try {
    const [fb, A] = await yukla();
    await A.sendPasswordResetEmail(fb.auth(), email.trim());
  } catch (e) {
    if ((e as { code?: string }).code !== 'auth/user-not-found') throw izoh(e);
  }
}
export async function xatYubor() {
  try {
    const [, A] = await yukla();
    if (U) await A.sendEmailVerification(U);
  } catch (e) {
    throw izoh(e);
  }
}
export async function tasdiqTekshir() {
  if (!U) return false;
  await U.reload();
  if (U.emailVerified) {
    await U.getIdToken(true);
    ozgar({ ...H, tasdiq: true });
  }
  return U.emailVerified;
}
export async function ismSaqla(ism: string) {
  try {
    const [, A] = await yukla();
    if (!U) return;
    await A.updateProfile(U, { displayName: ism });
    ozgar({ ...H, ism });
    await saqla();
  } catch (e) {
    throw izoh(e);
  }
}
function tozala(uid: string) {
  KALIT.forEach((k) => qoy(k, null, true));
  ['egasi', 'oz_yangi', 'adm', 'kirgan', 'test', 'cart', 'ruxsat', 'ruxsat_yoq', 'sovrin_r'].forEach((k) => qoy(k, null, true));
  try {
    sessionStorage.removeItem('sinx_' + uid);
  } catch {
    /* yopiq xotira */
  }
}
export async function chiq() {
  const u = U;
  if (!u) return;
  await Promise.all([ol('oz_yangi', false) ? saqla() : null, yubor(undefined, true)]);
  if (U) await chiqar(u);
}
export async function hisobOchir(parol: string) {
  const u = U;
  if (!u?.email) return;
  try {
    const [fb, A, F] = await yukla(),
      db = fb.baza();
    await A.reauthenticateWithCredential(u, A.EmailAuthProvider.credential(u.email, parol));
    clearTimeout(vaqt);
    U = null;
    egaQoy(null);
    for (;;) {
      const s = await F.getDocs(F.query(F.collection(db, 'seanslar'), F.where('uid', '==', u.uid), F.limit(300)));
      if (!s.docs.length) break;
      const o = F.writeBatch(db);
      s.docs.forEach((d) => o.delete(d.ref));
      await o.commit();
    }
    const b = F.writeBatch(db);
    b.delete(F.doc(db, 'foydalanuvchi', u.uid));
    b.delete(F.doc(db, 'holat', u.uid));
    b.delete(F.doc(db, 'ruxsat', u.uid));
    b.delete(F.doc(db, 'ishtirok', u.uid));
    await b.commit();
    tozala(u.uid);
    await A.deleteUser(u);
  } catch (e) {
    U = u;
    throw izoh(e);
  }
}
