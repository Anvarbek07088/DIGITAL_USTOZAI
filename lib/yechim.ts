// Masala yechuvchi: har bir funksiya javob va yechim qadamlarini qaytaradi. Xato kiritilsa, Error matni odamga ko'rsatiladi.
export type Qadam = { nom: string; satr?: string[]; jad?: string[][]; ost?: string; yon?: boolean };
export type Yechim = { javob: string; qadam: Qadam[] };
const past = (n: number | string) => String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[+d]);
const ust = (n: number | string) => String(n).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]);
const RAQ = '0123456789ABCDEF';
const bosh = (n: string) => n.replace(/\B(?=(\d{3})+$)/g, ' ');
/** 1 234,5 ko'rinishi */
export const son = (x: number) => {
  const [a, b] = String(Math.round(x * 1e4) / 1e4).split('.');
  return bosh(a) + (b ? ',' + b : '');
};
const butun = (s: string, nom: string, eng = 1, kop = 1e9) => {
  const n = Number(String(s).replace(/\s/g, ''));
  if (!Number.isInteger(n) || n < eng || n > kop) throw new Error(`${nom}: ${son(eng)} dan ${son(kop)} gacha butun son kiriting.`);
  return n;
};
function oqi(xom: string, a: number) {
  const s = xom.replace(/\s/g, '').toUpperCase();
  if (!s) throw new Error('Sonni kiriting.');
  const x = [...s].find((c) => !RAQ.slice(0, a).includes(c));
  if (x)
    throw new Error(
      `${a} lik sanoq sistemasida “${x}” raqami yo‘q. Faqat ${a > 10 ? `0–9 va A–${RAQ[a - 1]}` : `0–${a - 1}`} ishlatiladi.`,
    );
  const n = parseInt(s, a);
  if (n > 2 ** 32) throw new Error('Son juda katta, kichikroq son kiriting.');
  return { s: s.replace(/^0+(?=.)/, ''), n };
}
const yoz = (n: number, b: number) => n.toString(b).toUpperCase();
const onlikka = (s: string, a: number, n: number): Qadam => ({
  nom: `${s}${past(a)} sonini o‘nlikka o‘tkazamiz`,
  satr: [
    'Har bir raqam o‘z xonasining darajasiga ko‘paytiriladi:',
    [...s].map((c, i) => `${RAQ.indexOf(c) > 9 ? RAQ.indexOf(c) : c}·${a}${ust(s.length - 1 - i)}`).join(' + '),
    `= ${[...s].map((c, i) => RAQ.indexOf(c) * a ** (s.length - 1 - i)).join(' + ')} = ${n}`,
  ],
});
function bolish(n: number, b: number): Qadam {
  const J = [['Son', `${b} ga bo‘linma`, 'Qoldiq']];
  let x = n;
  do {
    const q = x % b;
    J.push([String(x), String(Math.floor(x / b)), q > 9 ? `${q} = ${RAQ[q]}` : String(q)]);
    x = Math.floor(x / b);
  } while (x);
  return { nom: `${n} sonini ${b} ga ketma-ket bo‘lamiz`, jad: J, ost: `Qoldiqlar pastdan yuqoriga o‘qiladi: ${yoz(n, b)}` };
}
export function sanoq(xom: string, a: number, b: number): Yechim {
  const { s, n } = oqi(xom, a),
    j = yoz(n, b),
    Q: Qadam[] = [];
  if (a === b) return { javob: `${s}${past(a)}`, qadam: [{ nom: 'Sanoq sistemasi bir xil, son o‘zgarmaydi' }] };
  if (a !== 10) Q.push(onlikka(s, a, n));
  if (b !== 10) Q.push(bolish(n, b));
  const k = ({ 8: 3, 16: 4 } as Record<number, number>)[b === 2 ? a : a === 2 ? b : 0];
  if (k && n) {
    const katta = a === 2 ? b : a,
      ikki = yoz(n, 2),
      t = ikki.padStart(Math.ceil(ikki.length / k) * k, '0').match(new RegExp(`.{${k}}`, 'g'))!,
      r = t.map((x) => yoz(parseInt(x, 2), katta));
    Q.push({
      nom: 'Tez usul bilan tekshiramiz',
      satr: [`${katta} = 2${ust(k)}, shuning uchun ${katta} likdagi har bir raqam ${k} ta ikkilik raqamga teng.`],
      jad: [a === 2 ? t : r, a === 2 ? r : t],
    });
  }
  return { javob: `${s}${past(a)} = ${j}${past(b)}`, qadam: Q };
}
export function arifmetika(x: string, y: string, amal: string, b: number): Yechim {
  const p = oqi(x, b),
    q = oqi(y, b),
    r = amal === '+' ? p.n + q.n : amal === '−' ? p.n - q.n : p.n * q.n;
  if (Math.abs(r) > Number.MAX_SAFE_INTEGER) throw new Error('Natija juda katta, kichikroq sonlar kiriting.');
  const j = (r < 0 ? '−' : '') + yoz(Math.abs(r), b),
    Q: Qadam[] = [];
  if (amal === '+') {
    const L = Math.max(p.s.length, q.s.length),
      a = p.s.padStart(L, '0'),
      c = q.s.padStart(L, '0'),
      J = [['Xona', 'Hisob', 'Yoziladi', 'Keyingi xonaga']];
    let o = 0;
    for (let i = L - 1; i >= 0; i--) {
      const u = RAQ.indexOf(a[i]),
        v = RAQ.indexOf(c[i]),
        t = u + v + o;
      J.push([String(L - i), `${u} + ${v}${o ? ` + ${o}` : ''} = ${t}`, RAQ[t % b], String(Math.floor(t / b))]);
      o = Math.floor(t / b);
    }
    Q.push({
      nom: 'O‘ngdan chapga, xonama-xona qo‘shamiz',
      jad: J,
      ost: `Yig‘indi ${b} ga yetsa, 1 keyingi xonaga o‘tadi.${o ? ` Oxirgi ${o} eng chapga yoziladi.` : ''} Natija: ${j}`,
    });
    if (b !== 10) Q.push({ nom: 'O‘nlikda tekshiramiz', satr: [`${p.n} + ${q.n} = ${r}`, `${j}${past(b)} = ${r}`] });
  } else {
    if (b !== 10) Q.push(onlikka(p.s, b, p.n), onlikka(q.s, b, q.n));
    Q.push({ nom: 'O‘nlikda hisoblaymiz', satr: [`${p.n} ${amal} ${q.n} = ${r}`.replace('-', '−')] });
    if (b !== 10) Q.push(bolish(Math.abs(r), b));
  }
  return { javob: `${p.s}${past(b)} ${amal} ${q.s}${past(b)} = ${j}${past(b)}`, qadam: Q };
}
type Uz = { t: string; a?: Uz; b?: Uz; m: string };
const AMAL: Record<string, [number, (x: number, y: number) => number]> = {
  '↔': [1, (x, y) => +(x === y)],
  '→': [2, (x, y) => +(!x || y)],
  '⊕': [3, (x, y) => x ^ y],
  '∨': [4, (x, y) => x | y],
  '∧': [5, (x, y) => x & y],
};
export function mantiq(xom: string): Yechim {
  const s = xom
    .toUpperCase()
    .replace(/<->|<=>|≡/g, '↔')
    .replace(/->|=>/g, '→')
    .replace(/\bXOR\b|\^/g, '⊕')
    .replace(/\b(OR|YOKI)\b|\|+/g, '∨')
    .replace(/\b(AND|VA)\b|&+|\*/g, '∧')
    .replace(/\b(NOT|EMAS)\b|!|~/g, '¬')
    .replace(/\s/g, '');
  if (!s) throw new Error('Mantiqiy ifodani kiriting, masalan A ∧ B.');
  const x = [...s].find((c) => !/[A-D()¬∧∨⊕→↔]/.test(c));
  if (x) throw new Error(`“${x}” belgisi tushunarsiz. A, B, C, D harflari va tugmalardagi amallarni ishlating.`);
  let i = 0;
  const xato = () => new Error('Ifoda to‘liq emas: qavs va amallarni tekshiring.');
  const bir = (): Uz => {
    const c = s[i++];
    if (c === '¬') {
      const a = bir();
      return { t: '¬', a, m: '¬' + (a.b ? `(${a.m})` : a.m) };
    }
    if (c === '(') {
      const e = ifoda(0);
      if (s[i++] !== ')') throw xato();
      return e;
    }
    if (c && /[A-D]/.test(c)) return { t: c, m: c };
    throw xato();
  };
  const ifoda = (d: number): Uz => {
    let a = bir();
    while (i < s.length && AMAL[s[i]] && AMAL[s[i]][0] > d) {
      const t = s[i++],
        b = ifoda(AMAL[t][0]),
        q = (e: Uz) => (e.b ? `(${e.m})` : e.m);
      a = { t, a, b, m: `${q(a)} ${t} ${q(b)}` };
    }
    return a;
  };
  const E = ifoda(0);
  if (i < s.length) throw xato();
  const H = [...new Set(s.match(/[A-D]/g))].sort(),
    U: Uz[] = [];
  const yig = (e: Uz) => {
    if (e.a) yig(e.a);
    if (e.b) yig(e.b);
    if (e.a && !U.some((u) => u.m === e.m)) U.push(e);
  };
  yig(E);
  if (U.length > 9) throw new Error('Ifoda juda uzun, qisqaroq yozing.');
  const his = (e: Uz, v: Record<string, number>): number =>
    e.t === '¬' ? 1 - his(e.a!, v) : e.b ? AMAL[e.t][1](his(e.a!, v), his(e.b, v)) : v[e.t];
  const J = [[...H, ...U.map((u) => u.m)]];
  let bor = 0;
  for (let n = 0; n < 2 ** H.length; n++) {
    const v = Object.fromEntries(H.map((h, k) => [h, (n >> (H.length - 1 - k)) & 1]));
    J.push([...H.map((h) => String(v[h])), ...U.map((u) => String(his(u, v)))]);
    bor += his(E, v);
  }
  const jami = 2 ** H.length;
  return {
    javob: bor === jami ? 'Ifoda doimo rost' : bor ? `${jami} ta holatdan ${bor} tasida rost` : 'Ifoda doimo yolg‘on',
    qadam: [
      {
        nom: 'Holatlar sonini topamiz',
        satr: [`O‘zgaruvchi ${H.length} ta (${H.join(', ')}), demak 2${ust(H.length)} = ${jami} ta holat bor.`],
      },
      ...(U.length ? [{ nom: 'Amallarni bajarilish tartibida yozamiz', satr: [U.map((u, k) => `${k + 1}) ${u.m}`).join('   ')] }] : []),
      { nom: 'Rostlik jadvalini to‘ldiramiz', satr: ['1 — rost, 0 — yolg‘on. Javob oxirgi ustunda.'], jad: J },
    ],
  };
}
const hajm = (bit: number): Qadam => ({
  nom: 'Baytga va kattaroq birliklarga o‘tkazamiz',
  satr: [
    `${son(bit)} : 8 = ${son(bit / 8)} bayt`,
    ...(bit >= 8192 ? [`${son(bit / 8)} : 1024 = ${son(bit / 8192)} KB`] : []),
    ...(bit >= 8192 * 1024 ? [`${son(bit / 8192)} : 1024 = ${son(bit / 8192 / 1024)} MB`] : []),
  ],
});
const birlik = (bit: number) =>
  bit >= 8192 * 1024
    ? `${son(bit / 8192 / 1024)} MB`
    : bit >= 8192
      ? `${son(bit / 8192)} KB`
      : bit >= 8
        ? `${son(bit / 8)} bayt`
        : `${bit} bit`;
const xartli = (N: number, nima: string): [number, Qadam] => {
  const i = Math.max(1, Math.ceil(Math.log2(N) - 1e-9));
  return [
    i,
    {
      nom: `Bitta ${nima} uchun nechta bit kerakligini topamiz`,
      satr: [
        'Xartli formulasi: N = 2ⁱ',
        2 ** i === N
          ? `${son(N)} = 2${ust(i)}, demak i = ${i} bit`
          : `2${ust(i - 1)} = ${son(2 ** (i - 1))} yetmaydi, 2${ust(i)} = ${son(2 ** i)} yetadi, demak i = ${i} bit`,
      ],
    },
  ];
};
export function matn(Ns: string, Ks: string): Yechim {
  const N = butun(Ns, 'Alifbo quvvati', 2, 1e6),
    K = butun(Ks, 'Belgilar soni'),
    [i, q] = xartli(N, 'belgi'),
    I = K * i;
  return {
    javob: `I = ${son(I)} bit${I >= 8 ? ` = ${birlik(I)}` : ''}`,
    qadam: [q, { nom: 'Matn hajmini topamiz', satr: ['I = K · i', `I = ${son(K)} · ${i} = ${son(I)} bit`] }, hajm(I)],
  };
}
export function rasm(a: string, b: string, Ns: string): Yechim {
  const w = butun(a, 'Eni', 1, 1e5),
    h = butun(b, 'Bo‘yi', 1, 1e5),
    N = butun(Ns, 'Ranglar soni', 2, 2 ** 32),
    [i, q] = xartli(N, 'piksel'),
    K = w * h,
    I = K * i;
  return {
    javob: `I = ${birlik(I)}`,
    qadam: [
      { nom: 'Piksellar sonini topamiz', satr: [`K = ${son(w)} · ${son(h)} = ${son(K)} piksel`] },
      q,
      { nom: 'Rasm hajmini topamiz', satr: ['I = K · i', `I = ${son(K)} · ${i} = ${son(I)} bit`] },
      hajm(I),
    ],
  };
}
export function ovoz(f: string, b: string, t: string, k: number): Yechim {
  const F = butun(f, 'Chastota', 1, 1e6),
    B = butun(b, 'Bit chuqurligi', 1, 64),
    T = butun(t, 'Davomiyligi', 1, 1e6),
    I = F * B * T * k;
  return {
    javob: `I = ${birlik(I)}`,
    qadam: [
      {
        nom: 'Formulani yozamiz',
        satr: ['I = f · b · t · k', 'f — chastota (Hz), b — bit chuqurligi, t — vaqt (soniya), k — kanallar soni (mono 1, stereo 2)'],
      },
      { nom: 'Sonlarni qo‘yamiz', satr: [`I = ${son(F)} · ${B} · ${son(T)} · ${k} = ${son(I)} bit`] },
      hajm(I),
    ],
  };
}
const LOTIN = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],
  /** Kanaldagi 6-darsdagi tartib: 0 dan 29 gacha */
  OZBEK = [
    'a',
    'b',
    'd',
    'e',
    'f',
    'g',
    'h',
    'i',
    'j',
    'k',
    'l',
    'm',
    'n',
    'o',
    'p',
    'q',
    'r',
    's',
    't',
    'u',
    'v',
    'x',
    'y',
    'z',
    'o‘',
    'g‘',
    'sh',
    'ch',
    'ng',
    '’',
  ];
export type Alif = 'en' | 'uz';
const alifbo = (a: Alif) => (a === 'en' ? LOTIN : OZBEK);
function harflar(xom: string, a: Alif, nom: string) {
  const s = a === 'en' ? xom.toUpperCase() : xom.toLowerCase().replace(/[‘’'`ʻʼ]/g, '’'),
    R: string[] = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i],
      j = s.slice(i, i + 2);
    if (/[\s.,!?:;()"“”0-9-]/.test(c)) continue;
    if (a === 'uz') {
      const u = j === 'o’' ? 'o‘' : j === 'g’' ? 'g‘' : /^(sh|ch|ng)$/.test(j) ? j : '';
      if (u) {
        R.push(u);
        i++;
        continue;
      }
    }
    if (!alifbo(a).includes(c)) throw new Error(`${nom}: “${c}” harfi tanlangan alifboda yo‘q.`);
    R.push(c);
  }
  if (!R.length) throw new Error(`${nom}ni kiriting.`);
  if (R.length > 60) throw new Error(`${nom} 60 ta harfdan oshmasin.`);
  return R;
}
const alifboQadam = (a: Alif): Qadam => ({
  nom: `Alifbodagi harflarni 0 dan ${alifbo(a).length - 1} gacha raqamlaymiz`,
  satr: [
    alifbo(a)
      .map((h, i) => `${h}=${i}`)
      .join(', '),
  ],
});
export function sezar(t: string, ks: string, ochish: boolean, a: Alif): Yechim {
  const A = alifbo(a),
    m = A.length,
    k = butun(ks, 'Kalit', 0, 1000),
    H = harflar(t, a, 'Matn'),
    P = H.map((h) => A.indexOf(h)),
    b = ochish ? '−' : '+',
    R = P.map((p) => (((ochish ? p - k : p + k) % m) + m) % m),
    j = R.map((r) => A[r]).join('');
  return {
    javob: j,
    qadam: [
      alifboQadam(a),
      {
        nom: ochish ? `Har bir harf raqamidan kalitni (${k}) ayiramiz` : `Har bir harf raqamiga kalitni (${k}) qo‘shamiz`,
        satr: [ochish ? `P = (C − k) mod ${m}. Manfiy chiqsa, ${m} qo‘shiladi.` : `C = (P + k) mod ${m}. ${m} dan oshsa, ${m} ayiriladi.`],
        yon: true,
        jad: [
          ['Harf', ...H],
          ['Raqami', ...P.map(String)],
          [`${b} ${k}`, ...P.map((p) => String(ochish ? p - k : p + k).replace('-', '−'))],
          [`mod ${m}`, ...R.map(String)],
          ['Natija', ...R.map((r) => A[r])],
        ],
      },
    ],
  };
}
export function vijener(t: string, kal: string, ochish: boolean, a: Alif): Yechim {
  const A = alifbo(a),
    m = A.length,
    H = harflar(t, a, 'Matn'),
    Kh = harflar(kal, a, 'Kalit so‘z'),
    K = H.map((_, i) => Kh[i % Kh.length]),
    P = H.map((h) => A.indexOf(h)),
    Q = K.map((h) => A.indexOf(h)),
    S = P.map((p, i) => (ochish ? p - Q[i] : p + Q[i])),
    R = S.map((x) => ((x % m) + m) % m),
    j = R.map((r) => A[r]).join('');
  return {
    javob: j,
    qadam: [
      alifboQadam(a),
      { nom: 'Kalit so‘zni matn uzunligicha takrorlaymiz', satr: [`Matn: ${H.join(' ')}`, `Kalit: ${K.join(' ')}`] },
      {
        nom: ochish ? 'Kalit raqamini ayirib, qoldiqni olamiz' : 'Raqamlarni qo‘shib, qoldiqni olamiz',
        satr: [
          ochish
            ? `P = (C − K) mod ${m}. Manfiy chiqsa, ${m} qo‘shiladi.`
            : `C = (P + K) mod ${m}. ${m} yoki undan katta bo‘lsa, ${m} ayiriladi.`,
        ],
        yon: true,
        jad: [
          [ochish ? 'Shifr' : 'Matn', ...H],
          ['Raqami', ...P.map(String)],
          ['Kalit', ...K],
          ['Raqami', ...Q.map(String)],
          [ochish ? 'Ayirma' : 'Yig‘indi', ...S.map((x) => String(x).replace('-', '−'))],
          [`mod ${m}`, ...R.map(String)],
          ['Natija', ...R.map((r) => A[r])],
        ],
      },
    ],
  };
}
export function isbn(xom: string): Yechim {
  const s = xom.replace(/[\s-]/g, '');
  if (!/^\d{12,13}$/.test(s)) throw new Error('ISBN-13 ning 12 ta raqamini (nazorat raqamisiz) yoki 13 ta raqamini kiriting.');
  const D = [...s.slice(0, 12)].map(Number),
    Y = D.map((d, i) => d * (i % 2 ? 3 : 1)),
    S = Y.reduce((a, b) => a + b, 0),
    n = (10 - (S % 10)) % 10,
    bor = s.length === 13 ? +s[12] : null;
  return {
    javob:
      bor == null
        ? `Nazorat raqami: ${n}`
        : bor === n
          ? `ISBN to‘g‘ri, nazorat raqami ${n}`
          : `ISBN xato: oxirgi raqam ${bor} emas, ${n} bo‘lishi kerak`,
    qadam: [
      {
        nom: 'Raqamlarni navbat bilan 1 va 3 ga ko‘paytiramiz',
        yon: true,
        jad: [
          ['Raqam', ...D.map(String)],
          ['Ko‘paytiruvchi', ...D.map((_, i) => (i % 2 ? '3' : '1'))],
          ['Natija', ...Y.map(String)],
        ],
      },
      { nom: 'Ko‘paytmalarni qo‘shamiz', satr: [`${Y.join(' + ')} = ${S}`] },
      { nom: 'Yig‘indini 10 ga bo‘lib, qoldiqni topamiz', satr: [`${S} mod 10 = ${S % 10}`] },
      {
        nom: 'Nazorat raqamini topamiz',
        satr: [
          S % 10 ? `10 − ${S % 10} = ${n}` : 'Qoldiq 0, shuning uchun nazorat raqami ham 0',
          `To‘liq ISBN: ${s.slice(0, 3)}-${s.slice(3, 12)}-${n}`,
        ],
      },
    ],
  };
}
export function ip(xom: string, ps: string): Yechim {
  const O = xom
      .trim()
      .split('.')
      .map((x) => (/^\d{1,3}$/.test(x) ? +x : 999)),
    p = butun(ps, 'Prefiks', 1, 30);
  if (O.length !== 4 || O.some((x) => x > 255))
    throw new Error('IP manzil 192.168.1.10 ko‘rinishida, har bir son 0–255 oralig‘ida bo‘ladi.');
  const M = O.map((_, i) => 256 - 2 ** (8 - Math.min(8, Math.max(0, p - 8 * i)))),
    T = O.map((x, i) => x & M[i]),
    K = O.map((x, i) => T[i] + 255 - M[i]),
    ik = (x: number) => x.toString(2).padStart(8, '0'),
    n = 2 ** (32 - p),
    bir = (A: number[], d: number) => [...A.slice(0, 3), A[3] + d].join('.');
  return {
    javob: `Tarmoq manzili ${T.join('.')}, ${son(n - 2)} ta qurilma`,
    qadam: [
      { nom: 'Maskani yozamiz', satr: [`/${p}: boshidan ${p} ta 1, qolgan ${32 - p} tasi 0`, `Maska: ${M.join('.')}`] },
      {
        nom: 'IP manzil va maskani bitma-bit ko‘paytiramiz (AND)',
        yon: true,
        jad: [
          ['IP', ...O.map(ik)],
          ['Maska', ...M.map(ik)],
          ['Tarmoq', ...T.map(ik)],
          ['O‘nlikda', ...T.map(String)],
        ],
      },
      { nom: 'Keng tarqatish manzilini topamiz', satr: [`Oxirgi ${32 - p} ta bit 1 ga aylantiriladi: ${K.join('.')}`] },
      {
        nom: 'Qurilmalar sonini topamiz',
        satr: [
          `2${ust(32 - p)} − 2 = ${son(n - 2)} (tarmoq va keng tarqatish manzillari qurilmaga berilmaydi)`,
          `Qurilmalar manzili: ${bir(T, 1)} dan ${bir(K, -1)} gacha`,
        ],
      },
    ],
  };
}
