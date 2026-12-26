import baza from '@/data/savollar.json';
import { AttTugma, Variantlar } from '@/components/kurs';
import { Bolim, Havola, HTugma, Savollar } from '@/components/ui';
import { Videolar } from '@/components/videolar';
import { JAMI86, YOL86 } from '@/lib/kitob86';
import { FAQ } from '@/lib/matnlar';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/attestatsiya',
  'Informatika attestatsiyasi: bepul videodarslar va kurs' + DU,
  'Informatika o‘qituvchilari uchun attestatsiyaga tayyorgarlik: bepul videodarslar, jonli kurs, yakshanbalik mock test, test va kitoblar.',
);
const MUSTAQIL = [
  ['/testlar', 'Bepul test', `${baza.length} ta savol, javob va izohi bilan`],
  [YOL86, 'Informatika 86+ testlari', `${JAMI86} ta savol, ichida 8 ta namunaviy imtihon`],
  ['/tayyorgarlik-rejasi', 'Shaxsiy reja', 'Imtihon kunigacha mavzular jadvali'],
  ['/kitoblar?tur=Attestatsiya', 'Attestatsiya kitoblari', 'Nazariya, masala va testlar'],
];
export default function Sahifa() {
  return (
    <>
      <Yol y={[['Attestatsiya', '/attestatsiya']]} />
      <section className="bg-[#dce7fd] dark:bg-och">
        <div className="ich grid items-center gap-8 py-6 sm:grid-cols-[1.3fr_.7fr] sm:py-9">
          <div>
            <h1>Attestatsiyaga ishonch bilan kiring</h1>
            <p className="mt-3 max-w-[52ch] text-[1.08rem]">
              Bepul videodarslardan boshlang. Ustoz bilan birga tayyorlanmoqchi bo‘lsangiz, jonli kursga qo‘shiling.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 max-sm:[&>*]:flex-1 max-sm:[&>*]:whitespace-nowrap">
              <AttTugma />
              <HTugma tur="chiziq" className="!border-sar/35 hover:!border-sar" href="#kurslar">
                Kurs va narxlar
              </HTugma>
            </div>
          </div>
          <img src="/muqova/att.svg" alt="" width={288} height={232} className="mx-auto w-full max-w-[260px] max-sm:hidden" />
        </div>
      </section>
      <Bolim id="darslar">
        <h2 className="mb-5">Bepul videodarslar</h2>
        <Videolar />
      </Bolim>
      <Bolim och id="kurslar" className="scroll-mt-14">
        <h2>Kurslar</h2>
        <Variantlar />
      </Bolim>
      <Bolim>
        <h2>Mustaqil tayyorlanish uchun</h2>
        <ul className="mt-3 grid gap-x-14 sm:grid-cols-2">
          {MUSTAQIL.map(([h, n, m]) => (
            <li key={h} className="border-b border-chiz">
              <Havola href={h} className="group block py-2.5 sm:py-3.5">
                <b className="text-sar group-hover:underline">{n}</b>
                <span className="block text-sust">{m}</span>
              </Havola>
            </li>
          ))}
        </ul>
      </Bolim>
      <Bolim className="!pt-0">
        <div className="grid gap-x-14 gap-y-4 md:grid-cols-[2fr_3fr]">
          <h2>Kurs haqida savollar</h2>
          <Savollar
            q={[
              FAQ[3],
              ['Darslar qayerda o‘tadi?', 'Telegramda, jonli videochat orqali. Guruh havolasini yuqoridagi tugma ochadi.'],
              ['To‘lov qanday qilinadi?', 'Bepul darslardan keyin admin bilan kelishasiz, to‘lov usulini admin tushuntiradi.'],
            ]}
          />
        </div>
      </Bolim>
    </>
  );
}
