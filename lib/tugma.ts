export type Tur = 'asosiy' | 'chiziq' | 'sariq' | 'oq' | 'toq' | 'xavf';
const T: Record<Tur, string> = {
  asosiy: 'bg-asos text-white border-asos hover:bg-asosh hover:border-asosh',
  chiziq: 'border-chiq text-sar hover:border-asos hover:text-asosm',
  sariq: 'bg-sariq border-sariq text-[#2b0a05] hover:bg-[#ff8a78] hover:border-[#ff8a78]',
  oq: 'border-white/45 text-white hover:bg-white hover:text-[#0a2e33]',
  toq: 'bg-[#0a2e33] border-[#0a2e33] text-white hover:bg-[#17474e] hover:border-[#17474e]',
  xavf: 'border-xato text-xato hover:bg-xatof',
};
export const tugma = (t: Tur = 'asosiy', kichik = false, q = '') =>
  `inline-flex items-center justify-center gap-2 rounded-lg border-[1.5px] font-semibold text-center leading-tight no-underline transition-colors active:scale-[.98] disabled:opacity-45 disabled:pointer-events-none ${kichik ? 'min-h-10 px-3.5 py-1.5 text-[.95rem]' : 'min-h-[46px] px-5 py-2.5'} ${T[t]} ${q}`;
