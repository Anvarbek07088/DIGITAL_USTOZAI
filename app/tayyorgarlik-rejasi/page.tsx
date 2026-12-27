import { RejaSahifa } from '@/components/reja';
import { Bolim, Savollar } from '@/components/ui';
import { FAQ_REJA } from '@/lib/matnlar';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/tayyorgarlik-rejasi',
  'Attestatsiyaga tayyorgarlik rejasi' + DU,
  'Imtihon sanasi va bo‘sh kunlaringizni kiriting, mavzular kunlarga taqsimlangan shaxsiy tayyorgarlik rejasini oling.',
);
export default function Sahifa() {
  return (
    <>
      <Yol y={[['Tayyorgarlik rejasi', '/tayyorgarlik-rejasi']]} />
      <RejaSahifa />
      <Bolim och>
        <div className="grid gap-x-14 gap-y-4 md:grid-cols-[2fr_3fr]">
          <h2>Reja haqida savollar</h2>
          <Savollar q={FAQ_REJA} />
        </div>
      </Bolim>
    </>
  );
}
