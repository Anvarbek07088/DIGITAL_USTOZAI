import baza from '@/data/savollar.json';
import { Manzara, Tabrik } from '@/components/fest';
import { HisobTaklif } from '@/components/hisob';
import { BoshKitoblar } from '@/components/kitob';
import { Elonlar, Fikrlar, KursBlok } from '@/components/kurs';
import { QidiruvMaydon } from '@/components/qidiruv';
import { RejaTaklif } from '@/components/reja';
import { BoshKarta } from '@/components/sovrin';
import { TestKartalar } from '@/components/testlar';
import { Bolim, Havola, Sarlavha, Savollar } from '@/components/ui';
import { DARSLIK, PDF_SONI, SINFLAR } from '@/lib/fanlar';
import { LD, meta, ORG } from '@/lib/meta';
import { FAQ, NIMA } from '@/lib/matnlar';
import { MANZIL } from '@/lib/yordam';
export const metadata = meta(
  '',
  'Digital Ustoz Informatika: darslik, test va kurslar',
  'Digital Ustoz Informatika: o‘qituvchilar uchun attestatsiya va IC3 GS6 ga tayyorgarlik, izohli onlayn testlar, 5–11-sinf darsliklari PDF.',
);
export default function Sahifa() {
  return (
    <>
      <LD
        q={[
          ORG,
          {
            '@type': 'WebSite',
            '@id': MANZIL + '/#site',
            name: 'Digital Ustoz',
            alternateName: ['Digital Ustoz Informatika', 'DigitalUstoz'],
            url: MANZIL + '/',
            inLanguage: 'uz',
            publisher: { '@id': MANZIL + '/#org' },
          },
        ]}
      />
      <section className="relative overflow-hidden bg-och fest:bg-[#c6eaf1] fest:dark:bg-[#0b2429]">
        <Manzara />
        <div className="ich relative z-[1] grid items-center gap-6 pb-9 pt-6 sm:pt-8 fest:pb-[84px] lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:pt-10 lg:fest:pb-36">
          <div>
            <h1 className="!text-[clamp(1.85rem,4.4vw,3.3rem)]">Bugun nimani o‘rganamiz?</h1>
            <p className="mt-3.5 max-w-[30em] text-[1.1rem] text-matn">
              Informatika attestatsiyasi va IC3 GS6 ga tayyorgarlik, <span className="whitespace-nowrap">5–11-sinf</span> darsliklari va
              masalalar yechimi.
            </p>
            <QidiruvMaydon />
            <div className="mt-3 flex gap-2 max-sm:-mx-4 max-sm:overflow-x-auto max-sm:px-4 max-sm:[scrollbar-width:none] sm:flex-wrap">
              {[
                ['/darsliklar/9-sinf', '9-sinf darsliklari'],
                ['/testlar/algoritm-va-python', 'Python testi'],
                ['/kitoblar?tur=Informatika', '86+ kitobi'],
                ['/ic3-gs6', 'IC3 guruhlari'],
              ].map(([h, t]) => (
                <Havola
                  key={h}
                  href={h}
                  className="flex min-h-10 shrink-0 items-center rounded-full bg-karta px-3.5 text-[.95rem] font-medium transition-colors hover:bg-asos hover:text-white"
                >
                  {t}
                </Havola>
              ))}
            </div>
          </div>
          <BoshKarta />
        </div>
      </section>
      <Tabrik />
      <Bolim>
        <Sarlavha>
          Bilimingizni sinang
        </Sarlavha>
        <TestKartalar soni={baza.length} />
      </Bolim>
      <Bolim className="!pt-0">
        <KursBlok />
      </Bolim>
      <Bolim className="!pt-0">
        <BoshKitoblar />
      </Bolim>
      <Bolim och>
        <div className="grid gap-x-14 gap-y-9 md:grid-cols-2">
          <RejaTaklif />
          <HisobTaklif />
        </div>
      </Bolim>
      <Bolim>
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h2>Sinf darsliklari</h2>
          <p className="text-sust">{PDF_SONI} ta PDF, bepul</p>
        </div>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {SINFLAR.map((g) => (
            <Havola
              key={g}
              href={`/darsliklar/${g}-sinf`}
              className="rounded-xl border-[1.5px] border-chiz bg-karta px-2 py-2.5 text-center sm:py-3.5 text-[.95rem] text-sust transition-colors hover:border-sar"
            >
              <b className="mb-1 block font-serif text-[1.7rem] font-semibold leading-none text-sar">{g}</b>
              {DARSLIK[g].length} ta fan
            </Havola>
          ))}
        </div>
      </Bolim>
      <Fikrlar />
      <Bolim och>
        <div className="grid gap-x-14 gap-y-8 md:grid-cols-2">
          <div>
            <h2 className="mb-2">E’lonlar</h2>
            <Elonlar />
          </div>
          <div>
            <h2 className="mb-2">Ko‘p so‘raladigan savollar</h2>
            <Savollar q={[NIMA, ...FAQ]} />
          </div>
        </div>
      </Bolim>
    </>
  );
}
