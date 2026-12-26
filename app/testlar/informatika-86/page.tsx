import { Sahifa86 } from '@/components/kitob86';
import { JAMI86, YOL86 } from '@/lib/kitob86';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  YOL86,
  `Informatika 86+ testlari: ${JAMI86} ta savol` + DU,
  `Informatika attestatsiyasiga ${JAMI86} ta savol: 10 ta mavzu bo‘yicha testlar va 8 ta namunaviy imtihon. Onlayn yechish, natija va xatolar tahlili.`,
);
export default function Sahifa() {
  return (
    <>
      <Yol
        y={[
          ['Testlar', '/testlar'],
          ['Informatika 86+ testlari', YOL86],
        ]}
      />
      <Sahifa86 />
    </>
  );
}
