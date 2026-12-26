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
  inf: '#0F6B43',
  fan: '#7A4FB0',
  til: '#B23A24',
  tarix: '#8A5A1E',
  yer: '#126978',
  sanat: '#A53069',
  hayot: '#3D7222',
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
