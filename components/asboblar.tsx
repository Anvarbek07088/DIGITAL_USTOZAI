'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { yoz } from '@/lib/faoliyat';
import { MAVZULAR } from '@/lib/mavzular';
import { ol, qoy } from '@/lib/ombor';
import { savollar } from '@/lib/sayt';
import { savolQil } from '@/lib/test';
import type { TestSavol } from '@/lib/tur';
import { aralash, daq, HARF, past } from '@/lib/yordam';
import { xabar } from './oyna';
import { Tugma, tugma } from './ui';
const L = 'block font-semibold text-sar',
  M = 'maydon mt-1.5 font-normal',
  KATTA = 'font-serif text-[clamp(2.8rem,6vw,4rem)] font-semibold leading-tight tabular-nums text-sar';
export function Tanlagich() {
  const [m, sm] = useState(''),
    [g, sg] = useState(4),
    [bir, sb] = useState<{ n: string; t: boolean } | null>(null),
    [G, sG] = useState<string[][] | null>(null),
    v = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => {
    sm(ol('ism', ''));
    return () => clearInterval(v.current);
  }, []);
  const nomlar = () =>
    m
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
  const bitta = () => {
    const n = nomlar();
    if (!n.length) return xabar('Avval ismlarni kiriting');
    sG(null);
    let i = 0;
    clearInterval(v.current);
    v.current = setInterval(() => {
      const t = ++i > 14;
      sb({ n: n[Math.floor(Math.random() * n.length)], t });
      if (t) clearInterval(v.current);
    }, 80);
  };
  const guruh = () => {
    const n = aralash(nomlar());
    if (n.length < 2) return xabar('Kamida 2 ta ism kiriting');
    clearInterval(v.current);
    sb(null);
    const k = Math.min(n.length, Math.max(2, g || 2));
    sG(Array.from({ length: k }, (_, i) => n.filter((_, j) => j % k === i)));
  };
  return (
    <div>
      <h2 className="mb-3">O‘quvchi tanlash va guruhlash</h2>
      <label className={L}>
        Ismlar, har biri yangi qatorda
        <textarea
          rows={6}
          className={M}
          placeholder={'Aziza\nBekzod\nDilnoza'}
          value={m}
          onChange={(e) => {
            sm(e.target.value);
            qoy('ism', e.target.value);
          }}
        />
      </label>
      <div className="mt-3 flex flex-wrap gap-2.5">
        <Tugma onClick={bitta}>Bitta o‘quvchini tanlash</Tugma>
        <Tugma tur="chiziq" onClick={guruh}>
          Guruhlarga bo‘lish
        </Tugma>
        <input
          type="number"
          min={2}
          max={20}
          aria-label="Guruhlar soni"
          className="maydon !w-20"
          value={g}
          onChange={(e) => sg(+e.target.value)}
        />
      </div>
      <div aria-live="polite">
        {bir && <p className={`mt-4 font-serif text-[2.2rem] font-semibold ${bir.t ? 'text-yashil' : 'text-sust'}`}>{bir.n}</p>}
        {G && (
          <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-2.5">
            {G.map((x, i) => (
              <div key={i} className="rounded-xl bg-och px-4 py-3">
                <b className="text-sar">{i + 1}-guruh</b>
                {x.map((n, j) => (
                  <p key={j}>{n}</p>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export function Taymer() {
  const [m, sm] = useState(5),
    [l, sl] = useState(300),
    [y, sy] = useState(false),
    oxir = useRef(0),
    ac = useRef<AudioContext>(undefined);
  useEffect(() => {
    if (!y) return;
    const t = setInterval(() => {
      const q = Math.max(0, Math.ceil((oxir.current - Date.now()) / 1000));
      sl(q);
      if (!q) {
        sy(false);
        xabar('Vaqt tugadi!');
        const a = ac.current;
        if (a) {
          const o = a.createOscillator(),
            g = a.createGain();
          g.gain.value = 0.15;
          o.connect(g).connect(a.destination);
          o.frequency.value = 880;
          o.start();
          o.stop(a.currentTime + 0.9);
        }
      }
    }, 250);
    return () => clearInterval(t);
  }, [y]);
  const qoyM = (x: number) => {
      sy(false);
      sm(x);
      sl(x * 60);
    },
    bos = () => {
      if (y) return sy(false);
      const q = l || m * 60;
      sl(q);
      oxir.current = Date.now() + q * 1000;
      try {
        ac.current ??= new AudioContext();
      } catch {
        /* ovozsiz */
      }
      sy(true);
    };
  return (
    <div>
      <h2>Dars taymeri</h2>
      <p role="timer" className={KATTA + ' my-2'}>
        {daq(l)}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {[1, 3, 5, 10, 15, 45].map((x) => (
          <Tugma key={x} kichik tur="chiziq" onClick={() => qoyM(x)}>
            {x} daq
          </Tugma>
        ))}
      </div>
      <div className="mt-3 flex gap-2.5">
        <Tugma onClick={bos}>{y ? 'To‘xtatib turish' : 'Boshlash'}</Tugma>
        <Tugma tur="chiziq" onClick={() => qoyM(m)}>
          Qaytadan
        </Tugma>
      </div>
    </div>
  );
}
const AS: [number, string, RegExp][] = [
  [10, 'O‘nlik', /^\d+$/],
  [2, 'Ikkilik', /^[01]+$/],
  [8, 'Sakkizlik', /^[0-7]+$/],
  [16, 'O‘n oltilik', /^[0-9A-F]+$/],
];
export function Sanoq() {
  const [s, ss] = useState('25'),
    [b, sb] = useState(10),
    t = s.trim().toUpperCase(),
    n = AS.find((x) => x[0] === b)![2].test(t) ? parseInt(t, b) : NaN,
    ok = n <= Number.MAX_SAFE_INTEGER;
  return (
    <div>
      <h2 className="mb-3">Sanoq sistemalari</h2>
      <div className="flex gap-2.5">
        <input className="maydon" aria-label="Son" value={s} onChange={(e) => ss(e.target.value)} />
        <select className="maydon" aria-label="Sanoq sistemasi" value={b} onChange={(e) => sb(+e.target.value)}>
          {AS.map((x) => (
            <option key={x[0]} value={x[0]}>
              {x[1]}
            </option>
          ))}
        </select>
      </div>
      {ok ? (
        <>
          <div className="mt-2">
            {[2, 8, 10, 16].map((k) => (
              <p key={k} className="flex justify-between gap-3 border-b border-chiz py-2.5">
                <span>{AS.find((x) => x[0] === k)![1]}</span>
                <b className="text-[1.1rem] text-sar [overflow-wrap:anywhere]">{n.toString(k).toUpperCase()}</b>
              </p>
            ))}
          </div>
          {n > 0 && n < 65536 && (
            <p className="mt-3 rounded-lg bg-och px-3.5 py-2.5 text-[.95rem]">
              Tekshirish:{' '}
              {[...n.toString(2)]
                .map((c, i, a) => (c === '1' ? 2 ** (a.length - 1 - i) : 0))
                .filter(Boolean)
                .join(' + ')}{' '}
              = {n}
            </p>
          )}
        </>
      ) : (
        <p className="mt-3 text-sust">Shu sanoq sistemasiga mos butun son kiriting.</p>
      )}
    </div>
  );
}
export function Baho() {
  const [x, sx] = useState({ a: 18, m: 25, b5: 86, b4: 71, b3: 56 }),
    p = Math.round((x.a / x.m) * 1000) / 10,
    ok = x.m > 0 && x.a >= 0 && x.a <= x.m;
  const I = (k: keyof typeof x, t: string) => (
    <label className={L + ' min-w-20 flex-1'}>
      {t}
      <input type="number" min={0} className={M} value={x[k]} onChange={(e) => sx({ ...x, [k]: +e.target.value })} />
    </label>
  );
  return (
    <div>
      <h2 className="mb-3">Baho hisoblagich</h2>
      <div className="mb-3 flex flex-wrap gap-3">
        {I('a', 'To‘plangan ball')}
        {I('m', 'Maksimal ball')}
      </div>
      <div className="flex flex-wrap gap-3">
        {I('b5', '“5” dan, %')}
        {I('b4', '“4” dan, %')}
        {I('b3', '“3” dan, %')}
      </div>
      <p className="mt-3 font-serif text-[1.6rem] font-semibold text-sar">
        {ok ? `${p}% bo‘ldi, baho “${p >= x.b5 ? 5 : p >= x.b4 ? 4 : p >= x.b3 ? 3 : 2}”` : 'Ballarni tekshiring'}
      </p>
      <p className="mt-1 text-[.9rem] text-sust">Chegaralarni maktabingiz mezoniga moslang.</p>
    </div>
  );
}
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
        <h2>IC3 lug‘ati</h2>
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
