import { Darslar } from '@/components/darslar';
import { Manba, Sinflar } from '@/components/sinflar';
import { Bolim, Bosh } from '@/components/ui';
import { PDF_SONI, sinfKartalari } from '@/lib/fanlar';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/darsliklar',
  '5–11-sinf darsliklari PDF, bepul' + DU,
  `5-sinfdan 11-sinfgacha ${PDF_SONI} ta darslik PDF: informatika, matematika, ona tili, ingliz tili, fizika va boshqa fanlar. Bepul.`,
);
export default function Sahifa() {
  return (
    <>
      <Yol y={[['Darsliklar', '/darsliklar']]} />
      <Bosh nom="Sinf darsliklari" matn={`5–11-sinflar uchun ${PDF_SONI} ta PDF. Yuklab oling yoki onlayn o‘qing.`} />
      <Bolim>
        <Sinflar joriy={5} />
        <Darslar kartalar={sinfKartalari(5)} nom="5-sinf darsliklari" />
        <Manba />
      </Bolim>
    </>
  );
}
