import { fanBelgi, fanRang } from '@/lib/fan-rang';
import type { Kitob } from '@/lib/tur';
export function Muqova({ b }: { b: Kitob }) {
  const [k = '', t = '', s = ''] = b.yozuv,
    kata = /^\d{2,4}\+?$/.test(s);
  return (
    <span className="relative block aspect-[3/4] overflow-hidden rounded-[4px_8px_8px_4px] bg-och shadow-[0_8px_18px_-10px_rgb(25_27_33/.55)]">
      <img src={`/muqova/${b.muqova}.svg`} alt="" loading="lazy" width={300} height={400} className="absolute inset-0 size-full" />
      <svg viewBox="0 0 300 400" role="img" aria-label={`${b.nom} muqovasi`} className="absolute inset-0 size-full">
        <g className="font-sans">
          <text x="24" y="38" fontSize="14" fontWeight="500" fill="#fff" opacity=".85">
            {k}
          </text>
          <text x="23" y="78" className="font-serif" fontWeight="600" fontSize={t.length > 11 ? 35 : 40} fill="#fff">
            {t}
          </text>
          <text x="24" y={kata ? 120 : 104} fontSize={kata ? 42 : 18} fontWeight="600" className={kata ? 'font-serif' : ''} fill="#FFC857">
            {s}
          </text>
        </g>
      </svg>
    </span>
  );
}
export function FanMuqova({ sinf, fan }: { sinf: number; fan: string }) {
  return (
    <span
      aria-hidden
      className="relative block aspect-[3/4] w-full overflow-hidden rounded-[3px_6px_6px_3px] shadow-[0_7px_14px_-6px_rgb(25_27_33/.5)]"
      style={{ background: fanRang(fan) }}
    >
      <span className="absolute left-[10%] top-[6%] font-serif text-[1.35rem] font-semibold leading-none text-white">
        {sinf}
        <small className="ml-1 font-sans text-[.55rem] font-normal opacity-85">sinf</small>
      </span>
      <img
        src={`/muqova/fan-${fanBelgi(fan)}.svg`}
        alt=""
        loading="lazy"
        width={60}
        height={60}
        className="absolute bottom-[8%] left-1/2 w-[62%] -translate-x-1/2"
      />
      <span className="absolute inset-y-0 left-0 w-[3%] bg-black/20" />
    </span>
  );
}
