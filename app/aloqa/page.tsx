import { AdminHavola, AloqaForma } from '@/components/kurs';
import { Bolim, Bosh, Tashqi } from '@/components/ui';
import { DU, meta, Yol } from '@/lib/meta';
import { KANAL, KANAL2 } from '@/lib/yordam';
export const metadata = meta(
  '/aloqa',
  'Aloqa va Telegram kanallar' + DU,
  'Digital Ustoz Informatika bilan bog‘lanish: Telegram kanallar, kurs va kitoblar admini, murojaat boti.',
);
const Q = [
  [
    'Asosiy kanal',
    <Tashqi key="1" href={KANAL}>
      @Informatika_ic3_ser
    </Tashqi>,
  ],
  [
    'Attestatsiya kanali',
    <Tashqi key="2" href={KANAL2}>
      @Digital_Ustoz_AT
    </Tashqi>,
  ],
  ['Kurs va kitoblar admini', <AdminHavola key="3" />],
  [
    'IC3 bo‘yicha admin',
    <Tashqi key="4" href="https://t.me/IC3_masterUz">
      @IC3_masterUz
    </Tashqi>,
  ],
  [
    'Murojaat boti',
    <Tashqi key="5" href="https://t.me/digital_ustoz_ic3_bot">
      @digital_ustoz_ic3_bot
    </Tashqi>,
  ],
] as const;
export default function Sahifa() {
  return (
    <>
      <Yol y={[['Aloqa', '/aloqa']]} />
      <Bosh nom="Aloqa" matn="Savolingizni yozing, Telegramda admin bilan chat ochiladi." />
      <Bolim>
        <div className="grid gap-x-14 gap-y-9 md:grid-cols-2">
          <AloqaForma />
          <dl>
            {Q.map(([a, b]) => (
              <div key={a} className="border-b border-chiz py-3 sm:grid sm:grid-cols-2 sm:gap-4">
                <dt className="font-serif font-semibold text-sar">{a}</dt>
                <dd>{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Bolim>
    </>
  );
}
