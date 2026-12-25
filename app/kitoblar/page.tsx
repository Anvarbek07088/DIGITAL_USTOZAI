import { Dokon } from '@/components/kitob';
import { Bolim, Bosh } from '@/components/ui';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/kitoblar',
  'Informatika va IC3 GS6 kitoblari' + DU,
  'Informatika 86+, Level UP 900+ test, attestatsiya darsligi va IC3 GS6 Level 1–3 qo‘llanmalari. Telegram orqali buyurtma.',
);
export default function Sahifa() {
  return (
    <>
      <Yol y={[['Kitoblar', '/kitoblar']]} />
      <Bosh nom="Kitoblar" matn="Qo‘llanma va test to‘plamlari. Buyurtma Telegram orqali yetkaziladi." />
      <Bolim>
        <Dokon />
      </Bolim>
    </>
  );
}
