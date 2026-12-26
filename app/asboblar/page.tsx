import { Varaqa } from '@/components/asboblar';
import { MasalaYechuvchi } from '@/components/masala';
import { Bolim } from '@/components/ui';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/asboblar',
  'Informatika masalalarini yechish, yechimi bilan' + DU,
  'Sanoq sistemalari, rostlik jadvali, Xartli formulasi, rasm va ovoz hajmi, Sezar va Vijener shifri, ISBN-13, IP manzil: javob va qadamma-qadam yechim.',
);
export default function Sahifa() {
  return (
    <>
      <Yol y={[['Masala yechish', '/asboblar']]} />
      <div className="bg-och">
        <div className="ich pb-10 pt-8 sm:pb-14 sm:pt-10">
          <h1>Masala yechish</h1>
          <p className="mb-6 mt-2 max-w-[80ch] text-[1.06rem]">
            Masala turini tanlang va sonlarni kiriting. Javob va to‘liq yechim shu zahoti qadamma-qadam chiqadi.
          </p>
          <MasalaYechuvchi />
        </div>
      </div>
      <Bolim id="varaqa">
        <div className="grid gap-x-14 gap-y-6 md:grid-cols-2">
          <div>
            <h2>Nazorat ishi uchun test varaqasi</h2>
            <p className="mt-2 max-w-[52ch]">Mavzu va savollar sonini tanlaysiz, sayt chop etishga tayyor varaqa tuzadi.</p>
            <ul className="belgili mt-3">
              <li>Har bir variantda savol va javoblar tartibi boshqacha</li>
              <li>Oxirgi betda o‘qituvchi uchun javoblar kaliti</li>
              <li>Qog‘ozga chop etiladi yoki PDF qilib saqlanadi</li>
            </ul>
          </div>
          <Varaqa />
        </div>
      </Bolim>
    </>
  );
}
