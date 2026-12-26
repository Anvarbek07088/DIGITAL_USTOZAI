// Masala turlari: nomi, kiritiladigan maydonlari, boshlang'ich va tasodifiy misollari
import { arifmetika, ip, isbn, mantiq, matn, ovoz, rasm, sanoq, sezar, vijener, type Alif, type Yechim } from './yechim';
import { tasodif as t } from './yordam';
export type Qiymat = Record<string, string>;
export type Maydon = { k: string; nom: string; yarim?: boolean; raqam?: boolean; tanlov?: [string, string][]; belgi?: [string, string][] };
export type Masala = {
  id: string;
  nom: string;
  misol: string;
  izoh: string;
  rang: string;
  video?: string;
  maydon: Maydon[];
  boshi: Qiymat;
  yech: (v: Qiymat) => Yechim;
  tasodif: (v: Qiymat) => Qiymat;
};
const SS: [string, string][] = [
    ['2', '2 lik'],
    ['8', '8 lik'],
    ['10', '10 lik'],
    ['16', '16 lik'],
    ...[3, 4, 5, 6, 7, 9].map((x): [string, string] => [String(x), `${x} lik`]),
  ],
  ALIF: Maydon = {
    k: 'a',
    nom: 'Alifbo',
    tanlov: [
      ['en', 'Ingliz, 26 harf'],
      ['uz', 'O‘zbek lotin, 30 harf'],
    ],
  },
  AMAL: Maydon = {
    k: 'o',
    nom: 'Amal',
    tanlov: [
      ['0', 'Shifrlash'],
      ['1', 'Shifrni ochish'],
    ],
  },
  bir = <T>(a: T[]) => a[t(0, a.length - 1)],
  SOZ = ['SALOM', 'MAKTAB', 'KITOB', 'DARS', 'USTOZ', 'KOMPYUTER', 'AXBOROT', 'BILIM', 'DASTUR', 'TARMOQ'],
  KALIT = ['KALIT', 'NUR', 'OLMA', 'BAHOR', 'ILM'];
const YASHIL = '#0f6b43',
  KOK = '#1f45b5',
  SIYOH = '#7a3fa8',
  QIZIL = '#b03a1e';
export const MASALALAR: Masala[] = [
  {
    id: 'sanoq',
    nom: 'Sanoq sistemalari',
    misol: '156₁₀ = 10011100₂',
    izoh: 'Sonni bir sanoq sistemasidan boshqasiga o‘tkazadi.',
    rang: YASHIL,
    maydon: [
      { k: 's', nom: 'Son' },
      { k: 'a', nom: 'Qaysidan', yarim: true, tanlov: SS },
      { k: 'b', nom: 'Qaysiga', yarim: true, tanlov: SS },
    ],
    boshi: { s: '156', a: '10', b: '2' },
    yech: (v) => sanoq(v.s, +v.a, +v.b),
    tasodif: (v) => ({ s: t(20, 999).toString(+v.a).toUpperCase() }),
  },
  {
    id: 'arifmetika',
    nom: 'Sanoq sistemasida amallar',
    misol: '1011₂ + 110₂ = 10001₂',
    izoh: 'Ikki sonni bitta sanoq sistemasida qo‘shadi, ayiradi yoki ko‘paytiradi.',
    rang: YASHIL,
    maydon: [
      { k: 'x', nom: 'Birinchi son', yarim: true },
      { k: 'y', nom: 'Ikkinchi son', yarim: true },
      {
        k: 'o',
        nom: 'Amal',
        yarim: true,
        tanlov: [
          ['+', 'Qo‘shish'],
          ['−', 'Ayirish'],
          ['×', 'Ko‘paytirish'],
        ],
      },
      { k: 'b', nom: 'Sistema', yarim: true, tanlov: SS },
    ],
    boshi: { x: '1011', y: '110', o: '+', b: '2' },
    yech: (v) => arifmetika(v.x, v.y, v.o, +v.b),
    tasodif: (v) => ({ x: t(20, 90).toString(+v.b).toUpperCase(), y: t(5, 20).toString(+v.b).toUpperCase() }),
  },
  {
    id: 'mantiq',
    nom: 'Rostlik jadvali',
    misol: 'A ∧ ¬B',
    izoh: 'Mantiqiy ifodaning rostlik jadvalini tuzadi. Harflar: A, B, C, D.',
    rang: YASHIL,
    maydon: [
      {
        k: 's',
        nom: 'Mantiqiy ifoda',
        belgi: [
          ['¬', 'Inkor, EMAS'],
          ['∧', 'Ko‘paytma, VA'],
          ['∨', 'Yig‘indi, YOKI'],
          ['⊕', 'Istisnoli YOKI'],
          ['→', 'Implikatsiya'],
          ['↔', 'Ekvivalentlik'],
          ['(', 'Qavs ochish'],
          [')', 'Qavs yopish'],
        ],
      },
    ],
    boshi: { s: 'A ∧ ¬B ∨ C' },
    yech: (v) => mantiq(v.s),
    tasodif: () => ({
      s: bir([
        '(A ∨ B) ∧ ¬C',
        'A → B',
        '¬(A ∧ B)',
        'A ⊕ B',
        '¬A ∨ ¬B',
        '(A → B) ∧ (B → A)',
        'A ∧ (B ∨ C)',
        '¬A ↔ B',
        'A ∨ B → C',
        '¬(A ∨ B) ∧ C',
      ]),
    }),
  },
  {
    id: 'matn',
    nom: 'Matn hajmi (Xartli)',
    misol: 'N = 2ⁱ, I = K · i',
    izoh: 'Alifbo quvvati va belgilar soniga qarab axborot hajmini topadi.',
    rang: KOK,
    video: 'gxzQuMra71g',
    maydon: [
      { k: 'n', nom: 'Alifbo quvvati (N)', raqam: true },
      { k: 'k', nom: 'Matndagi belgilar soni (K)', raqam: true },
    ],
    boshi: { n: '32', k: '2048' },
    yech: (v) => matn(v.n, v.k),
    tasodif: () => ({ n: String(bir([2, 4, 8, 16, 32, 64, 128, 256, 26, 33, 100])), k: String(t(2, 40) * 64) }),
  },
  {
    id: 'rasm',
    nom: 'Rasm hajmi',
    misol: '640 × 480, 256 rang',
    izoh: 'Rasm o‘lchami va ranglar soniga qarab xotira hajmini topadi.',
    rang: KOK,
    maydon: [
      { k: 'w', nom: 'Eni, piksel', yarim: true, raqam: true },
      { k: 'h', nom: 'Bo‘yi, piksel', yarim: true, raqam: true },
      { k: 'n', nom: 'Ranglar soni', raqam: true },
    ],
    boshi: { w: '640', h: '480', n: '256' },
    yech: (v) => rasm(v.w, v.h, v.n),
    tasodif: () => {
      const [w, h] = bir([
        [64, 64],
        [128, 128],
        [256, 128],
        [320, 240],
        [800, 600],
        [1024, 768],
        [1280, 1024],
      ]);
      return { w: String(w), h: String(h), n: String(bir([2, 4, 8, 16, 64, 256, 65536])) };
    },
  },
  {
    id: 'ovoz',
    nom: 'Ovoz hajmi',
    misol: '44 100 Hz, 16 bit, stereo',
    izoh: 'Raqamli ovoz faylining siqilmagan hajmini topadi.',
    rang: KOK,
    maydon: [
      { k: 'f', nom: 'Chastota, Hz', yarim: true, raqam: true },
      { k: 'b', nom: 'Chuqurlik, bit', yarim: true, raqam: true },
      { k: 't', nom: 'Vaqt, soniya', yarim: true, raqam: true },
      {
        k: 'k',
        nom: 'Kanal',
        yarim: true,
        tanlov: [
          ['1', 'Mono'],
          ['2', 'Stereo'],
        ],
      },
    ],
    boshi: { f: '44100', b: '16', t: '60', k: '2' },
    yech: (v) => ovoz(v.f, v.b, v.t, +v.k),
    tasodif: () => ({
      f: String(bir([8000, 11025, 16000, 22050, 44100, 48000])),
      b: String(bir([8, 16, 24])),
      t: String(t(1, 12) * 10),
      k: bir(['1', '2']),
    }),
  },
  {
    id: 'sezar',
    nom: 'Sezar shifri',
    misol: 'SALOM, kalit 3 = VDORP',
    izoh: 'Har bir harfni kalit soniga suradi yoki shifrni ochadi.',
    rang: SIYOH,
    maydon: [{ k: 't', nom: 'Matn' }, { k: 'k', nom: 'Kalit', yarim: true, raqam: true }, { ...AMAL, yarim: true }, ALIF],
    boshi: { t: 'SALOM', k: '3', o: '0', a: 'en' },
    yech: (v) => sezar(v.t, v.k, v.o === '1', v.a as Alif),
    tasodif: (v) => {
      const k = String(t(2, 12)),
        s = v.a === 'uz' ? bir(SOZ).toLowerCase() : bir(SOZ);
      return { k, t: v.o === '1' ? sezar(s, k, false, v.a as Alif).javob : s };
    },
  },
  {
    id: 'vijener',
    nom: 'Vijener shifri',
    misol: 'SALOM, kalit so‘z KALIT',
    izoh: 'Modul usulida shifrlaydi yoki shifrni ochadi.',
    rang: SIYOH,
    video: 'Bkwa3YPKEY0',
    maydon: [{ k: 't', nom: 'Matn' }, { k: 'k', nom: 'Kalit so‘z' }, AMAL, ALIF],
    boshi: { t: 'SALOM', k: 'KALIT', o: '0', a: 'en' },
    yech: (v) => vijener(v.t, v.k, v.o === '1', v.a as Alif),
    tasodif: (v) => {
      const u = (s: string) => (v.a === 'uz' ? s.toLowerCase() : s),
        k = u(bir(KALIT)),
        s = u(bir(SOZ));
      return { k, t: v.o === '1' ? vijener(s, k, false, v.a as Alif).javob : s };
    },
  },
  {
    id: 'isbn',
    nom: 'ISBN-13',
    misol: '978-9910-12-345-?',
    izoh: 'Nazorat raqamini topadi. 13 ta raqam kiritilsa, to‘g‘riligini tekshiradi.',
    rang: SIYOH,
    video: 'ZFHJbaNiJQ8',
    maydon: [{ k: 's', nom: '12 yoki 13 ta raqam' }],
    boshi: { s: '978-9910-12-345' },
    yech: (v) => isbn(v.s),
    tasodif: () => ({ s: `978-9943-${t(10, 99)}-${t(100, 999)}` }),
  },
  {
    id: 'ip',
    nom: 'IP manzil va maska',
    misol: '192.168.10.77 /26',
    izoh: 'Tarmoq manzili, keng tarqatish manzili va qurilmalar sonini topadi.',
    rang: QIZIL,
    maydon: [
      { k: 's', nom: 'IP manzil' },
      { k: 'p', nom: 'Maska', tanlov: Array.from({ length: 23 }, (_, i) => [String(i + 8), `/${i + 8}`]) },
    ],
    boshi: { s: '192.168.10.77', p: '26' },
    yech: (v) => ip(v.s, v.p),
    tasodif: () => ({ s: `192.168.${t(0, 60)}.${t(1, 254)}`, p: String(t(20, 30)) }),
  },
];
