import { HisobForma } from '@/components/hisob';
import { DU, meta } from '@/lib/meta';
export const metadata = meta(
  '/parolni-tiklash',
  'Parolni tiklash' + DU,
  'Digital Ustoz hisobi: test natijalari, reja va saqlangan darsliklar barcha qurilmalarda.',
  true,
);
export default function Sahifa() {
  return (
    <div className="ich grid min-h-[72vh] items-center gap-12 py-10 lg:grid-cols-2">
      <HisobForma tur="tiklash" />
      <img src="/muqova/stol.svg" alt="" width={620} height={520} className="mx-auto w-full max-w-[460px] max-lg:hidden" />
    </div>
  );
}
