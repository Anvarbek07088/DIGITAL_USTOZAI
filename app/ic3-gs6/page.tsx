import { TurKitoblar } from '@/components/kitob';
import { Levellar } from '@/components/kurs';
import { Bolim, Bosh, Savollar } from '@/components/ui';
import { FAQ_IC3 } from '@/lib/matnlar';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/ic3-gs6',
  'IC3 GS6 kurslari: Level 1, 2, 3' + DU,
  'IC3 GS6 sertifikatiga tayyorlov guruhlari: Basic, Intermediate va Advanced, ingliz va rus tillarida. O‘zbekcha kitob va qo‘llanmalar.',
);
export default function Sahifa() {
  return (
    <>
      <Yol y={[['IC3 GS6 kurslari', '/ic3-gs6']]} />
      <Bosh nom="IC3 GS6 kurslari" matn="Xalqaro raqamli savodxonlik sertifikatiga tayyorlov guruhlari, ingliz va rus tillarida." />
      <Bolim>
        <Levellar />
      </Bolim>
      <Bolim och>
        <h2 className="mb-5">IC3 GS6 kitoblari</h2>
        <TurKitoblar tur="IC3 GS6" qolip="kichik" className="gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" />
      </Bolim>
      <Bolim>
        <div className="grid gap-x-14 gap-y-4 md:grid-cols-[2fr_3fr]">
          <h2>IC3 GS6 haqida savollar</h2>
          <Savollar q={FAQ_IC3} />
        </div>
      </Bolim>
    </>
  );
}
