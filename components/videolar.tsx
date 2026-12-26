'use client';
// YouTube'dagi attestatsiya darslari. Pleyer faqat bosilganda yuklanadi, sahifa og'irlashmaydi.
import { useRef, useState } from 'react';
import { yoz } from '@/lib/faoliyat';
import { useSayt } from '@/lib/sayt';
import { videoId, YOUTUBE } from '@/lib/yordam';
import { Tashqi, tugma } from './ui';
const sek = (v: string) => v.split(':').reduce((a, x) => a * 60 + (Number(x) || 0), 0);
function Ijro({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-current ${className ?? ''}`}>
      <path d="M7 4.500v15a1 1 0 0 0 1.500.860l12-7.500a1 1 0 0 0 0-1.720l-12-7.500A1 1 0 0 0 7 4.500z" />
    </svg>
  );
}
function Yangramoqda() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-current">
      <path d="M4 10h4v10H4zM10 4h4v16h-4zM16 13h4v7h-4z" />
    </svg>
  );
}
export function Videolar() {
  const D = useSayt().darslar.filter((d) => videoId(d.havola)),
    [i, si] = useState(0),
    [yur, sy] = useState(false),
    r = useRef<HTMLDivElement>(null),
    rk = useRef<HTMLOListElement>(null),
    d = D[i] ?? D[0];
  if (!d) return null;
  const id = videoId(d.havola),
    och = (j: number) => {
      si(j);
      sy(true);
      yoz(`Videodarsni ochdi: ${j + 1}-dars, ${D[j].nom}`);
      // Ro'yxat tanlangan darsga suriladi, keyingisi ham ko'rinib turadi
      const q = rk.current,
        e = q?.children[j] as HTMLElement | undefined;
      if (q && e) q.scrollTo({ top: e.offsetTop - q.offsetTop - e.offsetHeight, behavior: 'smooth' });
      const k = r.current?.getBoundingClientRect();
      if (k && k.top < 70) scrollBy({ top: k.top - 84 });
    };
  const daqiqa = Math.round(D.reduce((a, x) => a + sek(x.vaqt), 0) / 60);
  return (
    <div className="overflow-hidden rounded-2xl bg-[#e6edfd] dark:bg-[#1d2b60] max-sm:-mx-4 max-sm:rounded-none lg:grid lg:grid-cols-[1.75fr_1fr]">
      <div ref={r}>
        <div className="relative aspect-video bg-black">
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
              <span className="absolute inset-0 grid place-items-center bg-black/25">
                <span className="flex min-h-14 items-center gap-2.5 rounded-full bg-[#e02f2f] py-3 pl-6 pr-7 text-[1.1rem] font-semibold text-white transition-colors group-hover:bg-[#c4211a]">
                  <Ijro className="size-6" />
                  Darsni ko‘rish
                </span>
              </span>
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-4 sm:px-5">
          <div className="min-w-0 flex-[1_1_260px]">
            <h3 className="!text-[1.2rem]">
              {i + 1}-dars. {d.nom}
            </h3>
            <Tashqi
              href={`https://www.youtube.com/watch?v=${id}`}
              className="mt-1 inline-block py-1 text-[.95rem] underline underline-offset-4 hover:text-sar"
            >
              YouTube’da ochish
            </Tashqi>
          </div>
          {i < D.length - 1 && (
            <button type="button" onClick={() => och(i + 1)} className={tugma('asosiy', true)}>
              Keyingi dars
              <Ijro className="size-4" />
            </button>
          )}
        </div>
      </div>
      <div className="relative border-[#c9d6f7] dark:border-white/15 max-lg:border-t lg:border-l">
        <div className="flex flex-col lg:absolute lg:inset-0">
          <div className="flex items-center gap-3 border-b border-[#c9d6f7] dark:border-white/15 px-4 py-3.5">
            <span className="grid h-8 w-11 shrink-0 place-items-center rounded-lg bg-[#e02f2f] text-white">
              <Ijro className="size-4" />
            </span>
            <p className="leading-snug">
              <b className="font-semibold text-sar">{D.length} ta video dars</b>
              {daqiqa > 0 && <span className="block text-[.94rem]">Jami {daqiqa} daqiqa, bepul</span>}
            </p>
          </div>
          <ol
            ref={rk}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 [scrollbar-color:#9db3ea_transparent] [scrollbar-width:thin] max-lg:max-h-[390px]">
            {D.map((x, j) => (
              <li key={x.havola}>
                <button
                  type="button"
                  onClick={() => och(j)}
                  aria-current={i === j || undefined}
                  aria-label={`${j + 1}-dars: ${x.nom}, video ${x.vaqt}`}
                  className="group flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-white/60 aria-[current]:bg-white dark:hover:bg-white/8 dark:aria-[current]:bg-white/14"
                >
                  <span className="relative aspect-video w-[104px] sm:w-[118px] shrink-0 overflow-hidden rounded-lg bg-tun">
                    <img
                      src={`https://i.ytimg.com/vi/${videoId(x.havola)}/mqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      width={118}
                      height={66}
                      className="size-full object-cover"
                    />
                    <span className="absolute inset-0 grid place-items-center">
                      <span
                        className={`grid size-8 place-items-center rounded-full text-white transition-colors group-hover:bg-[#e02f2f] ${i === j ? 'bg-[#e02f2f]' : 'bg-black/65'}`}
                      >
                        {i === j && yur ? <Yangramoqda /> : <Ijro className="size-4" />}
                      </span>
                    </span>
                    {x.vaqt && (
                      <span className="absolute bottom-1 right-1 rounded bg-black/85 px-1.5 text-[.8rem] font-semibold leading-[1.45] tabular-nums text-white">
                        {x.vaqt}
                      </span>
                    )}
                  </span>
                  <span className="min-w-0 flex-1 leading-snug">
                    <span className={`block text-[.9rem] ${i === j && yur ? 'font-semibold text-[#c4211a] dark:text-[#ff9a85]' : ''}`}>
                      {j + 1}-dars{i === j && yur ? ', hozir ochiq' : ''}
                    </span>
                    <b className="font-medium text-sar">{x.nom}</b>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <Tashqi
            href={YOUTUBE}
            className="block border-t border-[#c9d6f7] dark:border-white/15 px-4 py-3 text-center font-semibold text-sar hover:bg-white/60 dark:hover:bg-white/8"
          >
            YouTube kanalimizga obuna bo‘lish
          </Tashqi>
        </div>
      </div>
    </div>
  );
}
