'use client';
import { useState } from 'react';
import { yoz } from '@/lib/faoliyat';
import { mavzuNom } from '@/lib/mavzular';
import { BOSHOB, ol, qoy, useMijoz, useOmbor } from '@/lib/ombor';
import { useTestBoshla } from '@/lib/test';
import type { Mavzu, Reja } from '@/lib/tur';
import { HAFTA, iso, kunOl, kunYoz } from '@/lib/yordam';
import { sora, xabar } from './oyna';
import { Bolim, Bosh, HTugma, Tugma, tugma } from './ui';
const kun = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return iso(d);
};
export function RejaSahifa() {
  const R = useOmbor<Reja | null>('reja', null),
    mijoz = useMijoz();
  if (!mijoz || !R)
    return (
      <>
        <Bosh
          nom="Tayyorgarlik rejasi"
          matn="Imtihon sanasini va bo‘sh kunlaringizni belgilang. Mavzular shu kunlarga taqsimlanadi, testlarda sust chiqqan mavzularga ko‘proq vaqt ajratiladi."
        />
        <Bolim>{mijoz && <Forma />}</Bolim>
      </>
    );
  return <Jadval R={R} />;
}
function Forma() {
  const [d, sd] = useState(() => kun(42)),
    [K, sk] = useState([1, 3, 5]);
  const tuz = () => {
    if (!d || d <= kun(0)) return xabar('Kelajakdagi sanani tanlang');
    if (!K.length) return xabar('Kamida bitta kun belgilang');
    const M = ol<Mavzu>('mavzu', BOSHOB),
      b = (c: number) => (M[c]?.[1] >= 3 ? M[c][0] / M[c][1] : 0.6),
      t = [1, 2, 3, 4, 5, 6].sort((x, y) => b(x) - b(y)),
      s = [...t, ...t.slice(0, 3)],
      L: Reja['list'] = [];
    let k = 0;
    for (let i = 0; i < 366 && L.length < 80; i++) {
      const e = kun(i);
      if (e >= d) break;
      if (!K.includes(kunOl(e).getDay())) continue;
      L.push((L.length + 1) % 5 === 0 ? { d: e, t: 1 } : { d: e, c: s[k++ % s.length] });
    }
    if (!L.length) return xabar('Bu muddatda tanlangan kunlar yo‘q');
    qoy('reja', { date: d, list: L, ok: L.map(() => 0) });
    scrollTo(0, 0);
    yoz(`Tayyorgarlik rejasi tuzdi, imtihon: ${kunYoz(d)}`);
    xabar('Reja tayyor');
  };
  return (
    <form
      className="grid max-w-[520px] gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        tuz();
      }}
    >
      <label className="font-semibold text-sar">
        Imtihon sanasi
        <input
          type="date"
          className="maydon mt-1.5 font-normal"
          min={kun(3)}
          max={kun(365)}
          value={d}
          onChange={(e) => sd(e.target.value)}
        />
      </label>
      <fieldset>
        <legend className="font-semibold text-sar">Qaysi kunlari shug‘ullanasiz?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6, 0].map((i) => (
            <button
              key={i}
              type="button"
              aria-pressed={K.includes(i)}
              onClick={() => sk(K.includes(i) ? K.filter((x) => x !== i) : [...K, i])}
              className="h-12 min-w-14 rounded-lg border-[1.5px] border-chiz font-semibold aria-pressed:border-asos aria-pressed:bg-asos aria-pressed:text-white"
            >
              {HAFTA[i]}
            </button>
          ))}
        </div>
      </fieldset>
      <button className={tugma('asosiy', false, 'justify-self-start')}>Rejani tuzish</button>
    </form>
  );
}
function Jadval({ R }: { R: Reja }) {
  const b = useTestBoshla(),
    n = R.list.length,
    dn = R.ok.filter(Boolean).length,
    bg = iso(new Date()),
    lf = Math.max(0, Math.round((+kunOl(R.date) - +kunOl(bg)) / 864e5)),
    nx = R.ok.findIndex((x) => !x),
    W = R.list.map((x) => Math.floor((+kunOl(x.d) - +kunOl(R.list[0].d)) / 6048e5) + 1);
  return (
    <>
      <Bosh
        nom="Tayyorgarlik rejasi"
        matn={`Imtihon: ${kunYoz(R.date)}, ${lf ? lf + ' kun qoldi' : 'vaqti keldi'}. ${n} ta mashg‘ulotdan ${dn} tasi bajarildi.`}
      />
      <Bolim>
        <div className="h-3 overflow-hidden rounded-full bg-chiz">
          <i className="block h-full rounded-full bg-yashil" style={{ width: `${(dn / n) * 100}%` }} />
        </div>
        <ol className="mt-4 max-w-[820px]">
          {R.list.map((x, i) => (
            <li key={i}>
              {W[i] !== W[i - 1] && <h2 className="!text-[1.2rem] pb-1 pt-6">{W[i]}-hafta</h2>}
              <div className="flex items-center justify-between gap-4 border-b border-chiz py-2.5">
                <label className="flex flex-1 items-center gap-3.5">
                  <input
                    type="checkbox"
                    className="size-5 accent-[var(--yashil)]"
                    checked={!!R.ok[i]}
                    onChange={(e) => qoy('reja', { ...R, ok: R.ok.map((v, j) => (j === i ? +e.target.checked : v)) })}
                  />
                  <span>
                    <b className={R.ok[i] ? 'font-medium text-sust' : 'text-sar'}>{x.t ? 'To‘liq sinov, 30 savol' : mavzuNom(x.c!)}</b>
                    <small className="block text-[.95rem] text-sust">
                      {HAFTA[kunOl(x.d).getDay()]}, {kunYoz(x.d)}
                      {!R.ok[i] && x.d < bg ? ', kechikdi' : ''}
                    </small>
                  </span>
                </label>
                <Tugma
                  kichik
                  tur={i === nx ? 'asosiy' : 'chiziq'}
                  onClick={() =>
                    void b(x.t ? { n: 30, sek: 2400, nm: 'To‘liq sinov', rj: i } : { n: 15, sek: 900, c: x.c, nm: mavzuNom(x.c!), rj: i })
                  }
                >
                  Boshlash
                </Tugma>
              </div>
            </li>
          ))}
        </ol>
        <Tugma
          tur="chiziq"
          kichik
          className="mt-6"
          onClick={() => sora('Hozirgi reja o‘chadi. Yangisini tuzasizmi?', 'Yangi reja', () => qoy('reja', null))}
        >
          Yangi reja tuzish
        </Tugma>
      </Bolim>
    </>
  );
}
export function RejaTaklif() {
  const R = useOmbor<Reja | null>('reja', null),
    nx = R?.list.find((_, i) => !R.ok[i]);
  return (
    <div>
      <h2>{nx ? 'Rejangiz bo‘yicha navbatdagi mashg‘ulot' : 'Imtihongacha shaxsiy reja tuzing'}</h2>
      <p className="mt-2 max-w-[56ch] text-sust">
        {nx
          ? `${kunYoz(nx.d)}: ${nx.t ? 'to‘liq sinov' : mavzuNom(nx.c!)}`
          : 'Imtihon sanasi va bo‘sh kunlaringizni belgilang. Platforma mavzularni kunlarga taqsimlaydi, sust mavzularga ko‘proq vaqt ajratadi.'}
      </p>
      <HTugma href="/tayyorgarlik-rejasi" className="mt-4">
        {nx ? 'Rejani ochish' : 'Reja tuzish'}
      </HTugma>
    </div>
  );
}
