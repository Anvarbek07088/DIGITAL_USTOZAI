export type MavzuT = { id: number; slug: string; nom: string; qidiruv: string; tavsif: string; rang: string };
export const MAVZULAR: MavzuT[] = [
  {
    id: 1,
    slug: 'kompyuter-va-axborot',
    nom: 'Kompyuter va axborot',
    qidiruv: 'Kompyuter va axborot',
    rang: '#2F5FD0',
    tavsif: 'Protsessor, xotira, axborot o‘lchov birliklari, fayllar va operatsion tizim bo‘yicha savollar.',
  },
  {
    id: 2,
    slug: 'sanoq-sistemalari-va-mantiq',
    nom: 'Sanoq sistemalari va mantiq',
    qidiruv: 'Sanoq sistemalari',
    rang: '#7A4FB0',
    tavsif: 'Ikkilik, sakkizlik va o‘n oltilik sanoq sistemalari, mantiqiy amallar va rostlik jadvallari.',
  },
  {
    id: 3,
    slug: 'office-dasturlari',
    nom: 'Office dasturlari',
    qidiruv: 'Word, Excel, PowerPoint',
    rang: '#16794F',
    tavsif: 'Word, Excel va PowerPoint: formulalar, formatlash, diagrammalar va tezkor tugmalar.',
  },
  {
    id: 4,
    slug: 'internet-va-xavfsizlik',
    nom: 'Internet va xavfsizlik',
    qidiruv: 'Internet va xavfsizlik',
    rang: '#C8452E',
    tavsif: 'Tarmoq, brauzer, elektron pochta, parol va shaxsiy ma’lumotlarni himoya qilish.',
  },
  {
    id: 5,
    slug: 'algoritm-va-python',
    nom: 'Algoritm va Python',
    qidiruv: 'Algoritm va Python',
    rang: '#9A6408',
    tavsif: 'Algoritm turlari, shart va sikllar, Python dasturlash tilining asoslari.',
  },
  {
    id: 6,
    slug: 'veb-va-malumotlar-bazasi',
    nom: 'Veb va ma’lumotlar bazasi',
    qidiruv: 'HTML va SQL',
    rang: '#16798A',
    tavsif: 'HTML, CSS, ma’lumotlar bazasi va SQL so‘rovlari.',
  },
];
export const mavzuNom = (c: number | string) => MAVZULAR[+c - 1]?.nom ?? '';
export const mavzuRang = (c: number | string) => MAVZULAR[+c - 1]?.rang ?? '#2F5FD0';
