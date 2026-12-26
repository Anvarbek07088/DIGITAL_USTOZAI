import lugat from '@/data/lugat.json';
import { Lugat } from '@/components/asboblar';
import { Bolim, Bosh } from '@/components/ui';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/ic3-gs6/lugat',
  'IC3 GS6 lug‘ati: inglizcha, ruscha, o‘zbekcha' + DU,
  'IC3 GS6 imtihonida uchraydigan kompyuter atamalari ingliz, rus va o‘zbek tillarida. Qidiruv bilan, bepul.',
);
export default function Sahifa() {
  return (
    <>
      <Yol
        y={[
          ['IC3 GS6 kurslari', '/ic3-gs6'],
          ['IC3 lug‘ati', '/ic3-gs6/lugat'],
        ]}
      />
      <Bosh nom="IC3 lug‘ati" matn="Imtihonda uchraydigan atamalar ingliz, rus va o‘zbek tillarida." />
      <Bolim>
        <Lugat q={lugat as string[][]} />
      </Bolim>
    </>
  );
}
