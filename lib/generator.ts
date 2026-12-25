// Har safar yangi sonlar bilan tuziladigan masalalar
import type { Savol } from './tur';
import { tasodif as rnd } from './yordam';
const xato = (k: string | number, f: () => string | number): [string, string, string] => {
  const s = new Set([String(k)]);
  let g = 0;
  while (s.size < 4 && g++ < 200) s.add(String(f()));
  let z = 1;
  while (s.size < 4) s.add(String(k) + z++);
  return [...s].slice(1, 4) as [string, string, string];
};
const yoy = (b: string) =>
  [...b]
    .map((x, i) => (x === '1' ? 2 ** (b.length - 1 - i) : 0))
    .filter(Boolean)
    .join(' + ');
export const GEN: (() => Savol)[] = [
  () => {
    const n = rnd(9, 63),
      k = n.toString(2);
    return [
      2,
      2,
      `O‘nlikdagi ${n} soni ikkilikda qanday yoziladi?`,
      k,
      ...xato(k, () => Math.max(4, n + rnd(-6, 6)).toString(2)),
      `${n} = ${yoy(k)}, ya’ni ${k}₂.`,
    ];
  },
  () => {
    const n = rnd(9, 63),
      b = n.toString(2);
    return [
      2,
      2,
      `Ikkilikdagi ${b} soni o‘nlikda nechaga teng?`,
      String(n),
      ...xato(n, () => Math.max(4, n + rnd(-7, 7))),
      `${yoy(b)} = ${n}.`,
    ];
  },
  () => {
    const n = rnd(26, 250),
      h = n.toString(16).toUpperCase();
    return [
      2,
      3,
      `O‘n oltilikdagi ${h} soni o‘nlikda nechaga teng?`,
      String(n),
      ...xato(n, () => Math.max(16, n + rnd(-20, 20))),
      `${parseInt(h[0], 16)}·16 + ${parseInt(h[1], 16)} = ${n}.`,
    ];
  },
  () => {
    const n = rnd(10, 63),
      o = n.toString(8);
    return [
      2,
      3,
      `Sakkizlikdagi ${o} soni o‘nlikda nechaga teng?`,
      String(n),
      ...xato(n, () => Math.max(8, n + rnd(-9, 9))),
      `${o[0]}·8 + ${o[1]} = ${n}.`,
    ];
  },
  () => {
    const a = rnd(3, 15),
      b = rnd(3, 15),
      k = (a + b).toString(2);
    return [
      2,
      3,
      `Ikkilikda ${a.toString(2)} + ${b.toString(2)} yig‘indisi nechaga teng?`,
      k,
      ...xato(k, () => Math.max(4, a + b + rnd(-4, 4)).toString(2)),
      `O‘nlikda ${a} + ${b} = ${a + b}, ikkilikda ${k}.`,
    ];
  },
  () => {
    const k = rnd(2, 9);
    return [
      1,
      2,
      `${k} KB necha baytga teng?`,
      String(k * 1024),
      String(k * 1000),
      String(k * 512),
      String(k * 8),
      `1 KB = 1024 bayt: ${k} · 1024 = ${k * 1024}.`,
    ];
  },
  () => {
    const w = 128 * rnd(1, 4),
      h = 128 * rnd(1, 4),
      k = (w * h) / 1024;
    return [
      1,
      3,
      `${w}×${h} pikselli, 256 xil rangli tasvir siqilmagan holda necha KB joy oladi?`,
      String(k),
      ...xato(k, () => [k * 2, k * 8, k / 2, k * 4, k + 16][rnd(0, 4)]),
      `256 rang = 8 bit = 1 bayt. ${w}·${h} = ${w * h} bayt, 1024 ga bo‘lsak ${k} KB.`,
    ];
  },
  () => {
    const a = rnd(17, 60),
      b = rnd(3, 9),
      k = a % b;
    return [
      5,
      2,
      `Python’da ${a} % ${b} nechaga teng?`,
      String(k),
      ...xato(k, () => [Math.floor(a / b), k + 1, k + 2, b, k + 3][rnd(0, 4)]),
      `% bo‘lishdagi qoldiqni beradi: ${a} = ${Math.floor(a / b)}·${b} + ${k}.`,
    ];
  },
  () => {
    const a = rnd(17, 60),
      b = rnd(3, 9),
      k = Math.floor(a / b);
    return [
      5,
      2,
      `Python’da ${a} // ${b} nechaga teng?`,
      String(k),
      ...xato(k, () => k + rnd(-3, 3)),
      `// butun bo‘lish amali: ${a} ichida ${b} soni ${k} marta to‘liq joylashadi.`,
    ];
  },
  () => {
    const a = rnd(1, 4),
      b = a + rnd(3, 5),
      q = Array.from({ length: b - a }, (_, i) => a + i),
      k = q.reduce((x, y) => x + y, 0);
    return [
      5,
      3,
      `s = 0; for i in range(${a}, ${b}): s += i. Sikldan keyin s nechaga teng?`,
      String(k),
      ...xato(k, () => [k + b, k - a, k + 1, k + a, k + b - 1][rnd(0, 4)]),
      `${q.join(' + ')} = ${k}. Oxirgi chegara ${b} kirmaydi.`,
    ];
  },
  () => {
    const a = rnd(2, 20),
      b = rnd(2, 20),
      c = rnd(2, 20),
      M = Math.max(a, b, c),
      m = Math.min(a, b, c),
      k = M - m;
    return [
      3,
      2,
      `Excel’da =MAX(${a};${b};${c})-MIN(${a};${b};${c}) natijasi nechaga teng?`,
      String(k),
      ...xato(k, () => Math.max(0, k + rnd(-5, 6))),
      `Eng kattasi ${M}, eng kichigi ${m}, farqi ${k}.`,
    ];
  },
];
