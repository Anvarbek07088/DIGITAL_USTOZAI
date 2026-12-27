'use client';
// Admin o'zgartiradigan sozlamalar: bitta kichik hujjat, 15 daqiqada ko'pi bilan bir marta so'raladi.
import { useEffect, useMemo } from 'react';
import asos from '@/data/sayt.json';
import kitob from '@/data/kitoblar.json';
import { FB, FS_URL, ULANGAN } from './firebase-sozlama';
import { ol, qoy, useMijoz, useOmbor } from './ombor';
import type { Kitob, Savol, Sayt } from './tur';
export const ASOS: Sayt = { ...asos, kitoblar: kitob as Kitob[] };
/** Eski saqlangan sozlamada yangi maydon bo'lmasa, asosiy qiymat olinadi */
export const toldir = (q: Partial<Sayt> | null): Sayt => ({ ...ASOS, ...(q ?? {}), narx: { ...ASOS.narx, ...(q?.narx ?? {}) } });
type Kesh<T> = { t: number; q: T | null };
const BOSH_KESH: Kesh<never> = { t: 0, q: null };
const yolda = new Map<string, Promise<unknown>>();
export function ochiqOl<T>(id: string, muddat: number): Promise<T | null> {
  const k = 'ochiq_' + id,
    bor = ol<Kesh<T>>(k, BOSH_KESH);
  if (!ULANGAN || Date.now() - bor.t < muddat) return Promise.resolve(bor.q);
  if (!yolda.has(id))
    yolda.set(
      id,
      fetch(`${FS_URL}/v1/projects/${FB.projectId}/databases/(default)/documents/ochiq/${id}?key=${FB.apiKey}`)
        .then(async (r) => {
          if (!r.ok && r.status !== 404) return bor.q;
          const j = r.ok ? await r.json() : null,
            q = j?.fields?.json?.stringValue ? (JSON.parse(j.fields.json.stringValue) as T) : null;
          qoy(k, { t: Date.now(), q });
          return q;
        })
        .catch(() => bor.q)
        .finally(() => yolda.delete(id)),
    );
  return yolda.get(id) as Promise<T | null>;
}
export const keshQoy = (id: string, q: unknown) => qoy('ochiq_' + id, { t: Date.now(), q });
export function useSayt() {
  const mijoz = useMijoz(),
    k = useOmbor<Kesh<Partial<Sayt>>>('ochiq_sayt', BOSH_KESH);
  useEffect(() => {
    void ochiqOl('sayt', 9e5);
  }, []);
  return useMemo(() => {
    const s = toldir(k.q),
      tugash = s.chegirma.tugash ? new Date(s.chegirma.tugash + 'T23:59:59+05:00').getTime() : 0;
    const foiz = s.chegirma.foiz > 0 && (!tugash || !mijoz || Date.now() < tugash) ? s.chegirma.foiz : 0;
    return {
      ...s,
      kitoblar: s.kitoblar
        .filter((b) => !b.yashirin)
        .map((b) => ({ ...b, nom: b.nom.replace(' — ', ', ').replace('Level Up', 'Level UP') })),
      foiz,
      yangiNarx: (n: number) => Math.round(n * (1 - foiz / 100)),
      muddat: foiz && tugash ? `Chegirma ${s.chegirma.tugash.split('-').reverse().join('.')} gacha amal qiladi.` : '',
    };
  }, [k, mijoz]);
}
export type SavolBaza = { qosh: Savol[]; yashir: string[] };
export async function savollar(): Promise<Savol[]> {
  const [m, x] = await Promise.all([import('@/data/savollar.json'), ochiqOl<SavolBaza>('savollar', 36e5)]);
  const a = m.default as unknown as Savol[];
  if (!x) return a;
  const y = new Set(x.yashir);
  return [...a.filter((r) => !y.has(r[2])), ...x.qosh];
}
