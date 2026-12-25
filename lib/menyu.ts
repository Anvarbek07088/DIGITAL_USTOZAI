export const MENYU = [
  ['/attestatsiya', 'Attestatsiya'],
  ['/ic3-gs6', 'IC3 kurslari'],
  ['/darsliklar', 'Darsliklar'],
  ['/kitoblar', 'Kitoblar'],
  ['/testlar', 'Testlar'],
  ['/asboblar', 'Asboblar'],
] as const;
export const HAMMA = [
  ['/', 'Bosh sahifa'],
  ...MENYU,
  ['/tayyorgarlik-rejasi', 'Tayyorgarlik rejasi'],
  ['/kabinet', 'Shaxsiy kabinet'],
  ['/muallif', 'Muallif'],
  ['/aloqa', 'Aloqa'],
] as const;
