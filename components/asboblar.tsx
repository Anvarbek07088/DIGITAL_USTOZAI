'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { yoz } from '@/lib/faoliyat';
import { MAVZULAR } from '@/lib/mavzular';
import { savollar } from '@/lib/sayt';
import { savolQil } from '@/lib/test';
import type { TestSavol } from '@/lib/tur';
import { aralash, HARF, past } from '@/lib/yordam';
import { xabar } from './oyna';
import { Tugma, tugma } from './ui';
const L = 'block font-semibold text-sar',
  M = 'maydon mt-1.5 font-normal';
export function Varaqa() {
  const [t, st] = useState('Informatika fanidan nazorat ishi'),
    [c, sc] = useState(0),
    [n, sn] = useState(15),
    [k, sk] = useState(2),
    [V, sV] = useState<TestSavol[][] | null>(null);
  useEffect(() => {
    document.body.classList.toggle('chop', !!V);
    return () => document.body.classList.remove('chop');
  }, [V]);
  const tuz = async () => {
    const N = Math.min(30, Math.max(5, n || 15)),
      b = aralash((await savollar()).filter((r) => !c || r[0] === c)).slice(0, N);
    yoz(`Test varaqasi tuzdi: ${b.length} ta savol`);
    sV(Array.from({ length: Math.min(4, Math.max(1, k || 1)) }, () => aralash(b).map(savolQil)));
    if (b.length < N) xabar(`Bu mavzuda ${b.length} ta savol bor`);
  };
  return (
    <>
      <form
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          void tuz();
        }}
      >
        <label className={L}>
          Sarlavha
          <input className={M} maxLength={80} value={t} onChange={(e) => st(e.target.value)} />
        </label>
        <label className={L}>
          Mavzu
          <select className={M} value={c} onChange={(e) => sc(+e.target.value)}>
            <option value={0}>Barcha mavzular</option>
            {MAVZULAR.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nom}
              </option>
            ))}
          </select>
        </label>
        <div className="flex gap-3">
          <label className={L + ' flex-1'}>
            Savollar soni
            <input type="number" min={5} max={30} className={M} value={n} onChange={(e) => sn(+e.target.value)} />
          </label>
          <label className={L + ' flex-1'}>
            Variantlar
            <input type="number" min={1} max={4} className={M} value={k} onChange={(e) => sk(+e.target.value)} />
          </label>
        </div>
        <button className={tugma('asosiy', false, 'justify-self-start')}>Chop etish uchun ochish</button>
      </form>
      {V &&
        createPortal(
          <div data-chop role="dialog" aria-label="Test varaqasi" className="fixed inset-0 z-[95] overflow-auto bg-white text-black">
            <div className="mx-auto max-w-[820px] p-6 print:p-0">
              <div className="mb-7 flex gap-3 print:hidden">
                <button type="button" className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white" onClick={() => print()}>
                  Chop etish yoki PDF saqlash
                </button>
                <button type="button" className="rounded-lg border-[1.5px] border-black px-5 py-2.5 font-semibold" onClick={() => sV(null)}>
                  Yopish
                </button>
              </div>
              {V.map((Q, i) => (
                <article key={i} className="mb-14 break-after-page text-[15px]">
                  <header className="flex justify-between border-b-[1.5px] border-black pb-2 text-[18px]">
                    <b>{t.trim() || 'Nazorat ishi'}</b>
                    <span>{i + 1}-variant</span>
                  </header>
                  <p className="my-3">F.I.Sh. ________________________________ Sinf ________ Sana ____________</p>
                  <ol className="list-decimal pl-6">
                    {Q.map((q, j) => (
                      <li key={j} className="mb-3 break-inside-avoid">
                        <p className="font-semibold">{q.q}</p>
                        <div className="grid gap-x-5 sm:grid-cols-2 print:grid-cols-2">
                          {q.v.map((x, y) => (
                            <span key={y}>
                              {HARF[y]}) {x}
                            </span>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
              <article>
                <header className="flex justify-between border-b-[1.5px] border-black pb-2 text-[18px]">
                  <b>Javoblar kaliti</b>
                  <span>O‘qituvchi uchun</span>
                </header>
                {V.map((Q, i) => (
                  <p key={i} className="mt-3">
                    <b>{i + 1}-variant:</b> {Q.map((q, j) => `${j + 1}${HARF[q.v.indexOf(q.k)]}`).join(', ')}
                  </p>
                ))}
              </article>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
export function Lugat({ q: Q }: { q: string[][] }) {
  const [q, sq] = useState('');
  useEffect(() => {
    const a = new URLSearchParams(location.search).get('atama');
    if (a) sq(a);
  }, []);
  const R = Q.filter((x) => x.some((y) => past(y).includes(past(q.trim()))));
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="text-sust">{Q.length} ta atama</p>
        <input
          className="maydon !max-w-[300px]"
          placeholder="Atama qidirish"
          aria-label="Atama qidirish"
          value={q}
          onChange={(e) => sq(e.target.value)}
        />
      </div>
      <div className="mt-4 max-h-[540px] overflow-auto">
        <table className="jadval">
          <thead className="sticky top-0 bg-fon">
            <tr>
              <th>Inglizcha</th>
              <th>Ruscha</th>
              <th>O‘zbekcha</th>
            </tr>
          </thead>
          <tbody>
            {R.map((x) => (
              <tr key={x[0]}>
                <td>
                  <b className="text-sar">{x[0]}</b>
                </td>
                <td>{x[1]}</td>
                <td>{x[2]}</td>
              </tr>
            ))}
            {!R.length && (
              <tr>
                <td colSpan={3} className="text-sust">
                  Topilmadi.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
