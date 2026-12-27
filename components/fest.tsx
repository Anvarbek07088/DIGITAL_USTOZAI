'use client';
// Qishki bezak: 10-dekabrdan 14-yanvargacha o'zi yonadi (sinf app/layout.tsx dagi kichik skriptda qo'yiladi)
import { useEffect, useRef, useState } from 'react';
import { VAQT } from '@/lib/sovrin';
import { qoy, useMijoz, useOmbor } from '@/lib/ombor';
const festmi = () => document.documentElement.classList.contains('fest');
const yil = () => {
  const n = new Date(Date.now() + 5 * 36e5);
  return n.getUTCMonth() > 5 ? n.getUTCFullYear() + 1 : n.getUTCFullYear();
};
const qoldi = () => Math.max(0, Math.floor((new Date(`${yil()}-01-01T00:00:00+05:00`).getTime() - Date.now()) / 1000));
function Archa({ x, y, k }: { x: number; y: number; k: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-5 0H5V14H-5Z" fill="#6B4A2E" />
      <path d="M0-92L26-52H14L36-24H20L44 4H-44L-20-24H-36L-14-52H-26Z" fill="#1E5F47" />
      <path
        d="M0-92L15-69 6-73 0-67-7-73-15-69ZM-36-24L-25-38-12-30 0-37 13-30 25-38 36-24 20-26 8-19-8-25-20-19ZM-44 4L-31-11-14-3 0-10 15-3 31-11 44 4Z"
        fill="#fff"
      />
    </g>
  );
}
export function Manzara() {
  const mijoz = useMijoz(),
    qor = useOmbor<boolean | null>('qor', null),
    r = useRef<HTMLCanvasElement>(null);
  const yon = mijoz && festmi(),
    ishla = yon && (qor ?? !matchMedia('(prefers-reduced-motion:reduce)').matches);
  useEffect(() => {
    const c = r.current;
    if (!c || !ishla) return;
    const x = c.getContext('2d')!;
    let f = 0,
      W = 0,
      H = 0,
      P: { x: number; y: number; r: number; v: number; a: number }[] = [];
    const olcha = () => {
      W = c.width = c.offsetWidth;
      H = c.height = c.offsetHeight;
      P = Array.from({ length: Math.min(60, Math.round(W / 20)) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.2 + Math.random() * 2.6,
        v: 0.25 + Math.random() * 0.6,
        a: Math.random() * 6.3,
      }));
    };
    const chiz = () => {
      f = requestAnimationFrame(chiz);
      if (document.hidden || scrollY > H + 80) return;
      x.clearRect(0, 0, W, H);
      x.fillStyle = '#fff';
      for (const p of P) {
        p.y += p.v;
        p.a += 0.012;
        p.x += Math.sin(p.a) * 0.25;
        if (p.y > H + 5) {
          p.y = -5;
          p.x = Math.random() * W;
        }
        x.globalAlpha = 0.45 + p.r / 8;
        x.beginPath();
        x.arc(p.x, p.y, p.r, 0, 7);
        x.fill();
      }
    };
    olcha();
    chiz();
    addEventListener('resize', olcha);
    return () => {
      cancelAnimationFrame(f);
      removeEventListener('resize', olcha);
      x.clearRect(0, 0, W, H);
    };
  }, [ishla]);
  if (!yon) return null;
  return (
    <>
      <canvas ref={r} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
      <svg
        viewBox="0 0 1440 130"
        preserveAspectRatio="xMinYMax slice"
        aria-hidden
        className="absolute -bottom-px left-0 h-[66px] w-full overflow-visible sm:h-[84px]"
      >
        <path className="fill-[#eefafc] dark:fill-[#14393f]" d="M0 74C190 22 380 30 610 72S1080 112 1440 44V130H0Z" />
        <Archa x={70} y={72} k={0.8} />
        <Archa x={142} y={64} k={0.56} />
        <Archa x={1322} y={72} k={0.62} />
        <Archa x={1392} y={66} k={0.9} />
        <path className="fill-fon" d="M0 104C260 64 520 82 780 104S1230 118 1440 88V131H0Z" />
      </svg>
      <button
        type="button"
        onClick={() => qoy('qor', !ishla)}
        className="absolute bottom-0 right-4 z-[3] min-h-8 px-2 text-[.84rem] text-sust underline underline-offset-2"
      >
        {ishla ? 'Qorni to‘xtatish' : 'Qor yog‘dirish'}
      </button>
    </>
  );
}
export function Tabrik() {
  const mijoz = useMijoz(),
    // Sovg‘a hisoblagichi ishlab turganda ikkinchi soat chiqmaydi
    yon = mijoz && festmi() && Date.now() > VAQT,
    [l, sl] = useState(0);
  useEffect(() => {
    if (!yon) return;
    const f = () => sl(qoldi());
    f();
    const t = setInterval(f, 1000);
    return () => clearInterval(t);
  }, [yon]);
  if (!yon) return null;
  return (
    <section className="pt-5">
      <div className="ich">
        <div className="relative flex flex-wrap items-center justify-between gap-x-8 gap-y-3 overflow-hidden rounded-2xl bg-tun px-5 py-4 sm:py-5 text-white sm:px-7">
          <svg
            viewBox="0 0 200 200"
            aria-hidden
            className="absolute -right-8 -top-12 w-[200px] fill-none stroke-white opacity-15"
            strokeWidth={5}
            strokeLinecap="round"
          >
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <path key={a} transform={`rotate(${a} 100 100)`} d="M100 100V12M100 34L82 18M100 34L118 18M100 60L76 40M100 60L124 40" />
            ))}
          </svg>
          <div className="relative flex-[1_1_300px]">
            <h2 className="text-white">Yangi {yil()}-yil muborak!</h2>
            <p className="mt-1 text-white max-sm:hidden">Aziz ustozlar, yangi yil sizga sog‘lik, xotirjamlik va yuksak natijalar olib kelsin.</p>
          </div>
          {l > 0 && (
            <div role="timer" aria-label="Yangi yilgacha qolgan vaqt" className="relative flex flex-1 gap-1.5 sm:flex-none">
              {(
                [
                  [Math.floor(l / 86400), 'kun'],
                  [Math.floor(l / 3600) % 24, 'soat'],
                  [Math.floor(l / 60) % 60, 'daqiqa'],
                  [l % 60, 'soniya'],
                ] as const
              ).map(([n, t]) => (
                <span
                  key={t}
                  className="grid min-w-14 flex-1 justify-items-center rounded-lg bg-white px-1.5 pb-1.5 pt-2 text-[.84rem] text-[#3a575e]"
                >
                  <b className="font-serif text-[1.35rem] leading-tight tabular-nums text-[#0a2e33]">{n}</b>
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
