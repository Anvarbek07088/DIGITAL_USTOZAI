'use client';
// Hisobga kirgan odamning amallarini tarixga yozadi (Maxfiylik sahifasida aytilgan)
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { tirik, yoz, yubor } from '@/lib/faoliyat';
import { useKirgan } from './talab';
export function Kuzat() {
  const yol = usePathname(),
    kirgan = useKirgan();
  useEffect(() => {
    if (!kirgan || yol.startsWith('/admin')) return;
    const t = setTimeout(() => yoz('Sahifa: ' + document.title.split(' | ')[0]), 900);
    return () => clearTimeout(t);
  }, [yol, kirgan]);
  useEffect(() => {
    if (!kirgan) return;
    const bos = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      if (a?.dataset.amal) yoz(a.dataset.amal);
      else if (a?.href.startsWith('https://t.me/')) yoz(`Telegramga o‘tdi: ${(a.textContent ?? '').trim().slice(0, 80)}`);
      else tirik();
    };
    const yop = () => {
      if (document.hidden) void yubor();
    };
    const harakat = () => tirik();
    addEventListener('click', bos, true);
    addEventListener('keydown', harakat);
    addEventListener('scroll', harakat, { passive: true });
    document.addEventListener('visibilitychange', yop);
    return () => {
      removeEventListener('click', bos, true);
      removeEventListener('keydown', harakat);
      removeEventListener('scroll', harakat);
      document.removeEventListener('visibilitychange', yop);
    };
  }, [kirgan]);
  return null;
}
