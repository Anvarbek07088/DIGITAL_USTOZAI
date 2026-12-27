'use client';
// Admin: sovg'a egalarini tasodifiy aniqlash. Sahna ekranni yozib olish uchun, unda Gmail ko'rinmaydi.
import { useEffect, useRef, useState } from 'react';
import type { Ishtirok } from '@/lib/admin';
import { BOSH_N, JAMI, SOVGALAR, TASALLI, VAQT, type Natijalar } from '@/lib/sovrin';
import { sora, xabar } from './oyna';
import { Aylanma } from './sovrin';
import { Tugma, tugma } from './ui';
const A = () => import('@/lib/admin');
const kut = (ms: number) => new Promise((o) => setTimeout(o, ms));
const tasodifiy = (n: number) => {
  const chek = Math.floor(2 ** 32 / n) * n;
  for (;;) {
    const x = crypto.getRandomValues(new Uint32Array(1))[0];
    if (x < chek) return x % n;
  }
};
export function SovrinAdmin({ men, xato }: { men: string; xato: (e: unknown) => void }) {
  const [I, sI] = useState<Ishtirok[] | null>(null),
    [N, sN] = useState<Natijalar>(BOSH_N),
    [M, sM] = useState<Natijalar>(BOSH_N),
    [aylan, sa] = useState(false),
    [oxirgi, so] = useState(''),
    [band, sb] = useState(false),
    [kor, sk] = useState(false),
    [ochil, sc] = useState(''),
    [hozir, sh] = useState(-1),
    [izla, si] = useState(''),
    [, yan] = useState(0),
    sahna = useRef<HTMLDivElement>(null),
    tirik = useRef(true);
  const mashq = Date.now() < VAQT,
    X = mashq ? M : N;
  const yukla = () =>
    A()
      .then((m) => Promise.all([m.ishtirokchilar(men), m.ochiqYukla<Natijalar>('sovrin')]))
      .then(([i, n]) => {
        sI(i);
        sN(n ?? BOSH_N);
      })
      .catch(xato);
  useEffect(() => {
    tirik.current = true;
    void yukla();
    const t = setInterval(() => yan((x) => x + 1), 1000);
    return () => {
      tirik.current = false;
      clearInterval(t);
    }; /* eslint-disable-next-line */
  }, []);
  const joriy = SOVGALAR.findIndex((s, i) => X.g.filter((x) => x[0] === i).length < s.soni),
    odam = new Map((I ?? []).map((x) => [x.raqam, x]));
  const saqla = async (q: Natijalar) => {
    if (mashq) return sM(q);
    await (await A()).ochiqSaqla('sovrin', q);
    sN(q);
  };
  /** Bitta raqamni tanlaydi. Yutganlar va almashtirilganlar qayta tushmaydi */
  const bitta = async (L: Ishtirok[], q: Natijalar, s: number, orin = -1): Promise<Natijalar | null> => {
    sh(s);
    const chiq = new Set([...q.g.map((x) => x[1]), ...q.y]),
      H = L.filter((x) => !chiq.has(x.raqam));
    if (!H.length) return null;
    const n = H[tasodifiy(H.length)].raqam;
    sa(true);
    await kut(1700);
    const g = q.g.slice(),
      y = q.y.slice();
    if (orin >= 0) {
      y.push(g[orin][1]);
      g[orin] = [s, n];
    } else g.push([s, n]);
    const z = { g, y, tugadi: g.length >= JAMI || H.length === 1 };
    // Avval serverga yoziladi, keyin ekranda ochiladi
    sc(n);
    await saqla(z);
    so(n);
    sa(false);
    // Raqam to'liq ochilguncha pastdagi ro'yxatda ko'rinmay turadi
    await kut(1150);
    sc('');
    await kut(900);
    return z;
  };
  const boshla = async (orin = -1) => {
    if (band) return;
    sb(true);
    try {
      let L = I ?? [],
        q = X;
      if (!mashq) {
        const m = await A(),
          [i, n] = await Promise.all([m.ishtirokchilar(men), m.ochiqYukla<Natijalar>('sovrin')]);
        L = i;
        q = n ?? BOSH_N;
        sI(i);
        sN(q);
      }
      if (orin >= 0) {
        if (!(await bitta(L, q, q.g[orin][0], orin))) xabar('Boshqa ishtirokchi qolmagan');
      } else {
        const s = SOVGALAR.findIndex((v, i) => q.g.filter((x) => x[0] === i).length < v.soni);
        while (s >= 0 && tirik.current && q.g.filter((x) => x[0] === s).length < SOVGALAR[s].soni) {
          const z = await bitta(L, q, s);
          if (!z) {
            xabar('Ishtirokchilar tugadi');
            break;
          }
          q = z;
        }
      }
    } catch (e) {
      sa(false);
      sc('');
      xato(e);
    }
    sh(-1);
    sb(false);
  };
  const tur = hozir >= 0 ? hozir : joriy,
    tugadi = hozir < 0 && (X.tugadi || joriy < 0),
    G0 = X.g.filter((x) => x[1] !== ochil),
    soni = G0.filter((x) => x[0] === tur).length;
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p>
          <b className="text-sar">{I ? `${I.length} kishi` : 'Yuklanmoqda…'}</b> {I && 'raqam oldi, sizdan tashqari.'}
          {mashq && ' Sovg‘alar 27-dekabr 18:00 da ochiladi, hozir faqat mashq qilasiz.'}
        </p>
        <Tugma tur="chiziq" kichik disabled={band} onClick={() => void yukla()}>
          Yangilash
        </Tugma>
      </div>
      <div ref={sahna} className="overflow-auto rounded-2xl bg-tun px-4 py-7 text-center text-white sm:px-8 sm:py-9">
        <h2 className="!text-[clamp(1.3rem,3vw,2.1rem)] text-white">
          {tugadi ? 'Sovg‘a egalari aniqlandi' : `${SOVGALAR[tur].belgi} ${SOVGALAR[tur].nom}`}
        </h2>
        <p className="mt-1.5 text-[#dcf4f8]">
          {mashq ? 'Mashq, natija saqlanmaydi. ' : ''}
          {tugadi ? `${X.g.length} ta g‘olib` : `${soni} / ${SOVGALAR[tur].soni} g‘olib`}
        </p>
        <div className="mt-6" aria-live="polite">
          <Aylanma n={oxirgi} aylan={aylan} katta />
        </div>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          {!tugadi && (
            <button type="button" disabled={band || !I?.length} onClick={() => void boshla()} className={tugma('sariq')}>
              {band ? 'Aniqlanmoqda…' : `${SOVGALAR[tur].soni - soni} ta g‘olibni aniqlash`}
            </button>
          )}
          {mashq && M.g.length > 0 && !band && (
            <button
              type="button"
              className={tugma('oq')}
              onClick={() => {
                sM(BOSH_N);
                so('');
              }}
            >
              Mashqni qaytadan boshlash
            </button>
          )}
          <button
            type="button"
            className={tugma('oq')}
            onClick={() =>
              void (document.fullscreenElement ? document.exitFullscreen() : sahna.current?.requestFullscreen())?.catch(() => {})
            }
          >
            To‘liq ekran
          </button>
        </div>
        {G0.length > 0 && (
          <div className="mx-auto mt-8 grid max-w-[1000px] gap-3 text-left sm:grid-cols-2">
            {SOVGALAR.map((s, i) => {
              const G = G0.filter((x) => x[0] === i);
              return (
                G.length > 0 && (
                  <div key={s.nom} className="rounded-xl bg-black/20 px-4 py-3">
                    <p className="font-semibold">
                      {s.belgi} {s.nom}
                    </p>
                    <p className="mt-2 flex flex-wrap gap-1.5">
                      {G.map(([, n]) => (
                        <b key={n} className="rounded-md bg-white px-2.5 py-0.5 text-[1.1rem] tabular-nums text-[#0a2e33]">
                          {n}
                        </b>
                      ))}
                    </p>
                  </div>
                )
              );
            })}
          </div>
        )}
      </div>
      {!mashq && N.g.length > 0 && I && (
        <section className="mt-5 rounded-xl border-[1.5px] border-chiz bg-karta p-5">
          <label className="block max-w-[320px] font-semibold text-sar">
            Raqamni tekshirish
            <input className="maydon mt-1.5 font-normal" inputMode="numeric" maxLength={4} placeholder="Masalan, 2243" value={izla} onChange={(e) => si(e.target.value.replace(/\D/g, ''))} />
          </label>
          <p className="mt-2 text-sust" aria-live="polite">
            {izla.length < 4
              ? 'Kimdir sovg‘a yoki chegirma so‘rasa, raqamini shu yerga yozing.'
              : (() => {
                  const o = odam.get(izla),
                    y = N.g.find((x) => x[1] === izla);
                  return !o ? 'Bunday raqam olinmagan.' : `${o.ism}, ${o.email}: ${y ? SOVGALAR[y[0]].nom : N.tugadi ? `${TASALLI}% chegirma` : 'hali yutmagan'}`;
                })()}
          </p>
        </section>
      )}
      {!mashq && N.g.length > 0 && (
        <section className="mt-5 rounded-xl border-[1.5px] border-chiz bg-karta p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="!text-[1.2rem]">G‘oliblar ro‘yxati</h2>
            <Tugma tur="chiziq" kichik onClick={() => sk(!kor)}>
              {kor ? 'Gmaillarni yashirish' : 'Ism va Gmailni ko‘rsatish'}
            </Tugma>
          </div>
          <p className="mt-1 max-w-[70ch] text-sust">
            Bir kishi bir nechta hisob ochgan bo‘lsa yoki javob bermasa, “Almashtirish” uning o‘rniga boshqa raqamni tasodifiy tanlaydi.
          </p>
          <ul className="mt-3">
            {N.g.map(([s, n], i) => (
              <li key={n} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-chiz py-2.5">
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  <b className="text-sar">{n}</b> {SOVGALAR[s].belgi} {SOVGALAR[s].nom}
                  {kor && (
                    <span className="block text-sust">{odam.has(n) ? `${odam.get(n)!.ism}, ${odam.get(n)!.email}` : 'Hisob o‘chirilgan'}</span>
                  )}
                </span>
                <Tugma
                  tur="xavf"
                  kichik
                  disabled={band}
                  onClick={() =>
                    sora(`${n} raqami sovg‘asiz qoladi, o‘rniga boshqasi tanlanadi. Almashtirasizmi?`, 'Almashtirish', () => void boshla(i))
                  }
                >
                  Almashtirish
                </Tugma>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
