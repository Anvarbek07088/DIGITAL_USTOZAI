'use client';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Karta } from '@/lib/fanlar';
import { fanRang, GURUHLAR } from '@/lib/fan-rang';
import { yoz } from '@/lib/faoliyat';
import { BOSH, qoy, useOmbor } from '@/lib/ombor';
import { past } from '@/lib/yordam';
import { Belgi } from './belgi';
import { FanMuqova } from './muqova';
import { xabar } from './oyna';
import { kirishKerak, useKirgan } from './talab';
import { Tashqi, Tugma, tugma } from './ui';
/** Kirmagan odamga PDF manzili berilmaydi, o'rniga hisob ochish taklifi chiqadi */
function Fayl({ href, className, children, amal }: { href: string; className: string; children: ReactNode; amal: string }) {
  return useKirgan() ? (
    <Tashqi href={href} className={className} amal={amal}>
      {children}
    </Tashqi>
  ) : (
    <button type="button" className={className} onClick={() => kirishKerak('darslik')}>
      {children}
    </button>
  );
}
const pdf = (g: number, s: string) => (/^https?:/.test(s) ? s : `https://static.oliygoh.uz/uploads/darsliklar/${g}/${s}.pdf`),
  oqi = (g: number, s: string) => (/^https?:/.test(s) ? s : `https://oliygoh.uz/darsliklar/oqish/${g}/${s}`);
export function Darslar({ kartalar, nom }: { kartalar: Karta[]; nom: string }) {
  const S = useOmbor<string[]>('dars', BOSH),
    [hammasi, sh] = useState<Karta[] | null>(null),
    [q, sq] = useState(''),
    [fan, sf] = useState(''),
    [sq1, ss] = useState(false),
    [gr, sg] = useState(0);
  const yukla = () => {
    if (!hammasi) void import('@/lib/fanlar').then((m) => sh(m.SINFLAR.flatMap(m.sinfKartalari)));
  };
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    if (p.get('fan')) sf(p.get('fan')!);
    if (p.has('saqlangan')) {
      ss(true);
      yukla();
    } /* eslint-disable-next-line */
  }, []);
  const kalit = (k: Karta) => `${k.sinf}|${k.fan[0]}`,
    w = past(q.trim());
  const A = useMemo(
    () =>
      sq1
        ? (hammasi ?? kartalar).filter((k) => S.includes(kalit(k)))
        : w
          ? (hammasi ?? kartalar).filter((k) => past(k.fan[0]).includes(w))
          : fan
            ? kartalar.filter((k) => k.fan[0] === fan)
            : kartalar,
    [sq1, w, fan, hammasi, kartalar, S],
  );
  const L = A.filter((k) => GURUHLAR[gr][1].test(k.fan[0]));
  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2.5">
        <Tugma
          tur={sq1 ? 'asosiy' : 'chiziq'}
          aria-pressed={sq1}
          onClick={() => {
            yukla();
            ss(!sq1);
            sq('');
            sf('');
            sg(0);
          }}
        >
          Saqlanganlar{S.length ? ` (${S.length})` : ''}
        </Tugma>
        <input
          className="maydon min-w-0 flex-[1_1_180px]"
          placeholder="Barcha sinflardan fan qidirish"
          aria-label="Fan qidirish"
          value={q}
          onFocus={yukla}
          onChange={(e) => {
            sq(e.target.value);
            sf('');
            ss(false);
            sg(0);
          }}
        />
      </div>
      <div className="rounded-2xl border-[1.5px] border-chiz bg-och p-4 max-sm:-mx-4 max-sm:rounded-none max-sm:border-x-0 max-sm:px-3 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2>{sq1 ? 'Saqlangan darsliklar' : w ? `“${q.trim()}” bo‘yicha` : nom}</h2>
            <p className="text-[.95rem] text-sust">{L.length} ta darslik</p>
          </div>
          <div role="group" aria-label="Fanlar guruhi" className="flex gap-1.5 overflow-x-auto max-sm:w-full sm:flex-wrap">
            {GURUHLAR.map(
              (x, i) =>
                A.some((k) => x[1].test(k.fan[0])) && (
                  <button
                    key={x[0]}
                    type="button"
                    aria-pressed={i === gr}
                    onClick={() => sg(i)}
                    className="min-h-9 shrink-0 rounded-full bg-karta px-3.5 text-[.95rem] font-medium aria-pressed:bg-asos aria-pressed:text-white"
                  >
                    {x[0]}
                  </button>
                ),
            )}
          </div>
        </div>
        {L.length ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {L.map((k) => {
              const [n, yil, F] = k.fan,
                id = kalit(k),
                on = S.includes(id),
                c = fanRang(n);
              return (
                <article
                  key={id}
                  className="relative grid grid-cols-[102px_minmax(0,1fr)] overflow-hidden rounded-xl bg-karta shadow-[0_1px_2px_rgb(25_27_33/.07)]"
                >
                  <div className="grid place-items-center px-3.5 py-4" style={{ background: `color-mix(in srgb,${c} 15%,var(--karta))` }}>
                    <FanMuqova sinf={k.sinf} fan={n} />
                  </div>
                  <div className="p-3.5">
                    <h3 className="pr-7">{n}</h3>
                    <p className="mb-2 mt-0.5 text-[.9rem] text-sust">
                      {k.sinf}-sinf, {yil}-yil nashri
                    </p>
                    {F.map(([s, mb]) => {
                      const p = s.match(/-(\d)-qism/)?.[1];
                      return (
                        <div key={s} className="mt-1.5 flex gap-1.5">
                          <Fayl
                            amal={`Darslikni yukladi: ${k.sinf}-sinf ${n}${p ? `, ${p}-qism` : ''}`}
                            href={pdf(k.sinf, s)}
                            className={tugma('chiziq', true, 'flex-1 !justify-start !px-2.5')}
                          >
                            <Belgi n="yukla" className="size-[18px]" />
                            <span className="text-left leading-tight">
                              {p ? p + '-qism' : 'Yuklash'}
                              <small className="block text-[.84rem] font-normal text-sust">PDF, {mb} MB</small>
                            </span>
                          </Fayl>
                          <Fayl
                            amal={`Darslikni o‘qishga ochdi: ${k.sinf}-sinf ${n}${p ? `, ${p}-qism` : ''}`}
                            href={oqi(k.sinf, s)}
                            className={tugma('chiziq', true, '!px-2.5')}
                          >
                            O‘qish
                          </Fayl>
                        </div>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={`${k.sinf}-sinf ${n} darsligini saqlash`}
                    onClick={() => {
                      qoy('dars', on ? S.filter((x) => x !== id) : [...S, id]);
                      yoz(`${on ? 'Saqlanganlardan oldi' : 'Darslikni saqladi'}: ${k.sinf}-sinf ${n}`);
                      xabar(on ? 'Saqlanganlardan olindi' : 'Darslik saqlandi');
                    }}
                    className={`absolute right-1 top-1.5 grid size-9 place-items-center rounded-lg hover:bg-och ${on ? 'text-yashil' : 'text-sust'}`}
                  >
                    <Belgi n="xat" className="size-5" tola={on} />
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="py-8 text-center text-sust">
            {sq1 ? 'Hali darslik saqlamagansiz. Kartadagi xatcho‘p belgisini bosing.' : 'Bu yerda darslik topilmadi.'}
          </p>
        )}
      </div>
    </>
  );
}
