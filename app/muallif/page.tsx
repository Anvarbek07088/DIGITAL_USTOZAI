import { TurKitoblar } from '@/components/kitob';
import { Bolim, Bosh, Tashqi } from '@/components/ui';
import { DU, meta, ORG, Yol } from '@/lib/meta';
import { tugma } from '@/lib/tugma';
import { KANAL, KANAL2, MANZIL } from '@/lib/yordam';
export const metadata = meta(
  '/muallif',
  'Anvarbek Toshmamatov, muallif' + DU,
  'Anvarbek Toshmamatov: Digital Ustoz Informatika loyihasi va “Informatika 86+” kitobi muallifi, attestatsiya kurslari tashkilotchisi.',
);
export default function Sahifa() {
  return (
    <>
      <Yol
        y={[['Anvarbek Toshmamatov', '/muallif']]}
        qosh={[{ '@type': 'Person', name: 'Anvarbek Toshmamatov', url: MANZIL + '/muallif', worksFor: { '@id': MANZIL + '/#org' } }, ORG]}
      />
      <Bosh nom="Anvarbek Toshmamatov" matn="Digital Ustoz Informatika loyihasi muallifi" />
      <Bolim>
        <div className="grid gap-8 sm:grid-cols-[240px_1fr] sm:gap-12">
          <div
            aria-hidden
            className="grid aspect-[4/5] w-full max-w-[240px] place-items-center rounded-xl bg-tun font-serif text-[5.500rem] font-semibold text-sariq"
          >
            AT
          </div>
          <div>
            <p className="max-w-[62ch] text-[1.1rem]">
              Loyiha informatika o‘qituvchilari, IC3 GS6 sertifikatiga tayyorlanayotganlar va raqamli ko‘nikmasini oshirmoqchi bo‘lganlar
              uchun yaratilgan.
            </p>
            <ul className="belgili my-4">
              {[
                'Attestatsiyaga tayyorlov kurslari',
                'IC3 GS6 bo‘yicha 1, 2 va 3-level guruhlari',
                '“Informatika 86+” kitobi',
                'Mock test platformalari',
              ].map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2.5">
              <Tashqi href={KANAL} className={tugma()}>
                Asosiy kanal
              </Tashqi>
              <Tashqi href={KANAL2} className={tugma('chiziq')}>
                Attestatsiya kanali
              </Tashqi>
            </div>
          </div>
        </div>
      </Bolim>
      <Bolim och>
        <h2 className="mb-5">Muallifning kitobi</h2>
        <TurKitoblar ids={['b12']} className="max-w-[240px]" />
      </Bolim>
    </>
  );
}
