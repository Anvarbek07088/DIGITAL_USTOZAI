import baza from '@/data/savollar.json';
import { TestSahifa } from '@/components/testlar';
import { GEN } from '@/lib/generator';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/testlar',
  'Informatika testlari, javobi bilan' + DU,
  'Informatikadan bepul onlayn testlar: sanoq sistemalari, Office, internet, Python va SQL. Har bir savolga izoh berilgan.',
);
export default function Sahifa() {
  return (
    <>
      <Yol y={[['Testlar', '/testlar']]} />
      <TestSahifa soni={baza.length} tur={GEN.length} />
    </>
  );
}
