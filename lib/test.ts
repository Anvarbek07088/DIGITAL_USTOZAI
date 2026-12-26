'use client';
import { useRouter } from 'next/navigation';
import { useCallback, useSyncExternalStore } from 'react';
import { yoz } from './faoliyat';
import { BOSH, BOSHOB, ol, qoy } from './ombor';
import { belgilar, type Holat86 } from './pullik';
import { savollar } from './sayt';
import { aralash } from './yordam';
import { xabar } from '@/components/oyna';
import { kirishKerak } from '@/components/talab';
import type { Mavzu, Natija, Reja, Savol, Test, TestSavol } from './tur';
export type TestSoz = {
  n: number;
  sek: number;
  c?: number;
  l?: number;
  mashq?: boolean;
  /** bazadagi barcha savollar */
  hamma?: boolean;
  nm: string;
  rj?: number;
  qs?: Savol[];
  tayyor?: TestSavol[];
};
export type Yakun = {
  ok: number;
  n: number;
  s: number;
  nm: string;
  by: Mavzu;
  w: { q: string; u: string | null; c: string; x: string; kod?: string; jad?: string[][] }[];
  b?: string;
};
export const savolQil = (r: Savol): TestSavol => ({ c: r[0], l: r[1], q: r[2], k: r[3], v: aralash(r.slice(3, 7) as string[]), x: r[7] });
let yakun: Yakun | null = null;
const tk = new Set<() => void>();
export const yakunQoy = (y: Yakun | null) => {
  yakun = y;
  tk.forEach((f) => f());
};
export const useYakun = () =>
  useSyncExternalStore(
    (f) => {
      tk.add(f);
      return () => {
        tk.delete(f);
      };
    },
    () => yakun,
    () => null,
  );
export async function testTuz(o: TestSoz): Promise<boolean> {
  if (o.tayyor) return yarat(o, o.tayyor);
  if (o.hamma) return yarat(o, aralash(await savollar()).map(savolQil));
  const mos = (r: Savol) => (!o.c || r[0] === o.c) && (!o.l || r[1] === o.l);
  const { GEN } = await import('./generator');
  const g = o.qs
    ? []
    : aralash([...GEN, ...GEN])
        .map((f) => f())
        .filter(mos)
        .slice(0, Math.ceil(o.n * 0.2));
  const asos = o.qs ?? (await savollar()).filter(mos);
  const L = aralash([...g, ...aralash(asos).slice(0, o.n - g.length)])
    .slice(0, o.n)
    .map(savolQil);
  return yarat(o, L);
}
function yarat(o: TestSoz, L: TestSavol[]) {
  if (!L.length) return false;
  yakunQoy(null);
  qoy('test', { o: L, i: 0, a: [], end: Date.now() + o.sek * 1000, t0: Date.now(), p: !!o.mashq, nm: o.nm, rj: o.rj } satisfies Test);
  return true;
}
export function useTestBoshla() {
  const r = useRouter();
  return useCallback(
    async (o: TestSoz) => {
      if (!kirishKerak('test')) return;
      try {
        if (!(await testTuz(o))) return xabar('Bu bo‘limda savol yo‘q');
      } catch {
        return xabar('Savollar yuklanmadi. Internetni tekshirib, qayta bosing.');
      }
      yoz(`${o.mashq ? 'Mashqni' : 'Testni'} boshladi: ${o.nm}, ${ol<Test | null>('test', null)?.o.length ?? o.n} ta savol`);
      r.push('/testlar');
      scrollTo(0, 0);
    },
    [r],
  );
}
export function useXatolar() {
  const b = useTestBoshla();
  return () => {
    if (!kirishKerak('test')) return;
    const L = ol<Savol[]>('xato', BOSH);
    if (!L.length) return xabar('Xatolar daftari bo‘sh');
    void b({ n: Math.min(20, L.length), sek: 0, mashq: true, nm: 'Xatolar ustida ishlash', qs: L });
  };
}
export function testYakunla(T0: Test) {
  // Mashqda faqat yechilgan savollar hisobga olinadi
  const bor = T0.o.map((_, i) => i).filter((i) => T0.a[i] != null),
    T: Test = T0.p && bor.length ? { ...T0, o: bor.map((i) => T0.o[i]), a: bor.map((i) => T0.a[i]) } : T0;
  const by: Mavzu = {},
    w: Yakun['w'] = [];
  let ok = 0,
    X = ol<Savol[]>('xato', BOSH) as Savol[];
  const K86 = { ...ol<Holat86>('k86', BOSHOB) },
    b = T.o[0]?.b;
  T.o.forEach((q, i) => {
    const j = T.a[i],
      u = j == null ? null : q.v[j],
      t = u === q.k;
    if (q.c) {
      by[q.c] ??= [0, 0];
      by[q.c][1]++;
      if (t) by[q.c][0]++;
    }
    if (t) ok++;
    else w.push({ q: q.q, u, c: q.k, x: q.x, kod: q.kod, jad: q.jad });
    if (q.b) {
      // 86+ savollari: javob berilganlari bo'limning o'z daftarida belgilanadi
      if (u != null && q.i != null) {
        const s = belgilar(K86, q.b);
        K86[q.b] = s.slice(0, q.i) + (t ? '1' : '2') + s.slice(q.i + 1);
      }
      return;
    }
    X = X.filter((r) => r[2] !== q.q);
    if (!t) X.push([q.c, q.l, q.q, q.k, ...(q.v.filter((v) => v !== q.k) as [string, string, string]), q.x]);
  });
  if (b) qoy('k86', K86);
  else qoy('xato', X.slice(-100));
  if (T.rj != null) {
    const R = ol<Reja | null>('reja', null);
    if (R?.list[T.rj]) qoy('reja', { ...R, ok: R.ok.map((x, i) => (i === T.rj ? 1 : x)) });
  }
  const K = structuredClone(ol<Mavzu>('mavzu', BOSHOB));
  for (const c in by) {
    K[c] ??= [0, 0];
    K[c][0] += by[c][0];
    K[c][1] += by[c][1];
  }
  qoy('mavzu', K);
  const n = T.o.length;
  qoy(
    'his',
    [
      ...ol<Natija[]>('his', BOSH),
      { d: new Date().toLocaleDateString('ru-RU'), ok, n, pc: Math.round((ok / n) * 100), m: T.nm, t: Date.now() },
    ].slice(-100),
  );
  qoy('test', null);
  yoz(`Testni tugatdi: ${T.nm}, ${ok}/${n}, ${Math.round((ok / n) * 100)}%`);
  yakunQoy({ ok, n, s: Math.round((Math.min(Date.now(), T.p ? Infinity : T.end) - T.t0) / 1000), nm: T.nm, by, w, b });
}
