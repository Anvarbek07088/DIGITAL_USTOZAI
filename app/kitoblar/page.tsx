import { Dokon } from '@/components/kitob';
import { Bolim } from '@/components/ui';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/kitoblar',
  'Informatika va IC3 GS6 kitoblari' + DU,
  'Informatika 86+, Level UP 900+ test, attestatsiya darsligi va IC3 GS6 Level 1–3 qo‘llanmalari. Telegram orqali buyurtma.',
);
const QADAM = [
  ['Savatga soling', 'Bir nechta kitobni birdan tanlash mumkin.'],
  ['Telegramda buyurtma bering', 'Admin bilan chat tayyor matn bilan ochiladi.'],
  ['Kitobni oling', 'To‘lovdan keyin admin kitobni Telegram orqali yuboradi.'],
];
export default function Sahifa() {
  return (
    <>
      <Yol y={[['Kitoblar', '/kitoblar']]} />
      <Bolim className="!pb-10 !pt-8 sm:!pt-10">
        <h1>Kitoblar</h1>
        <p className="mb-6 mt-2 text-[1.06rem] text-sust">Attestatsiya va IC3 GS6 uchun qo‘llanma va test to‘plamlari.</p>
        <Dokon />
      </Bolim>
      <Bolim och>
        <h2>Qanday buyurtma beriladi</h2>
        <ol className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-3">
          {QADAM.map(([a, b], i) => (
            <li key={a} className="flex gap-3.5">
              <b className="grid size-9 shrink-0 place-items-center rounded-full bg-asos font-serif text-white">{i + 1}</b>
              <span>
                <b className="text-sar">{a}</b>
                <span className="block text-sust">{b}</span>
              </span>
            </li>
          ))}
        </ol>
      </Bolim>
    </>
  );
}
