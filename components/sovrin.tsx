'use client';
// Bosh sahifadagi sovg'a o'yini kartasi
import { useEffect, useRef, useState } from 'react';
import { useHisob } from '@/lib/hisob';
import { useMijoz } from '@/lib/ombor';
import { JAMI, raqamOl, SOVGALAR, SOVRIN_ADMIN, TASALLI, TUGASH, useNatija, useRaqam, VAQT } from '@/lib/sovrin';
import { bugun, tgXabar } from '@/lib/yordam';
import { xabar } from './oyna';
import { kirishKerak, useKirgan } from './talab';
import { KunSavoli } from './testlar';
import { HTugma, Tashqi, tugma } from './ui';
export function BoshKarta() {
  const mijoz = useMijoz();
  return mijoz && Date.now() > TUGASH ? <KunSavoli /> : <Sovrin />;
}
const qachon = () => {
  const f = Math.floor((VAQT + 5 * 36e5) / 864e5) - bugun();
  return f === 1 ? 'ertaga' : f === 0 ? 'bugun' : '27-dekabr kuni';
};
/** Aylanayotgan raqam: to'xtaganda chapdan o'ngga bittalab qotadi */
export function Aylanma({ n, aylan, katta }: { n: string; aylan: boolean; katta?: boolean }) {
  const [x, sx] = useState('0000'),
    [qot, sq] = useState(4),
    edi = useRef(false);
  useEffect(() => {
    if (aylan) edi.current = true;
    // Tayyor raqam aylanmasdan chiqadi, animatsiya faqat yangi tanlanganda
    if (!edi.current || (!aylan && !n)) return;
    if (!aylan) edi.current = false;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    let q = 0;
    const t0 = Date.now(),
      t = setInterval(() => {
        q = aylan ? 0 : Math.min(4, Math.floor((Date.now() - t0) / 260));
        sq(q);
        sx(Array.from({ length: 4 }, () => Math.floor(Math.random() * 10)).join(''));
        if (q === 4) clearInterval(t);
      }, 60);
    return () => {
      clearInterval(t);
      sq(4);
    };
  }, [aylan, n]);
  return (
    <span aria-label={aylan || !n ? undefined : n} className={`inline-flex ${katta ? 'gap-2 sm:gap-4' : 'gap-1.5'}`}>
      {[0, 1, 2, 3].map((i) => (
        <b
          key={i}
          aria-hidden
          className={`grid place-items-center rounded-lg bg-white font-serif font-semibold tabular-nums text-[#0a2e33] ${katta ? 'h-[clamp(84px,17vw,190px)] w-[clamp(62px,13vw,146px)] text-[clamp(3.4rem,11vw,8rem)]' : 'h-[50px] w-[38px] text-[1.9rem] sm:h-[58px] sm:w-[46px] sm:text-[2.2rem]'}`}
        >
          {!aylan && !n ? '?' : !aylan && i < qot ? n[i] : x[i]}
        </b>
      ))}
    </span>
  );
}
/** G'olibga sovg'asi, qolgan qatnashchiga chegirma va kimga yozish kerakligi */
function Xabarnoma({ r, s, email }: { r: string; s?: number; email: string }) {
  const v = s === undefined ? undefined : SOVGALAR[s];
  if (v) {
    const a = SOVRIN_ADMIN[v.kim];
    return (
      <>
        <p className="font-serif text-[1.35rem] font-semibold leading-snug">🎉 Tabriklaymiz, siz yutdingiz!</p>
        <p className="mt-2.5 flex items-center gap-3 rounded-xl bg-white px-4 py-3 font-semibold leading-snug text-[#0a2e33]">
          <span aria-hidden className="text-[1.6rem] leading-none">
            {v.belgi}
          </span>
          {v.nom}
        </p>
        <p className="mt-3">
          Sovg‘ani olish uchun <b className="font-semibold">@{a}</b> ga yozing, raqamingizni ayting.
        </p>
        <Tashqi
          className={tugma('toq', false, 'mt-3 w-full')}
          amal="Sovg‘ani olish uchun adminga yozdi"
          href={tgXabar(a, `Assalomu alaykum! Sovg‘a o‘yinida yutdim.\nRaqamim: ${r}\nSovg‘am: ${v.nom}\nGmail: ${email}`)}
        >
          Sovg‘ani olish
        </Tashqi>
      </>
    );
  }
  const matn = `Assalomu alaykum! Sovg‘a o‘yinida qatnashib, ${TASALLI}% chegirma yutdim.\nRaqamim: ${r}\nGmail: ${email}\nChegirmani shunga ishlatmoqchiman: `;
  return (
    <>
      <p className="font-serif text-[1.35rem] font-semibold leading-snug">🎁 Siz {TASALLI}% chegirma yutdingiz!</p>
      <p className="mt-1.5">
        Bu safar raqamingizga asosiy sovg‘a chiqmadi. Qatnashganingiz uchun istagan bitta mahsulot yoki kursingizga {TASALLI}% chegirma beramiz. Olish uchun
        adminga yozing:
      </p>
      <div className="mt-3 grid gap-2.5">
        {(
          [
            ['att', 'Attestatsiya va kitoblar'],
            ['ic3', 'IC3 GS6'],
          ] as const
        ).map(([k, t]) => (
          <Tashqi key={k} className={tugma('toq', false, 'w-full flex-col !gap-0.5')} amal={`${TASALLI}% chegirma uchun adminga yozdi: ${t}`} href={tgXabar(SOVRIN_ADMIN[k], matn)}>
            {t}
            <span className="text-[.9rem] font-normal">@{SOVRIN_ADMIN[k]}</span>
          </Tashqi>
        ))}
      </div>
    </>
  );
}
/** Kabinetdagi natija: bosh sahifadagi karta olib tashlangandan keyin ham turadi */
export function SovrinKabinet() {
  const h = useHisob(),
    r = useRaqam(),
    N = useNatija(),
    s = r ? N.g.find((x) => x[1] === r)?.[0] : undefined;
  if (!r || h.admin || Date.now() < VAQT || (s === undefined && !N.tugadi)) return null;
  return (
    <section className="mb-6 max-w-[620px] rounded-2xl bg-sariq p-5 text-[#2b0a05] sm:p-6">
      <p className="mb-2 text-[.95rem]">
        Yangi yil sovg‘alari, raqamingiz: <b className="font-semibold tabular-nums">{r}</b>
      </p>
      <Xabarnoma r={r} s={s} email={h.email ?? ''} />
    </section>
  );
}
function Sovrin() {
  const h = useHisob(),
    mijoz = useMijoz(),
    kirgan = useKirgan(),
    r = useRaqam(),
    N = useNatija(),
    [, yan] = useState(0),
    [b, sb] = useState(false);
  useEffect(() => {
    const t = setInterval(() => yan((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const l = mijoz ? Math.max(0, Math.ceil((VAQT - Date.now()) / 1000)) : 1,
    kutish = l > 0,
    g = kutish ? [] : N.g,
    yutuq = r ? g.find((x) => x[1] === r) : undefined;
  const olish = async () => {
    if (!kirishKerak('sovga') || !h.uid) return;
    sb(true);
    try {
      const [n] = await Promise.all([raqamOl(h.uid, h.ism ?? '', h.email ?? ''), new Promise((o) => setTimeout(o, 900))]);
      xabar(`Raqamingiz: ${n}. Hisobingizga saqlandi`);
    } catch (e) {
      xabar((e as Error).message);
    }
    sb(false);
  };
  const S = [
    [Math.floor(l / 3600), 'soat'],
    [Math.floor(l / 60) % 60, 'daqiqa'],
    [l % 60, 'soniya'],
  ] as const;
  return (
    <section className="overflow-hidden rounded-2xl bg-karta shadow-[0_18px_44px_-26px_rgb(10_46_51/.55)]">
      <div className="bg-sariq px-5 pb-5 pt-5 text-[#2b0a05] sm:px-6">
        <h2 className="!text-[1.35rem] !text-[#2b0a05]">
          {kutish
            ? `Sovg‘alar ${mijoz ? qachon() : '27-dekabr kuni'} 18:00 da aniqlanadi`
            : N.tugadi
              ? 'Sovg‘a egalari aniqlandi'
              : 'Sovg‘a egalari hozir aniqlanmoqda'}
        </h2>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-4">
          <div>
            <p className="mb-1.5 text-[.95rem] text-[#2b0a05]">Sizning raqamingiz</p>
            <Aylanma n={mijoz ? (r ?? '') : ''} aylan={b} />
          </div>
          {kutish && (
            <p role="timer" className="flex gap-2.5 tabular-nums sm:gap-4">
              {S.map(([n, t]) => (
                <span key={t} className="text-center text-[.9rem] text-[#2b0a05]">
                  <b className="block min-w-[2ch] font-serif text-[1.35rem] sm:text-[1.5rem] font-semibold leading-tight">
                    {mijoz ? String(n).padStart(2, '0') : '00'}
                  </b>
                  {t}
                </span>
              ))}
            </p>
          )}
        </div>
        {mijoz && r ? (
          !kutish && (yutuq || (N.tugadi && !h.admin)) ? (
            <div className="mt-4">
              <Xabarnoma r={r} s={yutuq?.[0]} email={h.email ?? ''} />
            </div>
          ) : (
            <p className="mt-4">
              {h.admin
                ? 'Siz adminsiz: raqamingiz sinov uchun, o‘yinda qatnashmaydi.'
                : 'Raqam hisobingizga saqlandi, istalgan qurilmada shu yerda ko‘rinadi.'}
            </p>
          )
        ) : kutish ? (
          <>
            <button
              type="button"
              disabled={b || (kirgan && r === undefined)}
              onClick={() => void olish()}
              className={tugma('toq', false, 'mt-5 w-full')}
            >
              {b ? 'Raqam tanlanmoqda…' : 'Tasodifiy raqam olish'}
            </button>
            <p className="mt-2.5 text-[.95rem]">Har bir hisobga bitta raqam beriladi. Qatnashish bepul.</p>
          </>
        ) : h.holat === 'mehmon' ? (
          <>
            <p className="mt-4">Raqam olgan bo‘lsangiz, natijangizni ko‘rish uchun hisobingizga kiring.</p>
            <HTugma tur="toq" href="/kirish" className="mt-4 w-full">
              Natijamni ko‘rish
            </HTugma>
          </>
        ) : (
          mijoz && r === '' && <p className="mt-4">Raqam olish 18:00 da tugadi.</p>
        )}
      </div>
      <details className="group px-5 sm:px-6">
        <summary className="flex min-h-14 items-center justify-between gap-3 font-serif text-[1.08rem] font-semibold text-sar">
          {g.length ? 'G‘olib raqamlar' : `${JAMI} ta sovg‘a ro‘yxati`}
          <span aria-hidden className="mr-1 size-2.5 -translate-y-0.5 rotate-45 border-b-2 border-r-2 border-sar transition-transform group-open:translate-y-0.5 group-open:rotate-[225deg]" />
        </summary>
        <ul className="pb-4 text-[.97rem]">
          {SOVGALAR.map((s, i) => {
            const G = g.filter((x) => x[0] === i);
            return (
              <li key={s.nom} className="flex gap-3 border-b border-chiz py-2 last:border-0 last:pb-0">
                <span aria-hidden className="text-[1.25rem] leading-snug">
                  {s.belgi}
                </span>
                <span>
                  <b className="text-sar">{s.soni} kishiga:</b> {s.nom}
                  {G.length > 0 && (
                    <span className="mt-1.5 flex flex-wrap gap-1.5">
                      {G.map(([, n]) => (
                        <b
                          key={n}
                          className={`rounded-md px-2 py-0.5 font-semibold tabular-nums ${n === r ? 'bg-sariq text-[#2b0a05]' : 'bg-och text-sar'}`}
                        >
                          {n}
                        </b>
                      ))}
                    </span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </details>
    </section>
  );
}
