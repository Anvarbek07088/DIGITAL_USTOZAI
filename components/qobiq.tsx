'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { HAMMA, MENYU } from '@/lib/menyu';
import { hisobTekshir, useHisob } from '@/lib/hisob';
import { qoy, useMijoz, useOmbor } from '@/lib/ombor';
import { useSayt } from '@/lib/sayt';
import type { Test } from '@/lib/tur';
import { KANAL, KANAL2, YOUTUBE } from '@/lib/yordam';
import { Belgi, Logo } from './belgi';
import { Xabarlar } from './oyna';
import { Qidiruv, qidiruvOch } from './qidiruv';
import { Kuzat } from './kuzat';
import { TalabOyna, useKirgan } from './talab';
import { Savat, savatOch, useSavat } from './savat';
import { Havola, Tashqi, tugma } from './ui';
const IB = 'relative grid size-9 shrink-0 place-items-center rounded-full sm:size-10 text-white transition-colors hover:bg-white/15';
export const rejim = () => {
  const d = document.documentElement,
    t = d.dataset.theme === 'dark' ? 'light' : 'dark';
  d.dataset.theme = t;
  qoy('mavzu_rang', t);
};
export function Qobiq({ children }: { children: ReactNode }) {
  const bor = useKirgan();
  const yol = usePathname(),
    [m, sm] = useState(false),
    h = useHisob(),
    s = useSayt(),
    c = useSavat(),
    mijoz = useMijoz(),
    T = useOmbor<Test | null>('test', null);
  const imtihon = yol === '/testlar' && !!T && bor,
    n = Object.values(c).reduce((a, b) => a + b, 0),
    fest = mijoz && document.documentElement.classList.contains('fest'),
    kirgan = h.holat === 'kirgan';
  useEffect(hisobTekshir, []);
  useEffect(() => {
    document.body.style.overflow = m ? 'hidden' : '';
  }, [m]);
  const joriy = (x: string) => (x === '/' ? yol === '/' : yol === x || yol.startsWith(x + '/'));
  const tepa = s.xabar || (s.foiz ? `Barcha kitoblar ${s.foiz}% arzon. ${s.muddat}` : '');
  return (
    <>
      {!imtihon && !yol.startsWith('/admin') && tepa && (
        <Havola
          href={s.xabar ? '/' : '/kitoblar'}
          className="block bg-[#fff1d2] px-4 py-1.5 text-center text-[.9rem] font-medium text-[#4a3204] hover:underline fest:bg-[#c4211a] fest:text-white dark:bg-[#3a2e12] dark:text-[#ffe2a0] fest:dark:bg-[#c4211a] fest:dark:text-white"
        >
          {fest && 'Yangi yilingiz muborak! '}
          {tepa}
        </Havola>
      )}
      <header className="sticky top-0 z-50 bg-[#1f3fa6] pt-[env(safe-area-inset-top,0)] text-white shadow-[0_6px_20px_-12px_rgb(10_20_60/.7)] dark:bg-[#1a2b63]">
        <div className="ich flex h-[68px] items-center gap-0.5">
          <Havola
            href="/"
            onClick={() => sm(false)}
            aria-label="Digital Ustoz, bosh sahifa"
            className="mr-auto flex items-center gap-2 whitespace-nowrap sm:gap-3"
          >
            <Logo className="size-8 min-[400px]:size-9 sm:size-[42px]" />
            <span>
              <b className="block font-serif text-[1.08rem] font-semibold leading-[1.1] min-[400px]:text-[1.2rem] tracking-tight sm:text-[1.4rem]">Digital Ustoz</b>
              <span className="block text-[.66rem] leading-tight text-[#cdd8fb] min-[400px]:text-[.72rem] sm:text-[.8rem]">Informatika platformasi</span>
            </span>
          </Havola>
          <nav aria-label="Asosiy menyu" className="mr-1 hidden xl:mr-2 xl:gap-0.5 lg:flex">
            {MENYU.map(([x, t]) => (
              <Havola
                key={x}
                href={x}
                aria-current={joriy(x) ? 'page' : undefined}
                className="whitespace-nowrap rounded-full px-2 py-2 text-[.95rem] font-medium text-[#e8eeff] transition-colors hover:bg-white/12 hover:text-white aria-[current]:bg-white aria-[current]:font-semibold aria-[current]:text-[#1f3fa6] xl:px-3.5 xl:text-[1em]"
              >
                {t}
              </Havola>
            ))}
          </nav>
          <button type="button" className={IB} title="Qidirish (Ctrl+K)" aria-label="Qidirish" onClick={() => qidiruvOch(true)}>
            <Belgi n="qidir" />
          </button>
          <button type="button" className={IB + ' max-sm:hidden'} title="Tungi rejim" aria-label="Tungi rejim" onClick={rejim}>
            <Belgi n="oy" />
          </button>
          <button type="button" className={IB} title="Savat" aria-label={`Savat, ${n} ta kitob`} onClick={() => savatOch(true)}>
            <Belgi n="savat" />
            {n > 0 && (
              <span className="absolute right-0 top-0.5 min-w-[18px] rounded-full bg-[#ffc857] px-1 text-center text-[.7rem] font-bold leading-[18px] text-[#1b2140]">
                {n}
              </span>
            )}
          </button>
          {kirgan ? (
            <Havola
              href="/kabinet"
              title={h.ism}
              aria-label="Shaxsiy kabinet"
              className="ml-1 grid size-9 shrink-0 place-items-center rounded-full bg-[#ffc857] text-[1.05rem] font-bold uppercase text-[#1b2140] transition-colors hover:bg-white"
            >
              {h.ism?.[0]}
            </Havola>
          ) : (
            <Havola href="/kirish" className={tugma('sariq', true, 'ml-1 whitespace-nowrap !rounded-full max-sm:!px-3 sm:ml-1.5')}>
              Kirish
            </Havola>
          )}
          <button type="button" className={IB + ' lg:hidden'} aria-label="Menyu" aria-expanded={m} onClick={() => sm(!m)}>
            <Belgi n={m ? 'yop' : 'menu'} />
          </button>
        </div>
      </header>
      {m && (
        <div className="fixed inset-0 z-[49] overflow-auto bg-fon px-6 pb-24 pt-24 lg:hidden">
          {[...HAMMA, ...(h.admin ? [['/admin', 'Admin panel'] as const] : [])].map(([x, t]) => (
            <Havola
              key={x}
              href={x}
              onClick={() => sm(false)}
              aria-current={joriy(x) ? 'page' : undefined}
              className="block border-b border-chiz py-2.5 font-serif text-[1.12rem] font-semibold text-sar aria-[current]:text-yashil"
            >
              {t}
            </Havola>
          ))}
          <button
            type="button"
            className="block w-full py-2.5 text-left font-serif text-[1.12rem] font-semibold text-sar"
            onClick={() => {
              rejim();
              sm(false);
            }}
          >
            Tungi rejim
          </button>
        </div>
      )}
      <main id="app">{children}</main>
      {!imtihon && !yol.startsWith('/admin') && <Pastki />}
      {!imtihon && !m && (
        <nav
          aria-label="Tezkor menyu"
          className="fixed inset-x-0 bottom-0 z-[48] hidden grid-cols-5 border-t border-chiz bg-fon px-1 pb-[calc(4px+env(safe-area-inset-bottom,0px))] pt-1 max-sm:pointer-coarse:grid"
        >
          {[
            ['/', 'Bosh', 'uy'],
            ['/testlar', 'Testlar', 'test'],
            ['/darsliklar', 'Darslik', 'kitob'],
            ['/kitoblar', 'Kitoblar', 'savat'],
            ['/kabinet', 'Kabinet', 'odam'],
          ].map(([x, t, i]) => (
            <Havola
              key={x}
              href={x}
              aria-current={joriy(x) ? 'page' : undefined}
              className="grid justify-items-center gap-px py-1 text-[.78rem] font-semibold text-sust aria-[current]:text-yashil"
            >
              <Belgi n={i} />
              {t}
            </Havola>
          ))}
        </nav>
      )}
      <Savat />
      <Qidiruv />
      <Xabarlar />
      <TalabOyna />
      <Kuzat />
    </>
  );
}
function Pastki() {
  const u = (t: string, L: readonly (readonly [string, string])[]) => (
    <div>
      <b className="mb-1.5 block font-medium text-[#b6bcc8]">{t}</b>
      {L.map(([h, n]) =>
        h.startsWith('/') ? (
          <Havola key={h} href={h} className="block py-1 hover:underline">
            {n}
          </Havola>
        ) : (
          <Tashqi key={h} href={h} className="block py-1 hover:underline">
            {n}
          </Tashqi>
        ),
      )}
    </div>
  );
  return (
    <footer className="bg-[#191b21] pb-6 pt-10 text-white max-sm:pointer-coarse:pb-24 dark:bg-[#0e1013]">
      <div className="ich">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-[2fr_1fr_1fr_1.3fr]">
          <div className="max-sm:col-span-2">
            <span className="flex items-center gap-2.5 font-serif text-[1.35rem] font-semibold">
              <Logo />
              Digital Ustoz
            </span>
            <p className="mt-3 max-w-[34ch] text-[#b6bcc8]">
              Attestatsiya, IC3 GS6, darsliklar va testlar bir joyda. Sertifikat sari birgalikda!
            </p>
          </div>
          {u('O‘rganish', [
            ['/attestatsiya', 'Attestatsiya'],
            ['/ic3-gs6', 'IC3 kurslari'],
            ['/testlar', 'Testlar'],
            ['/tayyorgarlik-rejasi', 'Tayyorgarlik rejasi'],
          ])}
          {u('Manbalar', [
            ['/darsliklar', 'Darsliklar'],
            ['/kitoblar', 'Kitoblar'],
            ['/asboblar', 'Masala yechish'],
            ['/ic3-gs6/lugat', 'IC3 lug‘ati'],
          ])}
          {u('Aloqa', [
            [KANAL, 'Asosiy Telegram kanal'],
            [KANAL2, 'Attestatsiya kanali'],
            [YOUTUBE, 'YouTube kanal'],
            ['/aloqa', 'Savol berish'],
            ['/muallif', 'Muallif'],
            ['/maxfiylik', 'Maxfiylik'],
          ])}
        </div>
        <p className="mt-7 border-t border-white/20 pt-4 text-[.93rem] text-[#b6bcc8]">
          © 2026 Digital Ustoz Informatika, Anvarbek Toshmamatov
        </p>
      </div>
    </footer>
  );
}
