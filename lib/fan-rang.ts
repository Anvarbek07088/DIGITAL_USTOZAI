const QOIDA: [RegExp, string][] = [
  [/Algebra|Geometriya|Matematika|Chizma/, 'mat'],
  [/Informatika/, 'inf'],
  [/Fizika|Kimyo|Astronomiya|Tabiiy/, 'fan'],
  [/tili|Adabiyot/, 'til'],
  [/arix|huquq|Huquq|Tarbiya/, 'tarix'],
  [/Geografiya|Iqtisod|Tadbirkor/, 'yer'],
  [/Musiqa|san’at/, 'sanat'],
  [/Biologiya|Botanika/, 'hayot'],
];
const RANG: Record<string, string> = {
  mat: '#2F5FD0',
  inf: '#16794F',
  fan: '#7A4FB0',
  til: '#C8452E',
  tarix: '#8A5A1E',
  yer: '#16798A',
  sanat: '#B23A78',
  hayot: '#4E8A2E',
  ish: '#59627A',
};
export const fanBelgi = (nom: string) => QOIDA.find((q) => q[0].test(nom))?.[1] ?? 'ish';
export const fanRang = (nom: string) => RANG[fanBelgi(nom)];
export const GURUHLAR: [string, RegExp][] = [
  ['Hammasi', /./],
  ['Aniq fanlar', /Informatika|Matematika|Algebra|Geometriya|Chizma/],
  ['Tabiiy fanlar', /Fizika|Kimyo|Biologiya|Botanika|Geografiya|Tabiiy|Astronomiya/],
  ['Til va adabiyot', /tili|Adabiyot/],
  ['Ijtimoiy fanlar', /arix|uquq|Tarbiya|Iqtisod|Tadbirkor/],
  ['Amaliy fanlar', /Texnologiya|Musiqa|san’at|Jismoniy|Chaqiruv/],
];
