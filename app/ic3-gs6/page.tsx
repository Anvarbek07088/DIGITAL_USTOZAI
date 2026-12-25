import { TurKitoblar } from '@/components/kitob';
import { Levellar, Olimpiada } from '@/components/kurs';
import { Bolim, Bosh } from '@/components/ui';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/ic3-gs6',
  'IC3 GS6 kurslari: Level 1, 2, 3' + DU,
  'IC3 GS6 sertifikatiga tayyorlov guruhlari: Level 1, 2 va 3, ingliz va rus tillarida. O‘zbekcha kitob va qo‘llanmalar.',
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
        <div className="grid items-center gap-x-14 gap-y-5 md:grid-cols-2">
          <div>
            <h2>Informatika olimpiadasi kursi</h2>
            <p className="mt-2 text-sust">
              O‘quvchilar uchun onlayn mashg‘ulotlar: olimpiada masalalari va amaliy mashqlar. Joriy mavsum noyabr va dekabrga
              mo‘ljallangan, keyingi qabulni admindan so‘rang.
            </p>
          </div>
          <Olimpiada />
        </div>
      </Bolim>
      <Bolim>
        <h2 className="mb-5">IC3 GS6 kitoblari</h2>
        <TurKitoblar tur="IC3 GS6" />
      </Bolim>
    </>
  );
}
