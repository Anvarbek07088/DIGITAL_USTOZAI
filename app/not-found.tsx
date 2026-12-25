import type { Metadata } from 'next';
import { Bolim, Bosh, HTugma } from '@/components/ui';
export const metadata: Metadata = { title: 'Sahifa topilmadi | Digital Ustoz' };
export default function Yoq() {
  return (
    <>
      <Bosh nom="Sahifa topilmadi" matn="Manzil o‘zgargan yoki xato yozilgan bo‘lishi mumkin." />
      <Bolim>
        <div className="flex flex-wrap gap-2.5">
          <HTugma href="/">Bosh sahifa</HTugma>
          <HTugma tur="chiziq" href="/darsliklar">
            Darsliklar
          </HTugma>
          <HTugma tur="chiziq" href="/testlar">
            Testlar
          </HTugma>
        </div>
      </Bolim>
    </>
  );
}
