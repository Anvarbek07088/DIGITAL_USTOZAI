import { RejaSahifa } from '@/components/reja';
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
    </>
  );
}
