import xom from '@/data/darsliklar.json';
import type { Fan } from './tur';
export const DARSLIK = xom as unknown as Record<string, Fan[]>;
export const SINFLAR = [5, 6, 7, 8, 9, 10, 11];
export const PDF_SONI = Object.values(DARSLIK)
  .flat()
  .reduce((a, f) => a + f[2].length, 0);
export type Karta = { sinf: number; fan: Fan };
export const sinfKartalari = (g: number): Karta[] => DARSLIK[g].map((fan) => ({ sinf: g, fan }));
export const informatika = (): Karta[] => SINFLAR.flatMap((g) => sinfKartalari(g).filter((k) => k.fan[0] === 'Informatika'));
