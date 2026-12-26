import baza from '@/data/savollar.json';
import { AttTugma, Variantlar } from '@/components/kurs';
import { TurKitoblar } from '@/components/kitob';
import { TestKartalar } from '@/components/testlar';
import { Bolim, HTugma, Sarlavha, Savollar } from '@/components/ui';
import { FAQ } from '@/lib/matnlar';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/attestatsiya',
  'Informatika attestatsiyasiga tayyorgarlik' + DU,
  'Informatika o‘qituvchilari uchun jonli darslar, yakshanbalik mock test, xatolar tahlili, darslik va test to‘plamlari.',
);
const Q = [
  ['Tanishasiz', 'Birinchi 3 ta dars bepul. Hech narsa to‘lamaysiz.', '#2F5FD0'],
  ['O‘rganasiz', 'Haftada 3 kun Telegramda jonli dars.', '#7A4FB0'],
  ['Sinaysiz', 'Har yakshanba mock test yechasiz.', '#C8452E'],
  ['Tahlil qilasiz', 'Xatolar ko‘rib chiqiladi, sust mavzular qayta ishlanadi.', '#16794F'],
];
export default function Sahifa() {
  return (
    <>
      <Yol y={[['Attestatsiya', '/attestatsiya']]} />
      <section className="bg-[#2449b8]">
        <div className="ich grid items-center gap-8 py-9 sm:grid-cols-[1.2fr_.8fr] sm:py-11">
          <div>
            <h1 className="text-white">Attestatsiyaga ishonch bilan kiring</h1>
            <p className="mt-3 max-w-[52ch] text-[1.08rem] text-[#dce6ff]">
              Jonli darslar, yakshanbalik mock testlar va mustaqil tayyorlanish uchun to‘liq paket.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <AttTugma />
              <HTugma tur="oq" href="/tayyorgarlik-rejasi">
                Shaxsiy reja tuzish
              </HTugma>
            </div>
          </div>
          <img src="/muqova/att.svg" alt="" width={288} height={232} className="mx-auto w-full max-w-[330px] max-sm:max-w-[230px]" />
        </div>
      </section>
      <Bolim>
        <h2>Kurs qanday o‘tadi</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Q.map((x, i) => (
            <li key={x[0]} className="rounded-xl p-5" style={{ background: `color-mix(in srgb,${x[2]} 10%,var(--fon))` }}>
              <b className="mb-3 grid size-9 place-items-center rounded-full font-serif text-white" style={{ background: x[2] }}>
                {i + 1}
              </b>
              <h3>{x[0]}</h3>
              <p className="mt-1">{x[1]}</p>
            </li>
          ))}
        </ol>
      </Bolim>
      <Bolim className="!pt-0">
        <h2>O‘zingizga mosini tanlang</h2>
        <Variantlar />
      </Bolim>
      <Bolim och>
        <Sarlavha>
          Avval bilimingizni sinab ko‘ring
        </Sarlavha>
        <TestKartalar soni={baza.length} />
      </Bolim>
      <Bolim>
        <Sarlavha href="/kitoblar" h="Hamma kitoblar">
          Attestatsiya kitoblari
        </Sarlavha>
        <TurKitoblar ids={['b12', 'b9', 'b10', 'b11']} />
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
