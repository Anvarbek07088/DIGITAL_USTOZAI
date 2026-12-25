'use client';
// Brauzer xotirasi. Eski sayt bilan bir xil kalitlar ishlatiladi, shuning uchun oldingi natijalar yo'qolmaydi.
import { useSyncExternalStore } from 'react';
const kesh = new Map<string, { xom: string | null; q: unknown }>();
const tingla = new Set<() => void>();
const yozuvda = new Set<(k: string) => void>();
const xomOl = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
export function ol<T>(k: string, d: T): T {
  if (typeof window === 'undefined') return d;
  const xom = xomOl(k),
    bor = kesh.get(k);
  if (bor && bor.xom === xom) return (bor.q ?? d) as T;
  let q: unknown = null;
  try {
    q = xom ? JSON.parse(xom) : null;
  } catch {
    /* buzilgan yozuv e'tiborsiz qoldiriladi */
  }
  kesh.set(k, { xom, q });
  return (q ?? d) as T;
}
export function qoy(k: string, v: unknown, jim = false) {
  try {
    if (v == null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* xotira yopiq */
  }
  tingla.forEach((f) => f());
  if (!jim) yozuvda.forEach((f) => f(k));
}
export const yozuvniKuzat = (f: (k: string) => void) => {
  yozuvda.add(f);
};
function obuna(f: () => void) {
  tingla.add(f);
  addEventListener('storage', f);
  return () => {
    tingla.delete(f);
    removeEventListener('storage', f);
  };
}
/** `d` o'zgarmas qiymat bo'lsin (komponent tashqarisida e'lon qiling) */
export function useOmbor<T>(k: string, d: T): T {
  return useSyncExternalStore(
    obuna,
    () => ol(k, d),
    () => d,
  );
}
/** Sahifa brauzerda jonlangach true bo'ladi */
export const useMijoz = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
export const BOSH: never[] = [];
export const BOSHOB = {};
