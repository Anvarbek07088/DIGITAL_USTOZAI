'use client';
// Faoliyat tarixi: faqat hisobga kirgan odam uchun. Bitta tashrif = bitta hujjat.
// Amallar brauzerda to'planadi, 2 daqiqada ko'pi bilan bir marta va sahifa yopilganda yuboriladi.
import { FB, FS_URL } from './firebase-sozlama';
import { ol, qoy } from './ombor';
type Seans = { b: number; o: number; a: [number, string][]; q: boolean; y?: boolean; uid?: string };
export type Ega = { uid: string; ism: string; email: string; token: () => Promise<string> };
const TANAFFUS = 30 * 6e4,
  ORALIQ = 12e4,
  URISH = 5 * 6e4;
let ega: Ega | null = null,
  soat: ReturnType<typeof setTimeout> | undefined;
/** Server yozuvni rad etsa (masalan, hisob bloklangan) chaqiriladi */
let rad: (() => void) | undefined;
export const radKuzat = (f: () => void) => {
  rad = f;
};
const hozir = () => Date.now();
const olS = () => ol<Seans | null>('seans', null);
const saqla = (s: Seans | null) => qoy('seans', s, true);
function qurilma() {
  const u = navigator.userAgent,
    t = /iPhone|iPad/.test(u)
      ? 'iPhone yoki iPad'
      : /Android/.test(u)
        ? 'Android telefon'
        : /Windows/.test(u)
          ? 'Windows kompyuter'
          : /Mac OS/.test(u)
            ? 'Mac kompyuter'
            : 'Kompyuter',
    b = /Edg\//.test(u)
      ? 'Edge'
      : /YaBrowser/.test(u)
        ? 'Yandex'
        : /OPR\//.test(u)
          ? 'Opera'
          : /Firefox/.test(u)
            ? 'Firefox'
            : /Chrome|CriOS/.test(u)
              ? 'Chrome'
              : /Safari/.test(u)
                ? 'Safari'
                : 'brauzer';
  return `${t}, ${b}`;
}
/** Amalni tarixga qo'shadi. Kirmagan odam uchun hech narsa yozilmaydi. */
export function yoz(matn: string) {
  if (typeof window === 'undefined' || !ol('kirgan', false)) return;
  const t = hozir();
  let s = olS();
  if (!s || t - s.o > TANAFFUS || t < s.b) {
    if (s?.q) void yubor(s);
    s = { b: t, o: t, a: [[t, 'Saytga kirdi']], q: true, uid: ega?.uid };
  }
  if (s.a.at(-1)?.[1] !== matn) s.a.push([t, matn.slice(0, 160)]);
  if (s.a.length > 150) s.a.splice(1, s.a.length - 150);
  saqla({ ...s, o: t, q: true });
  rejala();
}
function rejala() {
  soat ??= setTimeout(() => {
    soat = undefined;
    void yubor();
  }, ORALIQ);
}
/** Odam harakat qilyapti: vaqt faqat brauzerda yangilanadi, 5 daqiqada bir marta serverga boradi */
let oxirgiUrish = 0;
export function tirik() {
  const t = hozir(),
    s = olS();
  if (!ega || !s || t - s.o < 6e4) return;
  if (t - s.o > TANAFFUS) return yoz('Saytga qaytdi');
  saqla({ ...s, o: t, q: true });
  if (t - oxirgiUrish > URISH) {
    oxirgiUrish = t;
    void yubor();
  }
}
export async function yubor(eski?: Seans, chiqdi = false) {
  const s = eski ?? olS(),
    e = ega;
  if (!s || !e || (!s.q && !chiqdi) || (s.uid && s.uid !== e.uid)) return;
  const a = s.a.slice();
  while (JSON.stringify(a).length > 18000) a.splice(1, 5);
  const ildiz = `projects/${FB.projectId}/databases/(default)/documents/`,
    v = (x: string) => ({ stringValue: x }),
    n = (x: number) => ({ integerValue: String(x) }),
    birinchi = !s.y;
  if (!eski) saqla({ ...s, uid: e.uid, q: false, y: true });
  try {
    const h = { 'content-type': 'application/json', authorization: 'Bearer ' + (await e.token()) };
    const jonat = (writes: object[]) =>
      fetch(`${FS_URL}/v1/${ildiz.slice(0, -1)}:commit`, { method: 'POST', keepalive: true, headers: h, body: JSON.stringify({ writes }) });
    const vaqt = (fieldPath: string) => [{ fieldPath, setToServerValue: 'REQUEST_TIME' }];
    const r = await jonat([
      {
        update: {
          name: `${ildiz}seanslar/${e.uid}_${9999999999999 - s.b}`,
          fields: {
            uid: v(e.uid),
            ism: v(e.ism.slice(0, 60)),
            email: v(e.email),
            boshi: n(s.b),
            mijoz: n(hozir()),
            chiqdi: { booleanValue: chiqdi },
            qurilma: v(qurilma()),
            soni: n(a.length),
            amallar: v(JSON.stringify(a)),
          },
        },
        updateTransforms: vaqt('oxiri'),
      },
    ]);
    if (r.status === 403) rad?.();
    if (!r.ok) throw new Error(String(r.status));
    if (birinchi)
      void jonat([
        { transform: { document: `${ildiz}foydalanuvchi/${e.uid}`, fieldTransforms: vaqt('faol') }, currentDocument: { exists: true } },
      ]).catch(() => {});
  } catch {
    const x = olS();
    if (!eski && x && x.b === s.b) saqla({ ...x, q: true, y: s.y });
  }
}
/** Hisob aniqlangach chaqiriladi */
export function egaQoy(e: Ega | null, sabab = '') {
  ega = e;
  if (!e) {
    clearTimeout(soat);
    soat = undefined;
    return saqla(null);
  }
  const s = olS();
  if (sabab || (s?.uid && s.uid !== e.uid)) saqla(null);
  if (sabab) {
    const t = hozir();
    saqla({ b: t, o: t, a: [[t, sabab]], q: true, uid: e.uid });
    void yubor();
  } else if (olS()) {
    if (olS()!.q) rejala();
  } else yoz('Saytga kirdi');
}
