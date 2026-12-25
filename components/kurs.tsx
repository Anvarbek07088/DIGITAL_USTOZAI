'use client';
import { useState } from 'react';
import { useSayt } from '@/lib/sayt';
import { havolaTozala, sanaKor, som, tgXabar } from '@/lib/yordam';
import { Bolim, Havola, Tashqi, tugma } from './ui';
const ASK = 'Assalomu alaykum! BAHORGI ATTESTATSIYA kursiga yozilmoqchiman.';
export function KursBlok() {
  const s = useSayt();
  return (
    <div className="grid gap-x-12 gap-y-6 rounded-2xl bg-tun p-6 text-[#c3c8d2] max-sm:-mx-4 max-sm:rounded-none sm:p-8 md:grid-cols-[5fr_6fr]">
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
            <dd className={i === 3 ? 'font-serif text-[1.45rem] font-semibold text-sariq' : ''}>{b}</dd>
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
        'bg-[#e6edfd] dark:bg-[#1c2b57]',
        'bg-[#2449b8]',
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
        'bg-[#fff0cc] dark:bg-[#46340f]',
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
export function Olimpiada() {
  const s = useSayt();
  return (
    <div>
      <p>
        <b className="font-serif text-[1.9rem] font-semibold text-sar">{som(s.narx.olimpiada)}</b> oyiga
      </p>
      <Tashqi
        className={tugma('asosiy', false, 'mt-3')}
        href={tgXabar(s.admin, 'Assalomu alaykum! Informatika olimpiadasiga tayyorlov kursi haqida ma’lumot bersangiz.')}
      >
        Admindan so‘rash
      </Tashqi>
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
            <time dateTime={e.sana} className="block text-[.9rem] text-sust">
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
export function Levellar() {
  const [l, sl] = useState(0);
  return (
    <>
      <div className="grid gap-x-14 gap-y-4 md:grid-cols-2">
        <div>
          <h2>Qaysi level sizga mos?</h2>
          <p className="mt-2 text-sust">Tajribangizni tanlang, mos guruhlar ajratib ko‘rsatiladi.</p>
        </div>
        <div className="grid gap-2">
          {['Kompyuterda endi ishlay boshlayapman', 'Office va internetda erkin ishlayman', 'Ilg‘or foydalanuvchiman'].map((x, i) => (
            <button
              key={x}
              type="button"
              aria-pressed={l === i + 1}
              onClick={() => sl(l === i + 1 ? 0 : i + 1)}
              className="flex min-h-[46px] items-center gap-3 rounded-lg border-[1.5px] border-chiz px-4 text-left font-medium hover:border-sar aria-pressed:border-yashil aria-pressed:bg-yal"
            >
              <b className="text-sar">{i + 1}</b>
              {x}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-8 overflow-x-auto">
        <table className="jadval">
          <thead>
            <tr>
              <th>Level</th>
              <th className="max-sm:hidden">Mazmuni</th>
              <th>Ingliz tili</th>
              <th>Rus tili</th>
            </tr>
          </thead>
          <tbody>
            {['Texnologiya asoslari', 'Domenlar bo‘yicha chuqur mazmun', 'Ilg‘or amaliy ko‘nikmalar'].map((m, i) => (
              <tr key={m} className={l === i + 1 ? 'bg-yal' : ''}>
                <td>
                  <b className="pl-2 font-serif text-[1.6rem] text-sar">{i + 1}</b>
                </td>
                <td className="max-sm:hidden">{m}</td>
                <td>
                  <Tashqi href={G.EN[i]} className={tugma('asosiy', true)}>
                    Guruhga kirish
                  </Tashqi>
                </td>
                <td>
                  <Tashqi href={G.RU[i]} className={tugma('asosiy', true)}>
                    Guruhga kirish
                  </Tashqi>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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
