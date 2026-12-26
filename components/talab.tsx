'use client';
// Test, darslik yuklash va savat faqat hisobga kirganlar uchun. Kirmagan odamga shu oyna chiqadi.
import { useSyncExternalStore } from 'react';
import { ol, useOmbor } from '@/lib/ombor';
import { Oyna, Yopish } from './oyna';
import { HTugma } from './ui';
export type Ish = 'test' | 'darslik' | 'savat' | 'kod' | 'sovga';
const MATN: Record<Ish, [string, string]> = {
  kod: ['Kodni yoqish uchun hisob oching', 'Maxsus kod hisobingizga biriktiriladi. Keyin 86+ testlarini istalgan qurilmangizda yechasiz.'],
  sovga: ['Raqam olish uchun hisob oching', 'Raqam hisobingizga biriktiriladi va yo‘qolmaydi. Yutsangiz, shu hisob orqali bilamiz.'],
  test: ['Test yechish uchun hisob oching', 'Natijangiz saqlanadi, xatolaringiz daftarga yoziladi va qaysi mavzu sustligi ko‘rinadi.'],
  darslik: ['Darslikni olish uchun hisob oching', 'Barcha darsliklar bepul. Kerakli kitoblarni saqlab, keyin tez topasiz.'],
  savat: ['Kitob buyurtma qilish uchun hisob oching', 'Hisobga kirgach, kitobni savatga qo‘shib, buyurtmani Telegram orqali yuborasiz.'],
};
let I: Ish | null = null;
const tk = new Set<() => void>();
const qoyI = (i: Ish | null) => {
  I = i;
  tk.forEach((f) => f());
};
/** Kirgan bo'lsa true. Aks holda taklif oynasini ochadi va false qaytaradi. */
export function kirishKerak(i: Ish) {
  if (ol('kirgan', false)) return true;
  try {
    sessionStorage.setItem('qayt', location.pathname + location.search);
  } catch {
    /* yopiq xotira */
  }
  qoyI(i);
  return false;
}
export const useKirgan = () => useOmbor('kirgan', false);
/** Kirgandan keyin odam to'xtagan sahifasiga qaytadi */
export function qaytManzil() {
  try {
    const q = sessionStorage.getItem('qayt') ?? '';
    sessionStorage.removeItem('qayt');
    if (/^\/(?![/\\])/.test(q)) return q;
  } catch {
    /* yopiq xotira */
  }
  return '/kabinet';
}
export function TalabOyna() {
  const i = useSyncExternalStore(
      (f) => {
        tk.add(f);
        return () => {
          tk.delete(f);
        };
      },
      () => I,
      () => null,
    ),
    yop = () => qoyI(null);
  return (
    <Oyna ochiq={!!i} yop={yop}>
      {i && (
        <>
          <h2 className="pr-8">{MATN[i][0]}</h2>
          <p className="mt-2.5 text-sust">{MATN[i][1]}</p>
          <p className="mt-2 text-sust">Ro‘yxatdan o‘tish bepul: Gmail va parol yetarli.</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <HTugma href="/royxatdan-otish" onClick={yop}>
              Hisob ochish
            </HTugma>
            <HTugma tur="chiziq" href="/kirish" onClick={yop}>
              Hisobim bor, kirish
            </HTugma>
          </div>
          <Yopish yop={yop} />
        </>
      )}
    </Oyna>
  );
}
