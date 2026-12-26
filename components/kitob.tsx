'use client';
import { useEffect, useState } from 'react';
import { yoz } from '@/lib/faoliyat';
import { BOSH, qoy, useOmbor } from '@/lib/ombor';
import { useSayt } from '@/lib/sayt';
import type { Kitob } from '@/lib/tur';
import { past, som, tgXabar } from '@/lib/yordam';
import { Belgi } from './belgi';
import { Muqova } from './muqova';
import { Oyna, xabar, Yopish } from './oyna';
import { qosh } from './savat';
import { Sarlavha, Tashqi, Tugma, tugma } from './ui';
type S = ReturnType<typeof useSayt>;
function Narx({ b, s }: { b: Kitob; s: S }) {
  return (
    <>
      {s.foiz > 0 && <s className="block whitespace-nowrap text-[.88rem] text-sust">{som(b.narx)}</s>}
      <b className="whitespace-nowrap text-[1.08rem] font-semibold text-sar">{som(s.yangiNarx(b.narx))}</b>
    </>
  );
}
const izoh = (b: Kitob) => `${b.tavsif}${b.format ? `. ${b.format}${b.bet && !/bet/.test(b.tavsif) ? `, ${b.bet} bet` : ''}` : ''}`;
/** Ixcham qolip: chapda kichik muqova, o'ngda nomi, narxi va tugma. Hammasi bir xil o'lchamda */
function Qolip({ b, s, tanla }: { b: Kitob; s: S; tanla: (b: Kitob) => void }) {
  const nom = b.nom.replace(/^IC3 GS6 /, '').replace(' — ', ', ');
  return (
    <article className="flex gap-3.5 rounded-xl border-[1.5px] border-chiz bg-karta p-3">
      <button type="button" onClick={() => tanla(b)} aria-label={`${b.nom} haqida`} className="w-[84px] shrink-0 self-start">
        <Muqova b={b} />
      </button>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="!text-[.97rem] leading-snug">
          <button type="button" onClick={() => tanla(b)} className="text-left hover:underline">
            {nom}
          </button>
        </h3>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-2 leading-snug">
          <span>
            <Narx b={b} s={s} />
          </span>
          <Tugma kichik onClick={() => qosh(b)} aria-label={`${b.nom}: savatga`}>
            Savatga
          </Tugma>
        </div>
      </div>
    </article>
  );
}
function Karta({ b, s, ixcham, fav, tanla }: { b: Kitob; s: S; ixcham?: boolean; fav: string[]; tanla: (b: Kitob) => void }) {
  const on = fav.includes(b.id);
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
        {!ixcham && <p className="mt-1 line-clamp-2 text-[.88rem] text-sust max-sm:hidden">{izoh(b)}</p>}
        <div className="mt-auto pt-2 leading-snug">
          <Narx b={b} s={s} />
        </div>
        <div className="mt-2.5 flex items-center gap-1">
          <Tugma kichik className="flex-1" onClick={() => qosh(b)}>
            Savatga
          </Tugma>
          {!ixcham && (
            <button
              type="button"
              aria-pressed={on}
              aria-label={`${b.nom}: sevimlilarga`}
              onClick={() => {
                qoy('fav', on ? fav.filter((x) => x !== b.id) : [...fav, b.id]);
                yoz(`${on ? 'Sevimlilardan oldi' : 'Sevimlilarga qo‘shdi'}: ${b.nom}`);
                xabar(on ? 'Sevimlilardan olindi' : 'Sevimlilarga qo‘shildi');
              }}
              className={`grid size-10 place-items-center rounded-lg hover:bg-och ${on ? 'text-yashil' : 'text-sust'}`}
            >
              <Belgi n="yurak" tola={on} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
export function Royxat({ list, ixcham, qolip, className }: { list: Kitob[]; ixcham?: boolean; qolip?: boolean; className: string }) {
  const s = useSayt(),
    fav = useOmbor<string[]>('fav', BOSH),
    [b, sb] = useState<Kitob | null>(null);
  return (
    <>
      <div className={`grid ${className}`}>
        {list.map((x) =>
          qolip ? <Qolip key={x.id} b={x} s={s} tanla={sb} /> : <Karta key={x.id} b={x} s={s} ixcham={ixcham} fav={fav} tanla={sb} />,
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
        className="grid-cols-2 gap-x-4 gap-y-6 min-[480px]:grid-cols-3 lg:grid-cols-6"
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
  qolip?: boolean;
  className?: string;
}) {
  const s = useSayt();
  return <Royxat list={ids ? top(s, ids) : s.kitoblar.filter((b) => b.tur === tur)} qolip={qolip} className={className} />;
}
export function Dokon() {
  const s = useSayt(),
    fav = useOmbor<string[]>('fav', BOSH),
    [t, st] = useState('Hammasi'),
    [q, sq] = useState(''),
    [o, so] = useState('def');
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    if (p.get('q')) sq(p.get('q')!);
    if (p.get('tur')) st(p.get('tur')!);
  }, []);
  let L = s.kitoblar.filter(
    (b) => (t === 'Hammasi' || b.tur === t || (t === 'Sevimlilar' && fav.includes(b.id))) && past(b.nom + b.tavsif).includes(past(q)),
  );
  if (o !== 'def') L = [...L].sort((a, b) => (o === 'lo' ? a.narx - b.narx : b.narx - a.narx));
  return (
    <>
      <div className="mb-7 flex flex-wrap gap-2.5">
        <div role="group" aria-label="Kitob turi" className="flex flex-wrap gap-1.5">
          {['Hammasi', ...new Set(s.kitoblar.map((b) => b.tur)), 'Sevimlilar'].map((x) => (
            <button
              key={x}
              type="button"
              aria-pressed={x === t}
              onClick={() => st(x)}
              className="min-h-[46px] rounded-lg border-[1.5px] border-chiz px-4 font-semibold text-sar hover:border-sar aria-pressed:border-sar aria-pressed:bg-sar aria-pressed:text-fon"
            >
              {x}
            </button>
          ))}
        </div>
        <input
          className="maydon min-w-0 flex-[1_1_200px]"
          placeholder="Kitob qidirish"
          aria-label="Kitob qidirish"
          value={q}
          onChange={(e) => sq(e.target.value)}
        />
        <select className="maydon flex-[0_1_180px]" aria-label="Saralash" value={o} onChange={(e) => so(e.target.value)}>
          <option value="def">Odatiy tartib</option>
          <option value="lo">Avval arzoni</option>
          <option value="hi">Avval qimmati</option>
        </select>
      </div>
      {L.length ? (
        <Royxat list={L} className="grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5" />
      ) : (
        <p className="text-sust">
          {t === 'Sevimlilar' && !fav.length
            ? 'Hali sevimli kitob tanlamagansiz. Kitob yonidagi yurakchani bosing.'
            : 'Bu shartga mos kitob yo‘q. Qidiruvni tozalab ko‘ring.'}
        </p>
      )}
    </>
  );
}
