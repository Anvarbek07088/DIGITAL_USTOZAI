'use client';
import { useSyncExternalStore } from 'react';
import { yoz } from '@/lib/faoliyat';
import { BOSHOB, ol, qoy, useOmbor } from '@/lib/ombor';
import { useSayt } from '@/lib/sayt';
import type { Kitob } from '@/lib/tur';
import { som, tgXabar } from '@/lib/yordam';
import { Belgi } from './belgi';
import { xabar } from './oyna';
import { kirishKerak, useKirgan } from './talab';
import { HTugma, Tashqi, Tugma, tugma } from './ui';
type Sv = Record<string, number>;
let O = false;
const tk = new Set<() => void>();
export const savatOch = (o: boolean) => {
  O = o;
  tk.forEach((f) => f());
};
export const useSavat = () => useOmbor<Sv>('cart', BOSHOB);
export function qosh(b: Kitob, n = 1) {
  if (n > 0 && !kirishKerak('savat')) return;
  const c = { ...ol<Sv>('cart', BOSHOB) };
  if (n > 0 && b.format === 'PDF' && c[b.id]) return savatOch(true);
  c[b.id] = (c[b.id] ?? 0) + n;
  if (c[b.id] <= 0) delete c[b.id];
  qoy('cart', c);
  yoz(`${n > 0 ? 'Savatga qo‘shdi' : 'Savatdan oldi'}: ${b.nom}`);
  xabar(n > 0 ? 'Savatga qo‘shildi' : 'Savat yangilandi');
}
export function Savat() {
  const kirgan = useKirgan();
  const ochiq = useSyncExternalStore(
      (f) => {
        tk.add(f);
        return () => {
          tk.delete(f);
        };
      },
      () => O,
      () => false,
    ),
    c = useSavat(),
    s = useSayt();
  if (!ochiq) return null;
  const L = s.kitoblar.filter((b) => c[b.id] > 0),
    asl = L.reduce((a, b) => a + b.narx * c[b.id], 0),
    jami = L.reduce((a, b) => a + s.yangiNarx(b.narx) * c[b.id], 0);
  const matn =
    'Assalomu alaykum! Saytdan buyurtma:\n' +
    L.map((b, i) => `${i + 1}. ${b.nom}${c[b.id] > 1 ? ' × ' + c[b.id] : ''}`).join('\n') +
    '\n' +
    (s.foiz ? `Chegirma ${s.foiz}%: −${som(asl - jami)}\n` : '') +
    'Jami: ' +
    som(jami);
  const kv = 'grid size-10 place-items-center rounded-lg text-sar hover:bg-och';
  return (
    <div
      className="fixed inset-0 z-[80] bg-[rgb(8_14_36/.6)]"
      onClick={(e) => {
        if (e.target === e.currentTarget) savatOch(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') savatOch(false);
      }}
    >
      <aside role="dialog" aria-label="Savat" className="ml-auto flex h-full w-[min(430px,100%)] flex-col bg-fon p-5 dark:bg-karta sm:p-7">
        <div className="flex items-center justify-between">
          <h2>Savat</h2>
          <button type="button" autoFocus aria-label="Yopish" className={kv} onClick={() => savatOch(false)}>
            <Belgi n="yop" />
          </button>
        </div>
        <div className="flex-1 overflow-auto">
          {L.length ? (
            L.map((b) => (
              <div key={b.id} className="flex items-center gap-3 border-b border-chiz py-3">
                <span className="flex-1">
                  <b className="text-sar">{b.nom}</b>
                  <br />
                  {som(s.yangiNarx(b.narx))}
                </span>
                {b.format === 'PDF' ? (
                  <button type="button" aria-label={`${b.nom}: savatdan olish`} className={kv} onClick={() => qosh(b, -c[b.id])}>
                    <Belgi n="yop" />
                  </button>
                ) : (
                  <span className="flex items-center">
                    <button type="button" aria-label="Kamaytirish" className={kv} onClick={() => qosh(b, -1)}>
                      −
                    </button>
                    <b>{c[b.id]}</b>
                    <button type="button" aria-label="Ko‘paytirish" className={kv} onClick={() => qosh(b)}>
                      +
                    </button>
                  </span>
                )}
              </div>
            ))
          ) : (
            <>
              <p className="my-4 text-sust">Savat bo‘sh.</p>
              <HTugma href="/kitoblar" onClick={() => savatOch(false)}>
                Kitoblarni ko‘rish
              </HTugma>
            </>
          )}
        </div>
        {L.length > 0 && (
          <div className="pt-4">
            {s.foiz > 0 && (
              <>
                <p className="flex justify-between">
                  <span>Narxi</span>
                  <s className="text-sust">{som(asl)}</s>
                </p>
                <p className="flex justify-between">
                  <span>Chegirma {s.foiz}%</span>
                  <span className="font-semibold text-yashil">−{som(asl - jami)}</span>
                </p>
              </>
            )}
            <p className="mb-4 mt-2 flex items-baseline justify-between border-t border-chiz pt-3">
              <span>Jami</span>
              <b className="font-serif text-[1.6rem] text-sar">{som(jami)}</b>
            </p>
            {kirgan ? (
              <Tashqi
                amal={`Buyurtma berishga o‘tdi: ${L.map((b) => b.nom).join(', ')}. Jami ${som(jami)}`}
                href={tgXabar(s.admin, matn)}
                className={tugma('asosiy', false, 'w-full')}
              >
                Telegramda buyurtma berish
              </Tashqi>
            ) : (
              <Tugma
                className="w-full"
                onClick={() => {
                  savatOch(false);
                  kirishKerak('savat');
                }}
              >
                Telegramda buyurtma berish
              </Tugma>
            )}
            <p className="mt-2.5 text-[.94rem] text-sust">
              Admin bilan chat ochiladi, buyurtma matni tayyor turadi. Faqat “Yuborish”ni bosasiz.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
