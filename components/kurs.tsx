'use client';
import { useState } from 'react';
import { useSayt } from '@/lib/sayt';
import { havolaTozala, sanaKor, som, tgXabar } from '@/lib/yordam';
import { Bolim, Havola, Tashqi, tugma } from './ui';
const ASK = 'Assalomu alaykum! BAHORGI ATTESTATSIYA kursiga yozilmoqchiman.';
export function KursBlok() {
  const s = useSayt();
  return (
    <div className="grid gap-x-12 gap-y-6 rounded-2xl bg-tun p-6 text-[#dbe3f8] max-sm:-mx-4 max-sm:rounded-none sm:p-8 md:grid-cols-[5fr_6fr]">
      <div>
        <h2 className="text-white">Bahorgi attestatsiya kursi</h2>
        <p className="mt-3">Avval 3 ta darsga bepul qatnashasiz. Yoqsa, davom etasiz va shundan keyin to‘laysiz.</p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Tashqi href={s.guruh} className={tugma('sariq')}>
            Bepul darslar guruhiga kirish
          </Tashqi>
          <Tashqi href={tgXabar(s.admin, ASK)} className={tugma('oq')}>
            Kursga yozilish
          </Tashqi>
        </div>
      </div>
      <dl>
        {[
          ['Darslar', 'haftada 3 kun, Telegramda jonli'],
          ['Yakshanba', 'mock test va natijalar tahlili'],
          ['Birinchi 3 dars', 'bepul'],
          ['Oylik to‘lov', som(s.narx.kurs)],
        ].map(([a, b], i) => (
          <div key={a} className="grid grid-cols-[2fr_3fr] items-baseline gap-4 border-b border-white/15 py-2.5 last:border-0">
            <dt className="font-serif font-semibold text-white">{a}</dt>
            <dd className={i === 3 ? 'font-serif text-[1.45rem] font-semibold text-[#ffc857]' : ''}>{b}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
export function AttTugma() {
  const s = useSayt();
  return (
    <Tashqi href={s.guruh} className={tugma('sariq')}>
      3 ta bepul darsga qo‘shilish
    </Tashqi>
  );
}
export function Variantlar() {
  const s = useSayt(),
    x = [
      [
        'Bahorgi jonli kurs',
        'Ustoz bilan birga, jadval asosida tayyorlanmoqchi bo‘lsangiz.',
        som(s.narx.kurs),
        'oyiga',
        ['Haftada 3 kun jonli dars', 'Yakshanbalik mock test', 'Natijalar tahlili', 'Dastlabki 3 ta dars bepul'],
        'Kursga yozilish',
        ASK,
        'bg-[#e6edfd] dark:bg-[#1d2b60]',
        'bg-[#1f45b5]',
      ],
      [
        'Maxsus paket',
        'Vaqtingiz tig‘iz bo‘lsa, o‘z tezligingizda tayyorlanasiz.',
        som(s.narx.paket),
        '',
        [
          '29 ta mavzu bo‘yicha videodarslar',
          'To‘liq darslik (PDF)',
          '120 savollik sinov testlari',
          'Mock test platformasi va xatolar tahlili',
        ],
        'Paketni buyurtma qilish',
        `Assalomu alaykum! Attestatsiya maxsus paketini (${som(s.narx.paket)}) buyurtma qilmoqchiman.`,
        'bg-[#fff0cc] dark:bg-[#4a3710]',
        'bg-[#6a4303]',
      ],
    ] as const;
  return (
    <div className="mt-5 grid gap-4 md:grid-cols-2">
      {x.map((k) => (
        <article key={k[0]} className={`flex flex-col rounded-2xl p-6 sm:p-7 ${k[7]}`}>
          <h3 className="!text-[1.45rem]">{k[0]}</h3>
          <p className="mt-1.5">{k[1]}</p>
          <p className="mt-3.5">
            <b className="whitespace-nowrap font-serif text-[2rem] font-semibold leading-none text-sar">{k[2]}</b> {k[3]}
          </p>
          <ul className="belgili mb-5 mt-3">
            {k[4].map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <Tashqi
            href={tgXabar(s.admin, k[6])}
            className={`mt-auto inline-flex min-h-[46px] items-center justify-center rounded-lg px-5 font-semibold text-white hover:brightness-110 ${k[8]}`}
          >
            {k[5]}
          </Tashqi>
        </article>
      ))}
    </div>
  );
}
export function Elonlar() {
  const s = useSayt();
  return (
    <ul>
      {s.elonlar.slice(0, 4).map((e) => {
        const h = havolaTozala(e.havola),
          c = 'font-medium hover:underline';
        return (
          <li key={e.sana + e.matn} className="border-b border-chiz py-2.5">
            <time dateTime={e.sana} className="block text-[.94rem] text-sust">
              {sanaKor(e.sana)}
            </time>
            {h.startsWith('/') ? (
              <Havola href={h} className={c}>
                {e.matn}
              </Havola>
            ) : (
              <Tashqi href={h} className={c}>
                {e.matn}
              </Tashqi>
            )}
          </li>
        );
      })}
    </ul>
  );
}
export function Fikrlar() {
  const s = useSayt();
  return s.fikrlar.length ? (
    <Bolim och>
      <h2>O‘quvchilarimiz fikri</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {s.fikrlar.map((f) => (
          <blockquote key={f.ism + f.matn} className="rounded-xl bg-karta p-5">
            <p>{f.matn}</p>
            <footer className="mt-3">
              <b className="text-sar">{f.ism}</b>
              <br />
              <span className="text-sust">{f.kim}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </Bolim>
  ) : null;
}
const G = {
  EN: ['https://t.me/+Gzk9tKSyvEpmNTQy', 'https://t.me/+oIrzjb4-3qs4OTQy', 'https://t.me/+h72E58RPXR40YzVi'],
  RU: ['https://t.me/+EtRS5qFYymo1M2Zi', 'https://t.me/+RkeHzLg9StJiNmQy', 'https://t.me/+eUTrWI2szvA2Nzhi'],
};
const LEVEL = [
  ['Basic', 'Kompyuterda endi ishlay boshlaganlar uchun', 'Raqamli savodxonlikning asosiy tushunchalari', '#0f6b43'],
  ['Intermediate', 'Office va internetda erkin ishlaydiganlar uchun', 'Dastur va internetda amaliy vazifalarni bajarish', '#1f45b5'],
  ['Advanced', 'Ilg‘or foydalanuvchilar uchun', 'Murakkab vazifalar va chuqur amaliy ko‘nikmalar', '#7a3fa8'],
] as const;
/** Bayroqlar rasm qilib chizilgan: Windows bayroq emojilarini ko'rsatmaydi */
function Bayroq({ t }: { t: 'EN' | 'RU' }) {
  return (
    <svg viewBox="0 0 60 40" aria-hidden className="h-[26px] w-[39px] shrink-0 rounded-[4px] ring-1 ring-black/15">
      {t === 'EN' ? (
        <>
          <path fill="#012169" d="M0 0h60v40H0z" />
          <path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40" />
          <path stroke="#c8102e" strokeWidth="3" d="M0 0l60 40M60 0L0 40" />
          <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
          <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
        </>
      ) : (
        <>
          <path fill="#fff" d="M0 0h60v14H0z" />
          <path fill="#0039a6" d="M0 13.300h60v13.400H0z" />
          <path fill="#d52b1e" d="M0 26.700h60V40H0z" />
        </>
      )}
    </svg>
  );
}
export function Levellar() {
  return (
    <>
      <h2>O‘zingizga mos guruhga qo‘shiling</h2>
      <p className="mt-2 max-w-[62ch]">
        Avval levelni, keyin tilni tanlang. Tugmani bossangiz, Telegramda yopiq guruh ochiladi, u yerda “Qo‘shilish”ni bosasiz.
      </p>
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {LEVEL.map(([nom, kim, nima, rang], i) => (
          <article key={nom} className="flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-chiz bg-karta">
            <h3 className="flex items-baseline justify-between gap-3 px-5 py-4 !text-[1.6rem] text-white" style={{ background: rang }}>
              Level {i + 1}
              <span className="font-sans text-[1.05rem] font-medium">{nom}</span>
            </h3>
            <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
              <p className="font-semibold text-sar">{kim}</p>
              <p className="mb-5 mt-1 text-sust">{nima}</p>
              <div className="mt-auto grid gap-2.5">
                {(
                  [
                    ['EN', 'Ingliz tili guruhi'],
                    ['RU', 'Rus tili guruhi'],
                  ] as const
                ).map(([t, m]) => (
                  <Tashqi
                    key={t}
                    href={G[t][i]}
                    amal={`IC3 GS6 Level ${i + 1} guruhiga o‘tdi (${m.toLowerCase()})`}
                    className="group flex min-h-[54px] items-center gap-3 rounded-lg border-[1.5px] border-chiz px-3 font-semibold text-sar transition-colors hover:border-[#1d86c9] hover:bg-[#e8f4fc] dark:hover:bg-[#1b3346]"
                  >
                    <Bayroq t={t} />
                    <span className="flex-1">{m}</span>
                    <span className="flex items-center gap-1.5 text-[#0f6ea8] dark:text-[#7cc4ef]">
                      <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
                        <path d="M21.500 3.600 2.900 10.900c-1 .4-1 1.700.1 2l4.600 1.400 1.800 5.500c.3.9 1.400 1.100 2 .4l2.500-2.600 4.700 3.500c.7.5 1.700.1 1.900-.8l2.800-15.300c.2-1-.8-1.800-1.800-1.400zM9.600 14l8.300-6.600-6.700 7.600-.4 2.700z" />
                      </svg>
                      Kirish
                    </span>
                  </Tashqi>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-5">
        Qaysi level mosligini bilmayapsizmi? <Tashqi href="https://t.me/IC3_masterUz">IC3 bo‘yicha adminga yozing</Tashqi>, yordam beradi. Atamalar tushunarsiz bo‘lsa,{' '}
        <Havola href="/ic3-gs6/lugat" className="text-yashil underline underline-offset-[.2em]">
          IC3 lug‘ati
        </Havola>{' '}
        bor.
      </p>
    </>
  );
}
export function AloqaForma() {
  const s = useSayt(),
    [n, sn] = useState(''),
    [m, sm] = useState('');
  return (
    <form
      className="grid max-w-[520px] gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(tgXabar(s.admin, (n.trim() ? n.trim() + ': ' : '') + m.trim()), '_blank', 'noopener');
      }}
    >
      <label className="font-semibold text-sar">
        Ismingiz
        <input className="maydon mt-1.5 font-normal" autoComplete="name" value={n} onChange={(e) => sn(e.target.value)} />
      </label>
      <label className="font-semibold text-sar">
        Xabaringiz
        <textarea required rows={5} className="maydon mt-1.5 font-normal" value={m} onChange={(e) => sm(e.target.value)} />
      </label>
      <button className={tugma('asosiy', false, 'justify-self-start')}>Telegramda ochish</button>
    </form>
  );
}
export function AdminHavola() {
  const s = useSayt();
  return <Tashqi href={'https://t.me/' + s.admin}>@{s.admin}</Tashqi>;
}
