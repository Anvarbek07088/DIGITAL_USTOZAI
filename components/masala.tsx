'use client';
// Masala yechuvchi: sonlar kiritiladi, javob va to'liq yechim shu zahoti chiqadi. Hisob-kitob brauzerning o'zida.
import { useEffect, useRef, useState } from 'react';
import { yoz } from '@/lib/faoliyat';
import { MASALALAR, type Maydon, type Qiymat } from '@/lib/masalalar';
import type { Qadam, Yechim } from '@/lib/yechim';
import { Tashqi, Tugma } from './ui';
const boshi = Object.fromEntries(MASALALAR.map((m) => [m.id, m.boshi])) as Record<string, Qiymat>;
export function MasalaYechuvchi() {
  const [id, si] = useState(MASALALAR[0].id),
    [V, sV] = useState(boshi),
    ish = useRef<HTMLDivElement>(null),
    ekran = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const f = () => {
      const h = location.hash.slice(1);
      if (MASALALAR.some((m) => m.id === h)) si(h);
    };
    f();
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  const m = MASALALAR.find((x) => x.id === id)!,
    v = V[id],
    qoyV = (p: Qiymat) => sV({ ...V, [id]: { ...v, ...p } });
  let y: Yechim | null = null,
    xato = '';
  try {
    y = m.yech(v);
  } catch (e) {
    xato = (e as Error).message;
  }
  const tanla = (x: string) => {
    si(x);
    history.replaceState(null, '', '#' + x);
    yoz(`Masala yechuvchini ochdi: ${MASALALAR.find((k) => k.id === x)!.nom}`);
    const k = ish.current?.getBoundingClientRect();
    if (k && k.top > innerHeight * 0.55) scrollBy({ top: k.top - 84 });
  };
  return (
    <>
      <div role="group" aria-label="Masala turi" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {MASALALAR.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={x.id === id}
            onClick={() => tanla(x.id)}
            style={x.id === id ? { background: x.rang, borderColor: x.rang } : undefined}
            className="group flex min-h-[78px] flex-col justify-center rounded-xl border-[1.5px] border-chiz bg-karta px-3.5 py-2.5 text-left transition-colors hover:border-sar aria-pressed:text-white"
          >
            <b className="leading-snug text-sar group-aria-pressed:text-white">{x.nom}</b>
            <span className="mt-0.5 text-[.88rem] leading-snug text-sust [overflow-wrap:anywhere] group-aria-pressed:text-white/85">
              {x.misol}
            </span>
          </button>
        ))}
      </div>
      <div
        ref={ish}
        className="mt-5 grid overflow-hidden rounded-2xl bg-karta shadow-[0_18px_44px_-30px_rgb(25_27_33/.5)] lg:grid-cols-[340px_minmax(0,1fr)]"
      >
        <div className="border-chiz p-5 max-lg:border-b sm:p-6 lg:border-r">
          <h2>{m.nom}</h2>
          <p className="mt-1.5 text-sust">{m.izoh}</p>
          <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4">
            {m.maydon.map((f) => (
              <Kirit key={id + f.k} f={f} q={v[f.k]} oz={(q) => qoyV({ [f.k]: q })} />
            ))}
          </div>
          <Tugma tur="chiziq" className="mt-5 w-full" onClick={() => sV({ ...V, [id]: { ...v, ...m.tasodif(v) } })}>
            Boshqa misol
          </Tugma>
          {m.video && (
            <p className="mt-4 text-[.95rem]">
              <Tashqi href={`https://youtu.be/${m.video}`} amal={`Masala sahifasidan video darsni ochdi: ${m.nom}`}>
                Shu mavzudagi video darsimiz
              </Tashqi>
            </p>
          )}
        </div>
        <div
          ref={ekran}
          className="min-w-0 bg-karta p-5 sm:p-7 [&:fullscreen]:overflow-auto [&:fullscreen]:p-[4vw] [&:fullscreen]:[zoom:1.45]"
        >
          {y ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-3">
                <div aria-live="polite" className="min-w-0 flex-1">
                  <p className="font-semibold text-sust">Javob</p>
                  <p className="font-serif text-[clamp(1.45rem,2.7vw,2.1rem)] font-semibold leading-tight text-yashil [overflow-wrap:anywhere]">
                    {y.javob}
                  </p>
                </div>
                <Tugma
                  kichik
                  tur="chiziq"
                  className="max-sm:hidden"
                  onClick={() =>
                    void (document.fullscreenElement ? document.exitFullscreen() : ekran.current?.requestFullscreen())?.catch(() => {})
                  }
                >
                  Katta ekran
                </Tugma>
              </div>
              <ol className="mt-6 grid gap-6">
                {y.qadam.map((q, i) => (
                  <li key={i} className="grid grid-cols-[34px_minmax(0,1fr)] gap-x-3.5">
                    <b className="grid size-[34px] place-items-center rounded-full font-serif text-white" style={{ background: m.rang }}>
                      {i + 1}
                    </b>
                    <BirQadam q={q} />
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p role="alert" className="grid min-h-40 place-items-center rounded-xl bg-och px-5 text-center text-[1.05rem] text-sar">
              {xato}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
function BirQadam({ q }: { q: Qadam }) {
  return (
    <div className="min-w-0 pt-1">
      <h3 className="!text-[1.08rem]">{q.nom}</h3>
      {q.satr?.map((s, i) => (
        <p key={i} className="mt-1.5 whitespace-pre-wrap text-[1.05rem] tabular-nums [overflow-wrap:anywhere]">
          {s}
        </p>
      ))}
      {q.jad && (
        <div className="mt-2.5 overflow-x-auto [scrollbar-width:thin]">
          <table className="border-collapse text-[1.02rem] tabular-nums">
            <tbody>
              {q.jad.map((r, i) => (
                <tr key={i}>
                  {r.map((x, j) => {
                    const bosh = q.yon ? !j : !i,
                      oxir = q.yon ? i === q.jad!.length - 1 && !!j : false;
                    return (
                      <td
                        key={j}
                        className={`min-w-10 whitespace-nowrap border border-chiz px-3 py-1.5 ${q.yon && !j ? 'text-left' : 'text-center'} ${bosh ? 'bg-och font-semibold text-sar' : ''} ${oxir ? 'bg-yal font-semibold text-yashil' : ''}`}
                      >
                        {x}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {q.ost && <p className="mt-2 text-[1.05rem]">{q.ost}</p>}
    </div>
  );
}
function Kirit({ f, q, oz }: { f: Maydon; q: string; oz: (q: string) => void }) {
  const r = useRef<HTMLInputElement>(null),
    keng = f.yarim ? '' : 'col-span-2';
  if (f.tanlov)
    return (
      <label className={`block font-semibold text-sar ${keng}`}>
        {f.nom}
        <select className="maydon mt-1.5 font-normal" value={q} onChange={(e) => oz(e.target.value)}>
          {f.tanlov.map(([k, n]) => (
            <option key={k} value={k}>
              {n}
            </option>
          ))}
        </select>
      </label>
    );
  return (
    <div className={keng}>
      <label className="block font-semibold text-sar">
        {f.nom}
        <input
          ref={r}
          className="maydon mt-1.5 font-normal"
          value={q}
          maxLength={90}
          inputMode={f.raqam ? 'numeric' : undefined}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          onChange={(e) => oz(e.target.value)}
        />
      </label>
      {f.belgi && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {f.belgi.map(([b, n]) => (
            <button
              key={b}
              type="button"
              title={n}
              aria-label={n}
              className="grid h-10 min-w-10 place-items-center rounded-lg bg-och px-2 text-[1.1rem] font-semibold text-sar hover:bg-chiz"
              onClick={() => {
                const e = r.current,
                  a = e?.selectionStart ?? q.length,
                  z = e?.selectionEnd ?? a;
                oz(q.slice(0, a) + b + q.slice(z));
                requestAnimationFrame(() => {
                  e?.focus();
                  e?.setSelectionRange(a + b.length, a + b.length);
                });
              }}
            >
              {b}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
