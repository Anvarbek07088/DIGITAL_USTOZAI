'use client';
import { useState } from 'react';
import { useHisob } from '@/lib/hisob';
import { BOLIM86, IMTIHON86, JAMI86, MAVZU86, YOL86, type Bolim86 } from '@/lib/kitob86';
import { BOSHOB, useOmbor } from '@/lib/ombor';
import { hisob86, kodYoq, RuxsatYoq, savol86, useRuxsat, type Holat86, type Tur86 } from '@/lib/pullik';
import { useSayt } from '@/lib/sayt';
import { useTestBoshla } from '@/lib/test';
import { som, tgXabar } from '@/lib/yordam';
import { Muqova } from './muqova';
import { Oyna, xabar, Yopish } from './oyna';
import { kirishKerak } from './talab';
import { Bolim, HTugma, Savollar, Tashqi, tugma } from './ui';
const TUN = 'bg-tun text-[#dbe3f8]';
const jamiHisob = (h: Holat86) =>
  BOLIM86.reduce(
    (a, b) => {
      const x = hisob86(h, b.id);
      return { ok: a.ok + x.ok, yechgan: a.yechgan + x.yechgan };
    },
    { ok: 0, yechgan: 0 },
  );
function useSotib() {
  const s = useSayt(),
    h = useHisob();
  return {
    narx: s.narx.test86,
    havola: tgXabar(
      s.admin,
      `Assalomu alaykum! “Informatika 86+” testlari uchun maxsus kod olmoqchiman (${som(s.narx.test86)}).${h.email ? ` Saytdagi Gmail: ${h.email}` : ''}`,
    ),
  };
}
export function KodForma({ och }: { och?: () => void }) {
  const h = useHisob(),
    [k, sk] = useState(''),
    [x, sx] = useState(''),
    [b, sb] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        sx('');
        if (!kirishKerak('kod')) return;
        if (h.holat !== 'kirgan') return sx('Hisobingiz tekshirilmoqda. Bir necha soniyadan keyin qayta bosing.');
        sb(true);
        void kodYoq(k, h.uid!, h.email!)
          .then(() => {
            xabar('86+ testlari ochildi');
            och?.();
            scrollTo(0, 0);
          })
          .catch((q: Error) => sx(q.message))
          .finally(() => sb(false));
      }}
    >
      <label className="block font-semibold text-sar" htmlFor="kod86">
        Maxsus kod
      </label>
      <div className="mt-1.5 flex flex-wrap gap-2.5">
        <input
          id="kod86"
          className="maydon min-w-0 flex-[1_1_200px] uppercase tracking-wide placeholder:normal-case"
          placeholder="86-XXXXX-XXXXX"
          autoComplete="off"
          spellCheck={false}
          required
          maxLength={24}
          value={k}
          onChange={(e) => sk(e.target.value)}
        />
        <button disabled={b} className={tugma()}>
          {b ? 'Tekshirilmoqda…' : 'Kodni yoqish'}
        </button>
      </div>
      {x && (
        <p role="alert" className="mt-2.5 rounded-lg bg-xatof px-3.5 py-2.5 text-xato">
          {x}
        </p>
      )}
    </form>
  );
}
/** Testlar sahifasidagi 86+ kartasi */
export function Karta86() {
  const r = useRuxsat(),
    H = useOmbor<Holat86>('k86', BOSHOB),
    { narx } = useSotib(),
    j = jamiHisob(H);
  return (
    <section className={`flex flex-col rounded-2xl p-5 sm:p-7 ${TUN}`}>
      <p className="flex items-baseline gap-3 font-serif font-semibold text-white">
        <span className="text-[3.4rem] leading-none text-[#ffb400]">86+</span>
        <span className="text-[1.25rem] leading-tight">Informatika 86+ kitobi testlari</span>
      </p>
      <p className="mt-3">
        {JAMI86} ta savol: {MAVZU86.length} ta mavzu bo‘yicha test va {IMTIHON86.length} ta namunaviy imtihon.
      </p>
      {r ? (
        <>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
            <i className="block h-full rounded-full bg-[#ffb400]" style={{ width: `${(j.yechgan / JAMI86) * 100}%` }} />
          </div>
          <p className="mt-2">
            {j.yechgan} ta savol yechilgan, {j.ok} tasi to‘g‘ri
          </p>
        </>
      ) : (
        <>
          <ul className="belgili mt-3 [&_li]:before:border-[#ffb400]">
            <li>Vaqtli imtihon: 35 savol, 50 daqiqa</li>
            <li>Xato qilgan savollaringizni alohida yechasiz</li>
            <li>Natija telefon va kompyuterda bir xil</li>
          </ul>
          <p className="mt-4">
            <b className="font-serif text-[1.6rem] font-semibold text-white">{som(narx)}</b> bir marta to‘lanadi
          </p>
        </>
      )}
      <div className="mt-auto pt-5">
        <HTugma tur="sariq" href={YOL86}>
          {r ? (j.yechgan ? 'Davom etish' : 'Testlarni ochish') : 'Batafsil va kod kiritish'}
        </HTugma>
      </div>
    </section>
  );
}
function Qulf() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3" />
    </svg>
  );
}
export function Sahifa86() {
  const r = useRuxsat(),
    h = useHisob(),
    H = useOmbor<Holat86>('k86', BOSHOB),
    boshla = useTestBoshla(),
    { narx, havola } = useSotib(),
    s = useSayt(),
    kitob = s.kitoblar.find((b) => b.id === 'b12');
  const [t, st] = useState<Bolim86 | null>(null),
    [ol, so] = useState(false),
    [y, sy] = useState(''),
    j = jamiHisob(H);
  const och = async (b: Bolim86, tur: Tur86) => {
    if (y) return;
    sy(b.id + tur);
    try {
      const Q = await savol86(b.id, tur);
      const sek = tur === 'imtihon' ? 3000 : tur === 'sinov' ? 1500 : 0;
      await boshla({ n: Q.length, sek, mashq: !sek, nm: `86+: ${b.nom}`, tayyor: Q });
    } catch (e) {
      st(null);
      if (e instanceof RuxsatYoq) so(true);
      xabar(
        e instanceof RuxsatYoq || /yuklanmagan/.test((e as Error).message)
          ? (e as Error).message
          : 'Savollar yuklanmadi. Internetni tekshirib, qayta bosing.',
      );
    }
    sy('');
  };
  const bos = (b: Bolim86) => {
    if (!r) return so(true);
    if (b.c) st(b);
    else void och(b, 'imtihon');
  };
  const x = t && hisob86(H, t.id);
  return (
    <>
      <section className={TUN}>
        <div className="ich grid items-center gap-6 py-7 lg:grid-cols-[1.15fr_.85fr] lg:gap-14 lg:py-12">
          <div className="flex items-start gap-6">
            <div className="min-w-0 flex-1">
              <h1 className="text-white">
                Informatika
                <span className="flex flex-wrap items-baseline gap-x-4">
                  <span className="text-[clamp(4.5rem,10vw,7rem)] leading-[.95] text-[#ffb400]">86+</span> testlari
                </span>
              </h1>
              <p className="mt-4 max-w-[52ch] text-[1.08rem]">
                Kitobdagi {JAMI86} ta savolning hammasi onlayn: mavzular bo‘yicha testlar, 50 daqiqalik namunaviy imtihonlar va xatolar
                ustida ishlash.
              </p>
            </div>
            {kitob && (
              <div className="hidden w-[150px] shrink-0 sm:block">
                <Muqova b={kitob} />
              </div>
            )}
          </div>
          <div className="rounded-2xl bg-karta p-5 text-matn sm:p-6">
            {r ? (
              <>
                <h2>Testlar siz uchun ochiq</h2>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {(
                    [
                      [j.yechgan, 'yechilgan'],
                      [j.ok, 'to‘g‘ri'],
                      [JAMI86 - j.yechgan, 'qolgan'],
                    ] as const
                  ).map(([n, m]) => (
                    <p key={m} className="text-sust">
                      <b className="block font-serif text-[1.8rem] font-semibold leading-none text-sar">{n}</b>
                      {m}
                    </p>
                  ))}
                </div>
                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-och">
                  <i className="block h-full rounded-full bg-yashil" style={{ width: `${(j.yechgan / JAMI86) * 100}%` }} />
                </div>
                {h.admin && <p className="mt-3 text-[.95rem] text-sust">Siz adminsiz, shuning uchun kod kerak emas.</p>}
              </>
            ) : r === undefined ? (
              <p className="min-h-40 text-sust">Tekshirilmoqda…</p>
            ) : (
              <>
                <p>
                  <b className="font-serif text-[2.1rem] font-semibold leading-none text-sar">{som(narx)}</b>
                </p>
                <p className="mt-1.5 text-sust">Bir marta to‘laysiz, barcha testlar ochiladi.</p>
                <Tashqi href={havola} amal="86+ kodini so‘rashga o‘tdi" className={tugma('asosiy', false, 'mt-4 w-full')}>
                  Kod olish uchun adminga yozish
                </Tashqi>
                <div className="mt-5 border-t border-chiz pt-4">
                  <KodForma />
                </div>
              </>
            )}
          </div>
        </div>
      </section>
      <Bolim>
        <h2>Mavzular bo‘yicha testlar</h2>
        <ol className="mt-5 grid gap-2.5 md:grid-cols-2">
          {MAVZU86.map((b, i) => {
            const q = hisob86(H, b.id);
            return (
              <li key={b.id}>
                <button
                  type="button"
                  onClick={() => bos(b)}
                  className="flex h-full w-full items-center gap-4 rounded-xl border-[1.5px] border-chiz bg-karta px-4 py-3 text-left transition-colors hover:border-sar sm:py-4"
                >
                  <span className="w-9 shrink-0 text-center font-serif text-[1.7rem] font-semibold leading-none text-moviy">{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <b className="block font-serif text-[1.08rem] font-semibold leading-snug text-sar">{b.nom}</b>
                    <span className="text-[.95rem] text-sust">
                      {b.soni} ta savol
                      {r && q.yechgan ? `, ${q.yechgan} tasi yechilgan, natija ${Math.round((q.ok / q.yechgan) * 100)}%` : ''}
                    </span>
                    {r && (
                      <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-och">
                        <i className="block h-full bg-moviy" style={{ width: `${(q.yechgan / q.jami) * 100}%` }} />
                      </span>
                    )}
                  </span>
                  {!r && (
                    <span className="text-sust">
                      <Qulf />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </Bolim>
      <Bolim och>
        <h2>Namunaviy imtihonlar</h2>
        <p className="mt-1.5 text-sust">Har birida 35 ta savol va 50 daqiqa vaqt bor, natija oxirida chiqadi.</p>
        <ol className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {IMTIHON86.map((b, i) => {
            const q = hisob86(H, b.id);
            return (
              <li key={b.id}>
                <button
                  type="button"
                  disabled={!!y}
                  onClick={() => bos(b)}
                  className="flex h-full w-full flex-col items-start gap-1 rounded-xl border-[1.5px] border-chiz bg-karta p-4 text-left transition-colors hover:border-sar"
                >
                  <span className="flex w-full items-center justify-between font-serif text-[1.7rem] font-semibold leading-none text-sar">
                    {i + 1}
                    {!r && (
                      <span className="text-sust">
                        <Qulf />
                      </span>
                    )}
                  </span>
                  <span className="font-medium text-sar">{i + 1}-imtihon</span>
                  <span className="text-[.95rem] text-sust">
                    {y === b.id + 'imtihon'
                      ? 'Ochilmoqda…'
                      : r && q.yechgan
                        ? `Oxirgi natija: ${Math.round((q.ok / q.jami) * 100)}%`
                        : '35 savol, 50 daqiqa'}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </Bolim>
      {r === false && (
        <Bolim>
          <div className="grid gap-x-14 gap-y-8 md:grid-cols-2">
            <div>
              <h2>Kodni qanday olaman?</h2>
              <ol className="mt-4 grid gap-4">
                {[
                  ['Adminga yozing', '“Kod olish” tugmasi Telegramda admin bilan chatni ochadi, xabar matni tayyor turadi.'],
                  ['To‘lov qiling', `Admin to‘lov usulini aytadi. Narxi ${som(narx)}.`],
                  ['Kodni kiriting', 'To‘lovdan keyin admin maxsus kod yuboradi. Uni shu sahifaga yozsangiz, testlar darhol ochiladi.'],
                ].map(([a, b], i) => (
                  <li key={a} className="flex gap-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-asos font-serif font-semibold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3>{a}</h3>
                      <p className="mt-0.5 text-sust">{b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="mb-2">Savollar</h2>
              <Savollar
                q={[
                  ['Kod necha marta ishlaydi?', 'Bir marta. Kod uni kiritgan hisobga biriktiriladi, boshqa hisobda ishlamaydi.'],
                  [
                    'Telefon va kompyuterda ham ochiladimi?',
                    'Ha. Ikkalasida ham bitta Gmail bilan kirsangiz, testlar ochiq turadi va natijalar bir xil ko‘rinadi.',
                  ],
                  [
                    'Kitobning o‘zi ham beriladimi?',
                    'Yo‘q, bu narx onlayn testlar uchun. Kitobni “Kitoblar” bo‘limidan alohida buyurtma qilasiz.',
                  ],
                ]}
              />
            </div>
          </div>
        </Bolim>
      )}
      <Oyna ochiq={!!t} yop={() => st(null)} className="w-[min(520px,calc(100%-32px))]">
        {t && x && (
          <>
            <h2 className="pr-8">{t.nom}</h2>
            <p className="mt-1.5 text-sust">
              {t.soni} ta savol, {x.yechgan} tasi yechilgan{x.yechgan ? `: ${x.ok} ta to‘g‘ri, ${x.xato} ta xato` : ''}.
            </p>
            <div className="mt-5 grid gap-2.5">
              {(
                [
                  [
                    'yangi',
                    x.yechgan ? 'Davom ettirish' : 'Boshlash',
                    `Navbatdagi ${Math.min(20, x.jami - x.yechgan)} ta savol, javob darhol ko‘rinadi`,
                    x.yechgan < x.jami,
                  ],
                  ['sinov', 'O‘zini sinash', 'Tasodifiy 20 ta savol, 25 daqiqa', true],
                  ['xato', 'Xatolar ustida ishlash', `${x.xato} ta xato qilingan savol`, x.xato > 0],
                  ['hammasi', 'Hammasini yechish', `${x.jami} ta savol ketma-ket, vaqtsiz`, true],
                ] as [Tur86, string, string, boolean][]
              )
                .filter((q) => q[3])
                .map(([k, n, m], i) => (
                  <button
                    key={k}
                    type="button"
                    disabled={!!y}
                    onClick={() => void och(t, k)}
                    className={`rounded-xl border-[1.5px] px-4 py-3 text-left transition-colors ${i ? 'border-chiz hover:border-sar' : 'border-sar bg-asos text-white hover:bg-yashil'}`}
                  >
                    <b className={i ? 'text-sar' : ''}>{y === t.id + k ? 'Ochilmoqda…' : n}</b>
                    <span className={`block text-[.95rem] ${i ? 'text-sust' : 'opacity-85'}`}>{m}</span>
                  </button>
                ))}
            </div>
            <Yopish yop={() => st(null)} />
          </>
        )}
      </Oyna>
      <Oyna ochiq={ol} yop={() => so(false)}>
        <h2 className="pr-8">Bu testlar kod bilan ochiladi</h2>
        <p className="mt-2 text-sust">Narxi {som(narx)}. Adminga yozing, to‘lovdan keyin maxsus kod olasiz.</p>
        <Tashqi href={havola} amal="86+ kodini so‘rashga o‘tdi" className={tugma('asosiy', false, 'mt-4 w-full')}>
          Kod olish uchun adminga yozish
        </Tashqi>
        <div className="mt-5 border-t border-chiz pt-4">
          <KodForma och={() => so(false)} />
        </div>
        <Yopish yop={() => so(false)} />
      </Oyna>
    </>
  );
}
