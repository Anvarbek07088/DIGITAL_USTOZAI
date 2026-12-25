'use client';
import { useEffect, useState } from 'react';
import { MAVZULAR, mavzuNom, mavzuRang } from '@/lib/mavzular';
import { yoz } from '@/lib/faoliyat';
import { BOSH, BOSHOB, ol, qoy, useMijoz, useOmbor } from '@/lib/ombor';
import { testYakunla, useTestBoshla, useXatolar, useYakun, yakunQoy, type TestSoz, type Yakun } from '@/lib/test';
import { useHisob } from '@/lib/hisob';
import type { Kun, Mavzu, Savol, Test } from '@/lib/tur';
import { bugun, daq, HARF, MANZIL } from '@/lib/yordam';
import { Belgi } from './belgi';
import { sora, xabar } from './oyna';
import { useKirgan } from './talab';
import { Bolim, Bosh, Foizlar, Havola, HTugma, Sarlavha, Tashqi, Tugma, tugma } from './ui';
export const foizQ = (K: Mavzu) =>
  Object.keys(K)
    .filter(mavzuNom)
    .map((c) => ({ nom: mavzuNom(c), rang: mavzuRang(c), pc: Math.round((K[c][0] / K[c][1]) * 100) }));
export function BoshlaTugma({
  soz,
  tur,
  kichik,
  children,
  className,
}: {
  soz: TestSoz;
  tur?: 'asosiy' | 'chiziq';
  kichik?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const b = useTestBoshla();
  return (
    <Tugma tur={tur} kichik={kichik} className={className} onClick={() => void b(soz)}>
      {children}
    </Tugma>
  );
}
export function Mavzular() {
  const K = useOmbor<Mavzu>('mavzu', BOSHOB),
    b = useTestBoshla();
  return (
    <div className="grid gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3">
      {MAVZULAR.map((m) => {
        const k = K[m.id],
          p = k ? Math.round((k[0] / k[1]) * 100) : null;
        return (
          <article key={m.id} className="flex flex-col rounded-xl border-[1.5px] border-chiz bg-karta p-4">
            <div className="mb-3 flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] text-white" style={{ background: m.rang }}>
                <Belgi n={'m' + m.id} />
              </span>
              <div>
                <h3>
                  <Havola href={'/testlar/' + m.slug} className="hover:underline">
                    {m.nom}
                  </Havola>
                </h3>
                <p className="text-[.87rem] text-sust">{p == null ? 'Hali yechilmagan' : `O‘zlashtirish ${p}%`}</p>
              </div>
            </div>
            <div className="mt-auto h-1 overflow-hidden rounded-full bg-och">
              <i className="block h-full" style={{ width: `${p ?? 0}%`, background: m.rang }} />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                style={{ background: m.rang }}
                className="min-h-[38px] rounded-lg font-semibold text-white transition-[filter] hover:brightness-110"
                onClick={() => void b({ n: 10, sek: 600, c: m.id, nm: m.nom })}
              >
                Test
              </button>
              <Tugma tur="chiziq" kichik onClick={() => void b({ n: 10, sek: 0, c: m.id, mashq: true, nm: m.nom })}>
                Mashq
              </Tugma>
            </div>
          </article>
        );
      })}
    </div>
  );
}
const OP = 'flex w-full min-h-[46px] items-center gap-3 rounded-lg border-[1.5px] px-3.5 py-2 text-left font-medium transition-colors ';
const opR = (ok: boolean, no: boolean, sel: boolean) =>
  OP +
  (ok ? 'border-yashil bg-yal' : no ? 'border-xato bg-xatof' : sel ? 'border-sar bg-och' : 'border-chiz bg-karta enabled:hover:border-sar');
const KUN0: Kun = {};
export function KunSavoli() {
  const [r, sr] = useState<Savol | null>(null),
    s = useOmbor<Kun>('kun', KUN0),
    b = useTestBoshla(),
    mijoz = useMijoz();
  useEffect(() => {
    void import('@/data/savollar.json').then((m) => {
      const a = m.default as unknown as Savol[];
      sr(a[(bugun() * 37) % a.length]);
    });
  }, []);
  const d = mijoz ? bugun() : 0,
    bor = s.d === d,
    ketma = (s.d ?? 0) >= d - 1 ? (s.k ?? 0) : 0,
    v = r ? (r.slice(3, 7) as string[]).map((_, i, a) => a[(i + d) % 4]) : [];
  const javob = (x: string) => {
    const o = ol<Kun>('kun', KUN0);
    if (o.d === d) return;
    qoy('kun', { d, p: x, k: o.d === d - 1 ? (o.k ?? 0) + 1 : 1 });
    yoz(`Kun savoliga ${x === r?.[3] ? 'to‘g‘ri' : 'xato'} javob berdi`);
  };
  return (
    <div className="flex min-h-[372px] flex-col rounded-2xl bg-karta p-5 shadow-[0_18px_44px_-26px_rgb(25_27_33/.55)] sm:p-6">
      <div className="flex justify-between gap-3 text-[.93rem]">
        <b className="font-semibold text-moviy">Kun savoli</b>
        <span className="text-sust">{ketma ? `${ketma} kun ketma-ket` : 'Har kuni yangi savol'}</span>
      </div>
      {r ? (
        <>
          <p className="mb-3.5 mt-2 font-serif text-[1.18rem] font-semibold leading-snug text-sar">{r[2]}</p>
          <div className="grid gap-2">
            {v.map((x, j) => (
              <button
                key={j}
                type="button"
                disabled={bor}
                onClick={() => javob(x)}
                className={opR(bor && x === r[3], bor && s.p === x && x !== r[3], false)}
              >
                <b className="w-4 text-sar">{HARF[j]}</b>
                <span className="flex-1 [overflow-wrap:anywhere]">{x}</span>
                {bor && x === r[3] && <em className="font-semibold not-italic text-yashil">To‘g‘ri</em>}
              </button>
            ))}
          </div>
          {bor && (
            <>
              <p className="mt-3 rounded-lg bg-och px-3.5 py-2.5 text-[.95rem]">{r[7]}</p>
              <button
                type="button"
                className="mt-3 self-start font-semibold text-yashil underline underline-offset-4"
                onClick={() => void b({ n: 10, sek: 0, mashq: true, nm: 'Mashq' })}
              >
                Yana 10 ta savol yechish
              </button>
            </>
          )}
        </>
      ) : (
        <div aria-hidden className="mt-4 grid flex-1 gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <i key={i} className="rounded-lg bg-och" />
          ))}
        </div>
      )}
    </div>
  );
}
export function TestSahifa({ soni, tur }: { soni: number; tur: number }) {
  const T = useOmbor<Test | null>('test', null),
    Y = useYakun(),
    mijoz = useMijoz(),
    kirgan = useKirgan();
  useEffect(() => {
    const t = ol<Test | null>('test', null);
    if (t && !t.p && t.end < Date.now() - 6e4 && !t.a.some((x) => x != null)) qoy('test', null);
    return () => yakunQoy(null);
  }, []);
  if (mijoz && kirgan && T?.o?.length) return <Yechish T={T} />;
  if (Y) return <NatijaK r={Y} />;
  return <Tanlash soni={soni} tur={tur} />;
}
function Tanlash({ soni, tur }: { soni: number; tur: number }) {
  const b = useTestBoshla(),
    xk = useXatolar(),
    X = useOmbor<Savol[]>('xato', BOSH).length;
  const m = (n: number, t: string, sek: number, nm: string, rang: string, mashq = false) => (
    <button
      type="button"
      onClick={() => void b({ n, sek, nm, mashq })}
      className={`flex flex-col gap-1.5 rounded-xl border-[1.5px] p-4 text-left transition-colors sm:p-5 ${mashq ? 'border-tun bg-tun text-[#c3c8d2]' : 'border-chiz bg-karta text-sust hover:border-sar'}`}
    >
      <b
        className={`font-serif text-[2.3rem] font-semibold leading-none ${mashq ? 'text-sariq' : 'dark:!text-sar'}`}
        style={mashq ? undefined : { color: rang }}
      >
        {n}
      </b>
      {t}
    </button>
  );
  return (
    <>
      <Bosh
        nom="Onlayn testlar"
        matn={`Bazada ${soni} ta savol va har safar yangi sonlar bilan tuziladigan ${tur} xil masala bor. Har bir javobga izoh berilgan.`}
      />
      <Bolim>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {m(10, 'Tezkor test, 10 daqiqa', 600, 'Tezkor test', '#2F5FD0')}
          {m(30, 'To‘liq sinov, 40 daqiqa', 2400, 'To‘liq sinov', '#C8452E')}
          {m(50, 'Katta sinov, 75 daqiqa', 4500, 'Katta sinov', '#7A4FB0')}
          {m(15, 'Mashq: vaqtsiz, izoh darhol chiqadi', 0, 'Mashq', '', true)}
        </div>
        {X > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border-[1.5px] border-chiz px-5 py-4">
            <p>
              <b className="text-sar">Xatolar daftarida {X} ta savol bor</b>
              <br />
              <span className="text-sust">To‘g‘ri javob bersangiz, savol daftardan o‘chadi.</span>
            </p>
            <Tugma onClick={xk}>Xatolar ustida ishlash</Tugma>
          </div>
        )}
      </Bolim>
      <Bolim className="!pt-0">
        <Sarlavha>Mavzu bo‘yicha</Sarlavha>
        <Mavzular />
      </Bolim>
      <Bolim className="!pt-0">
        <div className="grid gap-x-14 gap-y-5 md:grid-cols-2">
          <div>
            <h2>Daraja bo‘yicha</h2>
            <p className="mt-2 text-sust">15 tadan savol, 15 daqiqa.</p>
          </div>
          <div>
            {['Boshlang‘ich', 'O‘rta', 'Yuqori'].map((x, i) => (
              <div key={x} className="flex items-center justify-between border-b border-chiz py-2.5">
                <span>{x}</span>
                <Tugma kichik onClick={() => void b({ n: 15, sek: 900, l: i + 1, nm: x + ' daraja' })}>
                  Test
                </Tugma>
              </div>
            ))}
          </div>
        </div>
      </Bolim>
      <Bolim och>
        <div className="grid gap-x-14 gap-y-5 md:grid-cols-2">
          <div>
            <h2>Kengroq baza kerakmi?</h2>
            <p className="mt-2 text-sust">Boshqa test platformalarimiz alohida sahifada ochiladi.</p>
          </div>
          <div>
            {[
              ['Attestatsiya Level UP', '900+ savol, 28 ta variant, birinchisi bepul', 'https://level-up-ebon-six.vercel.app/'],
              ['Mock Exam', 'Attestatsiya formatidagi sinov imtihoni', 'https://attestatsiya-mock50.vercel.app/'],
            ].map((x) => (
              <div key={x[0]} className="flex items-center justify-between gap-3 border-b border-chiz py-2.5">
                <span>
                  <b className="text-sar">{x[0]}</b>
                  <br />
                  {x[1]}
                </span>
                <Tashqi href={x[2]} className={tugma('asosiy', true)}>
                  Ochish
                </Tashqi>
              </div>
            ))}
          </div>
        </div>
      </Bolim>
    </>
  );
}
const qol = (T: Test) => (T.p ? Math.floor((Date.now() - T.t0) / 1000) : Math.max(0, Math.ceil((T.end - Date.now()) / 1000)));
function Yechish({ T }: { T: Test }) {
  const [, yan] = useState(0),
    q = T.o[T.i],
    u = T.a[T.i],
    kor = T.p && u != null,
    n = T.o.length,
    oxir = T.i === n - 1;
  const bor = (i: number) => {
      if (i >= 0 && i < n) qoy('test', { ...T, i });
    },
    tanla = (j: number) => {
      if (kor || j >= q.v.length) return;
      const a = T.a.slice();
      a[T.i] = j;
      for (let i = 0; i < n; i++) a[i] ??= null;
      qoy('test', { ...T, a });
    };
  const tugat = () => {
      testYakunla(ol<Test>('test', T));
      scrollTo(0, 0);
    },
    tugatS = () => {
      const m = T.o.filter((_, i) => T.a[i] == null).length;
      if (m) sora(`${m} ta savolga javob berilmagan. Yakunlaysizmi?`, 'Yakunlash', tugat);
      else tugat();
    },
    keyin = () => (oxir ? tugatS() : bor(T.i + 1));
  useEffect(() => {
    const t = setInterval(() => {
      if (!T.p && qol(T) <= 0) {
        clearInterval(t);
        testYakunla(ol<Test>('test', T));
        xabar('Vaqt tugadi');
        scrollTo(0, 0);
      } else yan((x) => x + 1);
    }, 500);
    return () => clearInterval(t);
  }, [T]);
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open],[role=dialog]')) return;
      const j = e.key.length === 1 ? 'abcd'.indexOf(e.key.toLowerCase()) : -1;
      if (j >= 0) tanla(j);
      else if (e.key === 'ArrowRight' && !oxir) bor(T.i + 1);
      else if (e.key === 'ArrowLeft') bor(T.i - 1);
    };
    addEventListener('keydown', f);
    return () => removeEventListener('keydown', f);
  });
  return (
    <section className="min-h-[88vh] bg-och pb-14 pt-6">
      <div className="ich">
        <div className="flex items-baseline justify-between gap-4 text-sust">
          <span>
            {T.nm}: {T.i + 1}-savol, jami {n} ta
          </span>
          <b role="timer" className="font-serif text-[1.6rem] font-semibold tabular-nums text-sar">
            {daq(qol(T))}
          </b>
        </div>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-chiz">
          <i className="block h-full rounded-full bg-yashil transition-[width]" style={{ width: `${((T.i + 1) / n) * 100}%` }} />
        </div>
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_264px]">
          <div className="rounded-2xl bg-karta p-5 sm:p-7">
            <p className="inline-block rounded-full px-3 py-0.5 font-semibold text-white" style={{ background: mavzuRang(q.c) }}>
              {mavzuNom(q.c)}
            </p>
            <h1 className="mb-4 mt-3 !text-[1.35rem] !leading-snug">{q.q}</h1>
            <div className="grid gap-2">
              {q.v.map((x, j) => (
                <button
                  key={j}
                  type="button"
                  disabled={kor}
                  aria-pressed={u === j}
                  onClick={() => tanla(j)}
                  className={opR(kor && x === q.k, kor && u === j && x !== q.k, u === j)}
                >
                  <b className="w-4 text-sar">{HARF[j]}</b>
                  <span className="flex-1 [overflow-wrap:anywhere]">{x}</span>
                  {kor &&
                    (x === q.k ? (
                      <em className="font-semibold not-italic text-yashil">To‘g‘ri</em>
                    ) : (
                      u === j && <em className="font-semibold not-italic text-xato">Xato</em>
                    ))}
                </button>
              ))}
            </div>
            {kor && <p className="mt-3 rounded-lg bg-och px-3.5 py-3">{q.x}</p>}
            <div className="mt-5 flex justify-between">
              <Tugma tur="chiziq" disabled={!T.i} onClick={() => bor(T.i - 1)}>
                Oldingi
              </Tugma>
              <Tugma onClick={keyin}>{oxir ? 'Yakunlash' : 'Keyingi savol'}</Tugma>
            </div>
          </div>
          <aside>
            <h2 className="!text-[1.2rem]">Savollar</h2>
            <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(40px,1fr))] gap-1.5 lg:grid-cols-6">
              {T.o.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => bor(i)}
                  aria-label={`${i + 1}-savol${T.a[i] != null ? ', javob berilgan' : ''}`}
                  aria-current={i === T.i || undefined}
                  className={`h-10 rounded-lg border-[1.5px] font-semibold ${i === T.i ? 'border-sar text-sar' : 'border-transparent text-sust'} ${T.a[i] != null ? 'bg-yal' : 'bg-karta'}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="mt-3 flex gap-5 font-semibold text-yashil underline underline-offset-4">
              <button type="button" onClick={tugatS}>
                Testni yakunlash
              </button>
              <button
                type="button"
                onClick={() =>
                  sora('Testni to‘xtatasizmi? Natija saqlanmaydi.', 'To‘xtatish', () => {
                    yoz(`Testni to‘xtatdi: ${T.nm}`);
                    qoy('test', null);
                  })
                }
              >
                To‘xtatish
              </button>
            </div>
            <p className="mt-3 text-[.9rem] text-sust pointer-coarse:hidden">
              Klaviatura: A, B, C, D javob tanlaydi, o‘q tugmalari savolni almashtiradi.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
function NatijaK({ r }: { r: Yakun }) {
  const pc = Math.round((r.ok / r.n) * 100),
    xk = useXatolar(),
    h = useHisob();
  return (
    <>
      <Bolim>
        <div className="grid items-center gap-8 md:grid-cols-[200px_1fr]">
          <svg viewBox="0 0 200 200" role="img" aria-label={`${pc} foiz`} className="mx-auto w-44">
            <circle cx="100" cy="100" r="86" fill="none" strokeWidth="16" className="stroke-och" />
            <circle
              cx="100"
              cy="100"
              r="86"
              fill="none"
              strokeWidth="16"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray={`${pc} 100`}
              transform="rotate(-90 100 100)"
              className="stroke-yashil"
            />
            <text x="100" y="118" textAnchor="middle" fontSize="52" className="fill-sar font-serif font-semibold">
              {pc}%
            </text>
          </svg>
          <div>
            <h1>{pc >= 86 ? 'Ajoyib natija' : pc >= 60 ? 'Yaxshi, yana biroz mashq qiling' : 'Mavzularni takrorlab, qayta yeching'}</h1>
            <p className="mt-2 text-sust">
              {r.nm}: {r.n} ta savoldan {r.ok} tasi to‘g‘ri, {daq(r.s)} vaqt ketdi.
            </p>
            {h.holat === 'mehmon' && (
              <p className="mt-2 max-w-[60ch] text-sust">
                Natija hozircha faqat shu qurilmada.{' '}
                <Havola href="/royxatdan-otish" className="font-semibold text-yashil underline">
                  Hisob ochsangiz
                </Havola>
                , telefon va kompyuterda bir xil ko‘rinadi.
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Tugma onClick={() => yakunQoy(null)}>Yangi test</Tugma>
              {r.w.length > 0 && (
                <Tugma tur="chiziq" onClick={xk}>
                  Xatolarni qayta yechish
                </Tugma>
              )}
              <Tashqi
                className={tugma('chiziq')}
                href={`https://t.me/share/url?url=${encodeURIComponent(MANZIL)}&text=${encodeURIComponent(`Digital Ustoz platformasida “${r.nm}” dan ${pc}% natija oldim (${r.ok}/${r.n}). Siz ham sinab ko‘ring!`)}`}
              >
                Natijani ulashish
              </Tashqi>
              {h.holat === 'kirgan' && (
                <HTugma tur="chiziq" href="/kabinet">
                  Kabinet
                </HTugma>
              )}
            </div>
          </div>
        </div>
      </Bolim>
      <Bolim className="!pt-0">
        <h2 className="mb-3">Mavzular bo‘yicha</h2>
        <Foizlar q={foizQ(r.by)} />
      </Bolim>
      <Bolim className="!pt-0">
        <h2>{r.w.length ? 'Xatolar ustida ishlash' : 'Birorta ham xato yo‘q'}</h2>
        <ol className="mt-4 grid gap-2.5">
          {r.w.map((w, i) => (
            <li key={i} className="rounded-xl bg-och px-5 py-4">
              <b className="text-sar">{w.q}</b>
              <p className="mt-1.5">
                {w.u == null ? 'Javob berilmagan' : <s className="text-xato">{w.u}</s>} <strong className="ml-2 text-yashil">{w.c}</strong>
              </p>
              <p className="mt-1.5 text-sust">{w.x}</p>
            </li>
          ))}
        </ol>
      </Bolim>
    </>
  );
}
