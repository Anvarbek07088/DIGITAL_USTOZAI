import { Darslar } from '@/components/darslar';
import { Manba, Sinflar } from '@/components/sinflar';
import { Bolim, Bosh, Savollar } from '@/components/ui';
import { DARSLIK, informatika, SINFLAR, sinfKartalari } from '@/lib/fanlar';
import { FAQ_INF } from '@/lib/matnlar';
import { DU, meta, Yol } from '@/lib/meta';
type P = { params: Promise<{ sinf: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => [...SINFLAR.map((g) => ({ sinf: g + '-sinf' })), { sinf: 'informatika' }];
export async function generateMetadata({ params }: P) {
  const { sinf } = await params,
    g = parseInt(sinf);
  return g
    ? meta(
        '/darsliklar/' + sinf,
        `${g}-sinf darsliklari PDF yuklab olish` + DU,
        `${g}-sinf darsliklari PDF, bepul: ${DARSLIK[g]
          .slice(0, 5)
          .map((x) => x[0].toLowerCase())
          .join(', ')} va boshqalar. Jami ${DARSLIK[g].length} ta fan, yuklab oling yoki onlayn o‘qing.`,
      )
    : meta(
        '/darsliklar/informatika',
        'Informatika darsliklari PDF, 5–11-sinf' + DU,
        '5-sinfdan 11-sinfgacha barcha informatika darsliklari bir sahifada. PDF formatda bepul yuklab oling yoki onlayn o‘qing.',
      );
}
export default async function Sahifa({ params }: P) {
  const { sinf } = await params,
    g = parseInt(sinf) || 0,
    nom = g ? `${g}-sinf darsliklari` : 'Informatika darsliklari, 5–11-sinf';
  return (
    <>
      <Yol
        y={[
          ['Darsliklar', '/darsliklar'],
          [nom, '/darsliklar/' + sinf],
        ]}
      />
      <Bosh
        nom={nom}
        matn={
          g
            ? `${DARSLIK[g].length} ta fan bo‘yicha PDF darsliklar. Bepul yuklab oling yoki onlayn o‘qing.`
            : 'Barcha sinflarning informatika darsliklari bir sahifada. PDF yuklab oling yoki onlayn o‘qing.'
        }
      />
      <Bolim>
        <Sinflar joriy={g} />
        <Darslar key={sinf} kartalar={g ? sinfKartalari(g) : informatika()} nom={g ? nom : 'Informatika'} />
        <Manba inf={!g} />
      </Bolim>
      {!g && (
        <Bolim och>
        <div className="grid gap-x-14 gap-y-4 md:grid-cols-[2fr_3fr]">
          <h2>Darsliklar haqida savollar</h2>
          <Savollar q={FAQ_INF} />
        </div>
        </Bolim>
      )}
    </>
  );
}
