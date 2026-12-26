'use client';
// YouTube'dagi attestatsiya darslari. Pleyer faqat bosilganda yuklanadi, sahifa og'irlashmaydi.
import { useRef, useState } from 'react';
import { yoz } from '@/lib/faoliyat';
import { useSayt } from '@/lib/sayt';
import { videoId, YOUTUBE } from '@/lib/yordam';
import { Tashqi } from './ui';
export function Videolar() {
  const D = useSayt().darslar.filter((d) => videoId(d.havola)),
    [i, si] = useState(0),
    [yur, sy] = useState(false),
    r = useRef<HTMLDivElement>(null),
    d = D[i] ?? D[0];
  if (!d) return null;
  const id = videoId(d.havola),
    och = (j: number) => {
      si(j);
      sy(true);
      yoz(`Videodarsni ochdi: ${j + 1}-dars, ${D[j].nom}`);
      const k = r.current?.getBoundingClientRect();
      if (k && k.top < 70) scrollBy({ top: k.top - 84 });
    };
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.65fr_1fr]">
      <div ref={r}>
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#0b1538]">
          {yur ? (
            <iframe
              key={id}
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
              title={`${i + 1}-dars: ${d.nom}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 size-full"
            />
          ) : (
            <button type="button" onClick={() => och(i)} aria-label={`${i + 1}-darsni ko‘rish: ${d.nom}`} className="group absolute inset-0">
              <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="size-full object-cover" />
              <span className="absolute left-1/2 top-1/2 grid size-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#c4211a] shadow-lg transition-transform group-hover:scale-105">
                <svg viewBox="0 0 24 24" aria-hidden className="ml-1 size-8 fill-white">
                  <path d="M6 4l14 8-14 8z" />
                </svg>
              </span>
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="!text-[1.2rem]">
            {i + 1}-dars. {d.nom}
          </h3>
          <Tashqi href={`https://www.youtube.com/watch?v=${id}`}>YouTube’da ochish</Tashqi>
        </div>
      </div>
      <div>
        <ol className="overflow-y-auto overscroll-contain rounded-2xl border-[1.5px] border-chiz bg-karta [scrollbar-width:thin] lg:max-h-[420px]">
          {D.map((x, j) => (
            <li key={x.havola} className="border-b border-chiz last:border-0">
              <button
                type="button"
                onClick={() => och(j)}
                aria-current={i === j || undefined}
                className="flex min-h-[58px] w-full items-center gap-3.5 px-4 py-2.5 text-left transition-colors hover:bg-och aria-[current]:bg-yal"
              >
                <b className="w-6 shrink-0 text-center font-serif text-[1.25rem] font-semibold text-sar">{j + 1}</b>
                <span className="flex-1 font-medium leading-snug text-sar">{x.nom}</span>
                {x.vaqt && <span className="shrink-0 text-[.9rem] tabular-nums text-sust">{x.vaqt}</span>}
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sust">
          Yangi darslar <Tashqi href={YOUTUBE}>YouTube kanalimizda</Tashqi> chiqib boradi.
        </p>
      </div>
    </div>
  );
}
