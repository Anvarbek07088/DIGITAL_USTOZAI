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
          className="block bg-sariq px-4 py-1.5 text-center text-[.94rem] font-medium text-[#2b0a05] hover:underline"
        >
          {fest && 'Yangi yilingiz muborak! '}
          {tepa}
        </Havola>
      )}
      <header className="sticky top-0 z-50 bg-[#0d5b46] pt-[env(safe-area-inset-top,0)] text-white shadow-[0_6px_20px_-12px_rgb(4_40_26/.7)] dark:bg-[#0a4a3a]">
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
              <span className="hidden text-[.82rem] leading-tight text-[#dcf4f8] min-[375px]:block sm:text-[.84rem]">Informatika platformasi</span>
            </span>
          </Havola>
          <nav aria-label="Asosiy menyu" className="mr-1 hidden xl:mr-2 xl:gap-0.5 lg:flex">
            {MENYU.map(([x, t]) => (
              <Havola
                key={x}
                href={x}
                aria-current={joriy(x) ? 'page' : undefined}
                className="whitespace-nowrap rounded-full px-2 py-2 text-[.95rem] font-medium text-white transition-colors hover:bg-white/12 hover:text-white aria-[current]:bg-white aria-[current]:font-semibold aria-[current]:text-[#0d5b46] xl:px-3.5 xl:text-[1em]"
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
              <span className="absolute right-0 top-0.5 min-w-[18px] rounded-full bg-sariq px-1 text-center text-[.82rem] font-bold leading-[18px] text-[#2b0a05]">
                {n}
              </span>
            )}
          </button>
          {kirgan ? (
            <Havola
              href="/kabinet"
              title={h.ism}
              aria-label="Shaxsiy kabinet"
              className="ml-1 grid size-9 shrink-0 place-items-center rounded-full bg-white text-[1.05rem] font-bold uppercase text-[#0d5b46] transition-colors hover:bg-[#dcf4f8]"
            >
              {h.ism?.[0]}
            </Havola>
          ) : (
            <Havola href="/kirish" className={tugma('oq', true, 'ml-1 !border-white !bg-white !text-[#0d5b46] hover:!bg-[#dcf4f8] whitespace-nowrap !rounded-full max-sm:!px-3 sm:ml-1.5')}>
              Kirish
            </Havola>
          )}
          <button type="button" className={IB + ' lg:hidden'} aria-label="Menyu" aria-expanded={m} onClick={() => sm(!m)}>
            <Belgi n={m ? 'yop' : 'menu'} />
          </button>
        </div>
      </header>
      {m && (
        <div className="fixed inset-0 z-[49] grid content-start grid-cols-2 gap-2.5 overflow-auto bg-fon px-4 pb-28 pt-28 lg:hidden">
          {[...HAMMA, ...(h.admin ? [['/admin', 'Admin panel'] as const] : [])].map(([x, t]) => (
            <Havola
              key={x}
              href={x}
              onClick={() => sm(false)}
              aria-current={joriy(x) ? 'page' : undefined}
              className="flex min-h-14 items-center rounded-xl bg-karta px-4 py-2 font-semibold leading-snug text-sar aria-[current]:bg-asos aria-[current]:text-white"
            >
              {t}
            </Havola>
          ))}
          <button
            type="button"
            className="flex min-h-14 items-center gap-2.5 rounded-xl border-[1.5px] border-chiq px-4 py-2 text-left font-semibold leading-snug text-sar"
            onClick={() => {
              rejim();
              sm(false);
            }}
          >
            <Belgi n="oy" />
            <span className="dark:hidden">Tungi rejim</span>
            <span className="hidden dark:inline">Yorug‘ rejim</span>
          </button>
        </div>
      )}
      <main id="app">{children}</main>
      {!imtihon && !yol.startsWith('/admin') && <Pastki />}
      {!imtihon && !m && (
        <nav
          aria-label="Tezkor menyu"
          className="fixed inset-x-0 bottom-0 z-[48] hidden grid-cols-[1.35fr_.8fr_1fr_1fr_1.1fr] border-t border-chiz bg-karta px-1 pb-[calc(4px+env(safe-area-inset-bottom,0px))] pt-1 max-sm:pointer-coarse:grid"
        >
          {[
            ['/attestatsiya', 'Attestatsiya', 'qalpoq'],
            ['/ic3-gs6', 'IC3', 'nishon'],
            ['/testlar', 'Testlar', 'test'],
            ['/darsliklar', 'Darslik', 'kitob'],
            ['/kitoblar', 'Kitoblar', 'javon'],
          ].map(([x, t, i]) => (
            <Havola
              key={x}
              href={x}
              aria-current={joriy(x) ? 'page' : undefined}
              className="grid justify-items-center gap-px whitespace-nowrap py-1 text-[.82rem] font-semibold text-sust aria-[current]:text-asosm"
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
  const u = (t: string, L: readonly (readonly [string, string])[], keng?: boolean) => (
    <div className={keng ? 'max-sm:col-span-2 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6' : ''}>
      <b className="mb-1 block font-medium max-sm:col-span-2 text-[#c3e2da]">{t}</b>
      {L.map(([h, n]) =>
        h.startsWith('/') ? (
          <Havola key={h} href={h} className="block py-2 leading-snug hover:underline sm:py-1">
            {n}
          </Havola>
        ) : (
          <Tashqi key={h} href={h} className="block py-2 leading-snug hover:underline sm:py-1">
            {n}
          </Tashqi>
        ),
      )}
    </div>
  );
  return (
    <footer className="bg-[#083b2e] pb-6 pt-8 text-white max-sm:pointer-coarse:pb-24 sm:pt-10 dark:bg-[#041114]">
      <div className="ich">
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:gap-8 sm:grid-cols-[2fr_1fr_1fr_1.3fr]">
          <div className="max-sm:col-span-2">
            <span className="flex items-center gap-2.5 font-serif text-[1.35rem] font-semibold">
              <Logo />
              Digital Ustoz
            </span>
            <p className="mt-3 max-w-[34ch] text-[#c3e2da] max-sm:hidden">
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
          ], true)}
        </div>
        <p className="mt-5 border-t border-white/20 pt-4 text-[.95rem] text-[#c3e2da]">
          © 2026 Digital Ustoz Informatika, Anvarbek Toshmamatov
        </p>
      </div>
    </footer>
  );
}
