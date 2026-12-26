export const MANZIL = 'https://digitalustozai.vercel.app';
export const KANAL = 'https://t.me/Informatika_ic3_ser';
export const KANAL2 = 'https://t.me/Digital_Ustoz_AT';
export const YOUTUBE = 'https://www.youtube.com/@Digital_Ustoz';
/** YouTube havolasidan video belgisi, noto'g'ri bo'lsa bo'sh */
export const videoId = (h: string) => h.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})(?![\w-])/)?.[1] ?? '';
export const HARF = 'ABCDEF';
export const som = (n: number) =>
  Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+$)/g, ' ') + ' so‘m';
export const past = (s: string) => s.toLowerCase().replace(/[‘’'`ʻʼ]/g, '');
export const daq = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
export const sanaKor = (s: string) => s.split('-').reverse().join('.');
export const tgXabar = (admin: string, t: string) => `https://t.me/${admin}?text=${encodeURIComponent(t).replace(/'/g, '%27')}`;
/** Toshkent vaqti bo'yicha kun raqami */
export const bugun = () => Math.floor((Date.now() + 5 * 36e5) / 864e5);
/** Faqat ichki manzil yoki https havolani o'tkazadi */
export const havolaTozala = (h: string) => (/^(\/(?!\/)|https:\/\/)/.test(h) ? h : '/');
export const aralash = <T>(a: T[]): T[] => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
export const tasodif = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const OY = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
export const HAFTA = ['Yak', 'Du', 'Se', 'Cho', 'Pay', 'Ju', 'Sha'];
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const kunOl = (s: string) => new Date(s + 'T12:00:00');
export const kunYoz = (s: string) => {
  const d = kunOl(s);
  return `${d.getDate()}-${OY[d.getMonth()]}`;
};
