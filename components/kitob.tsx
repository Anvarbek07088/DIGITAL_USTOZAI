'use client';
import { useEffect, useState } from 'react';
import { yoz } from '@/lib/faoliyat';
import { YOL86 } from '@/lib/kitob86';
import { BOSH, qoy, useOmbor } from '@/lib/ombor';
import { useSayt } from '@/lib/sayt';
import type { Kitob } from '@/lib/tur';
import { past, som, tgXabar } from '@/lib/yordam';
import { Belgi } from './belgi';
import { Muqova } from './muqova';
import { Oyna, xabar, Yopish } from './oyna';
import { qosh } from './savat';
import { Havola, Sarlavha, Tashqi, Tugma, tugma } from './ui';
type S = ReturnType<typeof useSayt>;
function Narx({ b, s }: { b: Kitob; s: S }) {
  return (
    <>
      {s.foiz > 0 && <s className="block whitespace-nowrap text-[.92rem] text-sust">{som(b.narx)}</s>}
      <b className="whitespace-nowrap text-[1.08rem] font-semibold text-sar">{som(s.yangiNarx(b.narx))}</b>
    </>
  );
}
const izoh = (b: Kitob) => `${b.tavsif}${b.format ? `. ${b.format}${b.bet && !/bet/.test(b.tavsif) ? `, ${b.bet} bet` : ''}` : ''}`;
function Yurak({ b, fav }: { b: Kitob; fav: string[] }) {
  const on = fav.includes(b.id);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${b.nom}: sevimlilarga`}
      onClick={() => {
        qoy('fav', on ? fav.filter((x) => x !== b.id) : [...fav, b.id]);
        yoz(`${on ? 'Sevimlilardan oldi' : 'Sevimlilarga qo‘shdi'}: ${b.nom}`);
        xabar(on ? 'Sevimlilardan olindi' : 'Sevimlilarga qo‘shildi');
      }}
      className={`grid size-[38px] shrink-0 place-items-center rounded-lg transition-colors hover:bg-och ${on ? 'text-[#c2412d] dark:text-[#ff9a85]' : 'text-sust'}`}
    >
      <Belgi n="yurak" tola={on} />
    </button>
  );
}
type QolipT = 'kichik' | 'katta';
/** Bir xil ramka: chapda muqova, o'ngda nomi, narxi va tugma. Kichigida "IC3 GS6" takrorlanmaydi */
function Qolip({ b, s, tur, fav, tanla }: { b: Kitob; s: S; tur: QolipT; fav: string[]; tanla: (b: Kitob) => void }) {
  const katta = tur === 'katta',
    nom = (katta ? b.nom : b.nom.replace(/^IC3 GS6 /, '')).replace(' — ', ', ');
  return (
    <article className={`flex rounded-xl border-[1.5px] border-chiz bg-karta ${katta ? 'gap-4 p-4' : 'gap-3.5 p-3'}`}>
      <button
        type="button"
        onClick={() => tanla(b)}
        aria-label={`${b.nom} haqida`}
        className={`shrink-0 self-start transition-transform duration-200 hover:-translate-y-0.5 ${katta ? 'w-[112px] sm:w-[124px]' : 'w-[84px]'}`}
      >
        <Muqova b={b} />
      </button>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className={katta ? '!text-[1.05rem] leading-snug' : '!text-[.97rem] leading-snug'}>
          <button type="button" onClick={() => tanla(b)} className="py-0.5 text-left hover:underline max-sm:py-1.5">
            {nom}
          </button>
        </h3>
        <p className={`mt-1 line-clamp-2 text-sust ${katta ? 'text-[.94rem]' : 'text-[.9rem] leading-snug'}`}>{katta ? izoh(b) : b.tavsif}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-2 leading-snug">
          <span>
            <Narx b={b} s={s} />
          </span>
          <span className="-mr-1.5 flex items-center">
            <Tugma kichik onClick={() => qosh(b)}>
              Savatga
            </Tugma>
            <Yurak b={b} fav={fav} />
          </span>
        </div>
      </div>
    </article>
  );
}
function Karta({ b, s, ixcham, fav, tanla }: { b: Kitob; s: S; ixcham?: boolean; fav: string[]; tanla: (b: Kitob) => void }) {
  return (
    <article className="flex flex-col">
      <button
        type="button"
        onClick={() => tanla(b)}
        aria-label={`${b.nom} haqida`}
        className="transition-transform duration-200 hover:-translate-y-1"
      >
        <Muqova b={b} />
      </button>
      <div className="flex flex-1 flex-col pt-3">
        <h3 className={ixcham ? 'text-[.95rem]' : 'text-[1rem]'}>{b.nom}</h3>
        {!ixcham && <p className="mt-1 line-clamp-2 text-[.92rem] text-sust max-sm:hidden">{izoh(b)}</p>}
        <div className="mt-auto pt-2 leading-snug">
          <Narx b={b} s={s} />
        </div>
        <div className="mt-2.5 flex items-center gap-1">
          <Tugma kichik className="flex-1" onClick={() => qosh(b)}>
            Savatga
          </Tugma>
          {!ixcham && <Yurak b={b} fav={fav} />}
        </div>
      </div>
    </article>
  );
}
export function Royxat({ list, ixcham, qolip, className }: { list: Kitob[]; ixcham?: boolean; qolip?: QolipT; className: string }) {
  const s = useSayt(),
    fav = useOmbor<string[]>('fav', BOSH),
    [b, sb] = useState<Kitob | null>(null);
  return (
    <>
      <div className={`grid ${className}`}>
        {list.map((x) =>
          qolip ? (
            <Qolip key={x.id} b={x} s={s} tur={qolip} fav={fav} tanla={sb} />
          ) : (
            <Karta key={x.id} b={x} s={s} ixcham={ixcham} fav={fav} tanla={sb} />
          ),
        )}
      </div>
      <Oyna ochiq={!!b} yop={() => sb(null)} className="w-[min(740px,calc(100%-32px))]">
        {b && (
          <>
            <div className="grid items-center gap-6 sm:grid-cols-[210px_1fr]">
              <div className="w-36 sm:w-auto">
                <Muqova b={b} />
              </div>
              <div>
                <h2 className="pr-8">{b.nom}</h2>
                <p className="mt-2 text-sust">{b.tavsif}.</p>
                <ul className="belgili my-3">
                  {b.format && <li>Format: {b.format}</li>}
                  {b.bet > 0 && <li>Hajmi: {b.bet} bet</li>}
                  <li>Buyurtmadan keyin Telegram orqali yuboriladi</li>
                </ul>
                <Narx b={b} s={s} />
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Tugma
                    onClick={() => {
                      qosh(b);
                      sb(null);
                    }}
                  >
                    Savatga
                  </Tugma>
                  <Tashqi className={tugma('chiziq')} href={tgXabar(s.admin, `Assalomu alaykum! “${b.nom}” haqida ma’lumot bersangiz.`)}>
                    Savol berish
                  </Tashqi>
                </div>
              </div>
            </div>
            <Yopish yop={() => sb(null)} />
          </>
        )}
      </Oyna>
    </>
  );
}
/** IC3 kitoblari Level 1, 2, 3 tartibida turadi */
const daraja = (b: Kitob) => +(b.nom.match(/Level (\d)/)?.[1] ?? 0),
  levelBoyicha = (a: Kitob, b: Kitob) => (a.tur === 'IC3 GS6' && b.tur === 'IC3 GS6' ? daraja(a) - daraja(b) : 0);
const top = (s: S, ids: string[]) => ids.map((i) => s.kitoblar.find((b) => b.id === i)).filter((b): b is Kitob => !!b);
export function BoshKitoblar() {
  const s = useSayt();
  return (
    <>
      <Sarlavha href="/kitoblar" h="Hamma kitoblar">
        {s.foiz ? `Kitoblar, ${s.foiz}% chegirma bilan` : 'Kitoblar'}
      </Sarlavha>
      {s.muddat && <p className="-mt-3 mb-4 text-sust">{s.muddat}</p>}
      <Royxat
        ixcham
        list={top(s, ['b12', 'b9', 'b10', 'b11', 'b1', 'b3'])}
        className="gap-x-4 gap-y-6 max-sm:-mx-4 max-sm:auto-cols-[38%] max-sm:grid-flow-col max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-2 max-sm:pt-1 max-sm:[scrollbar-width:none] sm:grid-cols-3 lg:grid-cols-6"
      />
    </>
  );
}
export function TurKitoblar({
  tur,
  ids,
  qolip,
  className = 'grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4',
}: {
  tur?: string;
  ids?: string[];
  qolip?: QolipT;
  className?: string;
}) {
  const s = useSayt();
  return <Royxat list={ids ? top(s, ids) : s.kitoblar.filter((b) => b.tur === tur).sort(levelBoyicha)} qolip={qolip} className={className} />;
}
const KAT = 'gap-4 md:grid-cols-2 lg:grid-cols-3',
  KICH = 'gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  BOSH_KITOB = 'b12';
/** Muallifning asosiy kitobi sahifa boshida */
function Asosiy({ b, s }: { b: Kitob; s: S }) {
  return (
    <section className="grid items-center grid-cols-[104px_minmax(0,1fr)] gap-x-4 gap-y-4 rounded-2xl bg-tun p-4 sm:gap-x-10 sm:gap-y-6 text-[#dcf4f8] sm:grid-cols-[190px_1fr] sm:p-8 lg:grid-cols-[210px_1fr_auto]">
      <div>
        <Muqova b={b} />
      </div>
      <div>
        <h2 className="!text-[clamp(1.3rem,2.6vw,2.1rem)] text-white">{b.nom}</h2>
        <p className="mt-1.5 max-w-[52ch] sm:mt-2.5 sm:text-[1.05rem]">{b.tavsif}.</p>
        <Havola href={YOL86} className="mt-2 inline-block py-1 font-semibold text-[#ffb3a6] sm:mt-3 underline underline-offset-4">
          Kitobdagi testlarni onlayn yechish
        </Havola>
      </div>
      <div className="max-sm:col-span-2 sm:col-start-2 lg:col-start-auto lg:min-w-[210px]">
        <p className="leading-tight">
          {s.foiz > 0 && <s className="mr-3 whitespace-nowrap">{som(b.narx)}</s>}
          {s.foiz > 0 && <span className="whitespace-nowrap font-semibold text-[#ffb3a6]">{s.foiz}% arzon</span>}
          <b className="mt-1 block whitespace-nowrap font-serif text-[2rem] font-semibold text-white">{som(s.yangiNarx(b.narx))}</b>
        </p>
        <div className="mt-3 flex gap-2.5 max-sm:[&>*]:flex-1 sm:mt-4 lg:grid">
          <Tugma tur="sariq" onClick={() => qosh(b)}>
            Savatga
          </Tugma>
          <Tashqi className={tugma('oq')} href={tgXabar(s.admin, `Assalomu alaykum! “${b.nom}” haqida ma’lumot bersangiz.`)}>
            Savol berish
          </Tashqi>
        </div>
      </div>
    </section>
  );
}
export function Dokon() {
  const s = useSayt(),
    fav = useOmbor<string[]>('fav', BOSH),
    [t, st] = useState('Hammasi'),
    [q, sq] = useState('');
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    if (p.get('q')) sq(p.get('q')!);
    if (p.get('tur')) st(p.get('tur')!);
  }, []);
  const K = s.kitoblar,
    sev = K.filter((b) => fav.includes(b.id)),
    L = (t === 'Hammasi' ? K : t === 'Sevimlilar' ? sev : K.filter((b) => b.tur === t)).filter((b) =>
      past(b.nom + b.tavsif).includes(past(q.trim())),
    ),
    javon = t === 'Hammasi' && !q.trim(),
    asosiy = K.find((b) => b.id === BOSH_KITOB),
    // IC3 to'plami katta va bir xil, shuning uchun oxirida, ixcham turadi
    turlar = [...new Set(K.map((b) => b.tur))].sort((a, b) => +(a === 'IC3 GS6') - +(b === 'IC3 GS6')),
    tab: [string, number][] = [
      ['Hammasi', K.length],
      ...turlar.map((x): [string, number] => [x, K.filter((b) => b.tur === x).length]),
      ['Sevimlilar', sev.length],
    ];
  return (
    <>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Kitob turi"
          className="-mx-4 flex gap-1.5 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {tab.map(([x, n]) => (
            <button
              key={x}
              type="button"
              aria-pressed={x === t}
              onClick={() => st(x)}
              className="group min-h-[44px] shrink-0 whitespace-nowrap rounded-full bg-karta px-4 font-semibold text-sar transition-colors hover:bg-chiz aria-pressed:bg-asos aria-pressed:text-white"
            >
              {x} <span className="font-normal text-sust group-aria-pressed:text-white">{n}</span>
            </button>
          ))}
        </div>
        <input
          type="search"
          className="maydon min-w-0 flex-[1_1_220px] lg:max-w-[320px]"
          placeholder="Kitob qidirish"
          aria-label="Kitob qidirish"
          value={q}
          onChange={(e) => sq(e.target.value)}
        />
      </div>
      {javon ? (
        <div className="grid gap-10 sm:gap-12">
          {asosiy && <Asosiy b={asosiy} s={s} />}
          {turlar.map((x) => {
            const G = K.filter((b) => b.tur === x && b.id !== BOSH_KITOB).sort(levelBoyicha),
              kichik = x === 'IC3 GS6';
            return (
              G.length > 0 && (
                <section key={x}>
                  <h2 className="mb-4">{x} kitoblari</h2>
                  <Royxat list={G} qolip={kichik ? 'kichik' : 'katta'} className={kichik ? KICH : KAT} />
                </section>
              )
            );
          })}
        </div>
      ) : L.length ? (
        <Royxat list={L} qolip="katta" className={KAT} />
      ) : (
        <p className="min-h-40 text-sust">
          {t === 'Sevimlilar' && !sev.length
            ? 'Hali sevimli kitob tanlamagansiz. Kitob yonidagi yurakchani bosing.'
            : 'Bu shartga mos kitob yo‘q. Qidiruvni tozalab ko‘ring.'}
        </p>
      )}
    </>
  );
}
