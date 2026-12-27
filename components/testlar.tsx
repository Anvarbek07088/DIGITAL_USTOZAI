'use client';
import { useEffect, useRef, useState } from 'react';
import { MAVZULAR, mavzuNom, mavzuRang } from '@/lib/mavzular';
import { yoz } from '@/lib/faoliyat';
import { BOSH, BOSHOB, ol, qoy, useMijoz, useOmbor } from '@/lib/ombor';
import { testYakunla, useTestBoshla, useXatolar, useYakun, yakunQoy, type TestSoz, type Yakun } from '@/lib/test';
import { useHisob } from '@/lib/hisob';
import type { Kun, Mavzu, Natija, Savol, Test } from '@/lib/tur';
import { bugun, daq, HARF, MANZIL } from '@/lib/yordam';
import { Belgi } from './belgi';
import { sora, xabar } from './oyna';
import { Karta86 } from './kitob86';
import { useKirgan } from './talab';
import { YOL86 } from '@/lib/kitob86';
import { Bolim, Foizlar, Havola, HTugma, Sarlavha, Tashqi, Tugma, tugma } from './ui';
export const foizQ = (K: Mavzu) =>
  Object.keys(K)
    .filter(mavzuNom)
    .map((c) => ({ nom: mavzuNom(c), pc: Math.round((K[c][0] / K[c][1]) * 100) }))
    .map((x) => ({ ...x, rang: x.pc < 50 ? 'var(--xato)' : x.pc < 75 ? '#c27803' : 'var(--yashil)' }));
/** Barcha bepul savollar bitta testda, javob va izoh darhol chiqadi */
const BEPUL: TestSoz = { n: 0, sek: 0, mashq: true, hamma: true, nm: 'Bepul test' };
export function BoshlaTugma({
  soz = BEPUL,
  tur,
  kichik,
  children,
  className,
}: {
  soz?: TestSoz;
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
export function BepulTest({ soni }: { soni: number }) {
  const T = useOmbor<Test | null>('test', null),
    H = useOmbor<Natija[]>('his', BOSH).filter((x) => x.m === BEPUL.nm),
    X = useOmbor<Savol[]>('xato', BOSH).length,
    mijoz = useMijoz(),
    kirgan = useKirgan(),
    xk = useXatolar(),
    o = H[H.length - 1],
    davom = mijoz && kirgan && !!T?.o?.length;
  return (
    <section className="flex flex-col rounded-2xl bg-karta p-5 shadow-[0_18px_44px_-30px_rgb(10_46_51/.5)] sm:p-7">
      <h2 className="!text-[1.2rem] sm:!text-[1.6rem]">Bepul test</h2>
      <p className="mt-3">
        {soni} ta savol, {MAVZULAR.length} ta mavzu, hammasi bitta testda. Vaqt cheklanmagan, javob va izoh darhol chiqadi. Istagan payt yakunlaysiz, natija yechgan
        savollaringizdan hisoblanadi.
      </p>
      <ul className="belgili mt-3 grid grid-cols-2 gap-x-6 max-sm:hidden">
        {MAVZULAR.map((m) => (
          <li key={m.id}>{m.nom}</li>
        ))}
      </ul>
      {mijoz && o && (
        <p className="mt-3 text-sust">
          Oxirgi natija: {o.n} ta savoldan {o.ok} tasi to‘g‘ri, {o.pc}%
        </p>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-5">
        {davom ? <HTugma href="/testlar">Testni davom ettirish</HTugma> : <BoshlaTugma>Testni boshlash</BoshlaTugma>}
        {mijoz && X > 0 && !davom && (
          <button type="button" onClick={xk} className="font-semibold text-asosm underline underline-offset-4">
            Xatolar ustida ishlash ({X})
          </button>
        )}
      </div>
    </section>
  );
}
/** Bepul va pullik test yonma-yon */
export function TestKartalar({ soni }: { soni: number }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <BepulTest soni={soni} />
      <Karta86 />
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
    <div className="flex min-h-[372px] flex-col rounded-2xl bg-karta p-5 shadow-[0_18px_44px_-26px_rgb(10_46_51/.55)] sm:p-6">
      <div className="flex justify-between gap-3 text-[.95rem]">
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
                className="mt-3 self-start font-semibold text-asosm underline underline-offset-4"
                onClick={() => void b(BEPUL)}
              >
                Bepul testni boshlash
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
export function TestSahifa({ soni }: { soni: number }) {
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
  return <Tanlash soni={soni} />;
}
function Tanlash({ soni }: { soni: number }) {
  return (
    <div className="bg-och">
      <div className="ich pb-10 pt-8 sm:pb-14 sm:pt-10">
        <h1 className="mb-6">Testlar</h1>
        <TestKartalar soni={soni} />
        <p className="mt-6 text-sust">
          Boshqa test platformalarimiz: <Tashqi href="https://level-up-ebon-six.vercel.app/">Attestatsiya Level UP</Tashqi> va{' '}
          <Tashqi href="https://attestatsiya-mock50.vercel.app/">Mock Exam</Tashqi>
        </p>
      </div>
    </div>
  );
}
/** Savoldagi dastur kodi va jadval */
function KodJadval({ kod, jad, className = '' }: { kod?: string; jad?: string[][]; className?: string }) {
  return (
    <>
      {kod && (
        <pre
          className={`overflow-x-auto rounded-lg bg-tun px-4 py-3 font-mono text-[.95rem] leading-relaxed text-[#e2f2f5] ${kod.includes('\n') ? '' : 'whitespace-pre-wrap'} ${className}`}
        >
          {kod}
        </pre>
      )}
      {jad && (
        <div className={`overflow-x-auto ${className}`}>
          <table className="border-collapse text-[.95rem]">
            <tbody>
              {jad.map((r, i) => (
                <tr key={i}>
                  {r.map((x, j) => (
                    <td
                      key={j}
                      className={`min-w-11 border border-chiz px-3 py-1.5 ${i ? 'bg-karta' : 'bg-och font-semibold text-sar'} ${!j && !jad[0][0] ? 'bg-och font-semibold text-sar' : ''}`}
                    >
                      {x}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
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
      if (T.p && m === n) xabar('Avval kamida bitta savolga javob bering');
      else if (m)
        sora(
          T.p
            ? `${n - m} ta savol yechdingiz, ${m} tasi qoldi. Natija yechilgan savollardan hisoblanadi. Yakunlaysizmi?`
            : `${m} ta savolga javob berilmagan. Yakunlaysizmi?`,
          'Yakunlash',
          tugat,
        );
      else tugat();
    },
    toxtat = () =>
      sora('Testni to‘xtatasizmi? Natija saqlanmaydi.', 'To‘xtatish', () => {
        yoz(`Testni to‘xtatdi: ${T.nm}`);
        qoy('test', null);
      });
  // Raqamlar ro'yxati joriy savolga o'zi suriladi, sahifa joyidan qimirlamaydi
  const rk = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const k = rk.current,
      e = k?.children[T.i] as HTMLElement | undefined;
    if (!k || !e) return;
    const y = e.offsetTop - k.offsetTop;
    if (y < k.scrollTop || y + e.offsetHeight > k.scrollTop + k.clientHeight) k.scrollTop = y - k.clientHeight / 2 + e.offsetHeight / 2;
  }, [T.i]);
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
            <p
              className="inline-block rounded-full px-3 py-0.5 font-semibold text-white"
              style={{ background: q.b ? '#0a2e33' : mavzuRang(q.c) }}
            >
              {q.b ? T.nm.replace('86+: ', '') : mavzuNom(q.c)}
            </p>
            <h1 className="mb-4 mt-3 !text-[1.35rem] !leading-snug [overflow-wrap:anywhere]">{q.q}</h1>
            <KodJadval kod={q.kod} jad={q.jad} className="mb-4" />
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
            {kor && q.x && <p className="mt-3 rounded-lg bg-och px-3.5 py-3">{q.x}</p>}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
              <Tugma tur="chiziq" disabled={!T.i} onClick={() => bor(T.i - 1)} className="sm:mr-auto">
                Oldingi
              </Tugma>
              <Tugma tur="chiziq" onClick={toxtat} className="max-sm:order-3">
                To‘xtatish
              </Tugma>
              <Tugma tur={oxir ? 'asosiy' : 'chiziq'} onClick={tugatS} className={`whitespace-nowrap max-sm:!px-2 ${oxir ? '' : 'max-sm:order-4'}`}>
                Testni yakunlash
              </Tugma>
              {!oxir && <Tugma onClick={() => bor(T.i + 1)}>Keyingi savol</Tugma>}
            </div>
          </div>
          <aside>
            <h2 className="!text-[1.2rem]">Savollar</h2>
            <div
              ref={rk}
              className="mt-3 grid max-h-[162px] grid-cols-[repeat(auto-fill,minmax(40px,1fr))] gap-1.5 overflow-y-auto overscroll-contain pr-2 [scrollbar-width:thin] lg:max-h-[300px] lg:grid-cols-5"
            >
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
            <p className="mt-3 text-[.94rem] text-sust pointer-coarse:hidden">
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
                <Havola href="/royxatdan-otish" className="font-semibold text-asosm underline">
                  Hisob ochsangiz
                </Havola>
                , telefon va kompyuterda bir xil ko‘rinadi.
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-2.5">
              {r.b ? <HTugma href={YOL86}>86+ testlariga qaytish</HTugma> : <Tugma onClick={() => yakunQoy(null)}>Yangi test</Tugma>}
              {r.w.length > 0 && !r.b && (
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
      {!r.b && (
        <Bolim className="!pt-0">
          <h2 className="mb-3">Mavzular bo‘yicha</h2>
          <Foizlar q={foizQ(r.by)} />
        </Bolim>
      )}
      <Bolim className="!pt-0">
        <h2>{r.w.length ? 'Xatolar ustida ishlash' : 'Birorta ham xato yo‘q'}</h2>
        <ol className="mt-4 grid gap-2.5">
          {r.w.map((w, i) => (
            <li key={i} className="rounded-xl bg-och px-5 py-4">
              <b className="text-sar">{w.q}</b>
              <KodJadval kod={w.kod} jad={w.jad} className="mt-2.5" />
              <p className="mt-1.5">
                {w.u == null ? 'Javob berilmagan' : <s className="text-xato">{w.u}</s>} <strong className="ml-2 text-yashil">{w.c}</strong>
              </p>
              {w.x && <p className="mt-1.5 text-sust">{w.x}</p>}
            </li>
          ))}
        </ol>
      </Bolim>
    </>
  );
}
