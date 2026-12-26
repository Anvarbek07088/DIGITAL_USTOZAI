// Informatika 86+ kitobi test bo‘limlari. Savollarning o‘zi bu yerda EMAS: ular faqat serverda, kod olganlarga ochiladi.
export type Bolim86 = { id: string; nom: string; soni: number; c: number };
export const MAVZU86: Bolim86[] = [
  { id: 'm1', nom: 'Axborot va kodlash', soni: 110, c: 1 },
  { id: 'm2', nom: 'Sanoq sistemalari va sonlar', soni: 48, c: 2 },
  { id: 'm3', nom: 'Mantiq va mantiqiy masalalar', soni: 61, c: 2 },
  { id: 'm4', nom: 'Kompyuter tarmoqlari', soni: 55, c: 4 },
  { id: 'm5', nom: 'Word, Excel, PowerPoint', soni: 108, c: 3 },
  { id: 'm6', nom: 'Ma’lumotlar bazasi va grafika', soni: 64, c: 6 },
  { id: 'm7', nom: 'Algoritmlash va Python', soni: 140, c: 5 },
  { id: 'm8', nom: 'HTML, CSS, JavaScript', soni: 25, c: 6 },
  { id: 'm9', nom: 'Scratch dasturlash muhiti', soni: 29, c: 5 },
  { id: 'm10', nom: 'OT va zamonaviy texnologiyalar', soni: 59, c: 1 },
];
export const IMTIHON86: Bolim86[] = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ id: `i${i}`, nom: `${i}-namunaviy imtihon`, soni: 35, c: 0 }));
export const BOLIM86 = [...MAVZU86, ...IMTIHON86];
export const JAMI86 = BOLIM86.reduce((a, b) => a + b.soni, 0);
export const YOL86 = '/testlar/informatika-86';
export const bolim86 = (id: string) => BOLIM86.find((b) => b.id === id);
