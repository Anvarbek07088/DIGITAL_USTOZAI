export type Tur = 'asosiy' | 'chiziq' | 'sariq' | 'oq' | 'xavf';
const T: Record<Tur, string> = {
  asosiy: 'bg-sar text-fon border-sar hover:bg-yashil hover:border-yashil',
  chiziq: 'border-chiz text-sar hover:border-sar',
  sariq: 'bg-sariq border-sariq text-[#2b1d00] hover:bg-white hover:border-white',
  oq: 'border-white/45 text-white hover:bg-white hover:text-[#191b21]',
  xavf: 'border-xato text-xato hover:bg-xatof',
};
export const tugma = (t: Tur = 'asosiy', kichik = false, q = '') =>
  `inline-flex items-center justify-center gap-2 rounded-lg border-[1.5px] font-semibold text-center leading-tight no-underline transition-colors active:scale-[.98] disabled:opacity-45 disabled:pointer-events-none ${kichik ? 'min-h-[38px] px-3.5 py-1.5 text-[.93rem]' : 'min-h-[46px] px-5 py-2.5'} ${T[t]} ${q}`;
