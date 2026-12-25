import xom from '@/data/savollar.json';
import { BoshlaTugma } from '@/components/testlar';
import { Bolim, Bosh, Havola, Sarlavha, Savollar } from '@/components/ui';
import { MAVZULAR } from '@/lib/mavzular';
import { DU, meta, Yol } from '@/lib/meta';
import type { Savol } from '@/lib/tur';
import { HARF } from '@/lib/yordam';
type P = { params: Promise<{ mavzu: string }> };
const baza = xom as unknown as Savol[],
  ol = (s: string) => MAVZULAR.find((m) => m.slug === s)!;
export const dynamicParams = false;
export const generateStaticParams = () => MAVZULAR.map((m) => ({ mavzu: m.slug }));
export async function generateMetadata({ params }: P) {
  const m = ol((await params).mavzu);
  return meta('/testlar/' + m.slug, `${m.qidiruv}: testlar javobi bilan` + DU, m.tavsif + ' Bepul onlayn test, izohli javoblar.');
}
export default async function Sahifa({ params }: P) {
  const m = ol((await params).mavzu),
    Q = baza.filter((r) => r[0] === m.id);
  return (
    <>
      <Yol
        y={[
          ['Testlar', '/testlar'],
          [`${m.nom}: onlayn test`, '/testlar/' + m.slug],
        ]}
      />
      <Bosh nom={`${m.nom}: onlayn test`} matn={m.tavsif} />
      <Bolim>
        <div className="flex flex-wrap gap-2.5">
          <BoshlaTugma soz={{ n: 10, sek: 600, c: m.id, nm: m.nom }}>10 ta savollik test</BoshlaTugma>
          <BoshlaTugma tur="chiziq" soz={{ n: 10, sek: 0, c: m.id, mashq: true, nm: m.nom }}>
            Vaqtsiz mashq
          </BoshlaTugma>
        </div>
      </Bolim>
      <Bolim className="!pt-0">
        <div className="grid gap-x-14 gap-y-4 md:grid-cols-[2fr_3fr]">
          <div>
            <h2>Namuna savollar</h2>
            <p className="mt-2 text-sust">
              Avval o‘zingiz javob bering, keyin savolni bosib tekshiring. Bu mavzuda bazada jami {Q.length} ta savol bor.
            </p>
          </div>
          <Savollar
            q={Q.slice(0, 8).map((r) => [
              r[2],
              <div key={r[2]}>
                {(r.slice(3, 7) as string[]).sort().map((v, i) => (
                  <p key={v}>
                    {HARF[i]}) {v}
                  </p>
                ))}
                <p className="mt-2">
                  <b className="text-sar">Javob: {r[3]}.</b> {r[7]}
                </p>
              </div>,
            ])}
          />
        </div>
      </Bolim>
      <Bolim och>
        <Sarlavha href="/testlar" h="Barcha testlar">
          Boshqa mavzular
        </Sarlavha>
        <div className="grid gap-x-14 sm:grid-cols-2">
          {MAVZULAR.filter((x) => x.id !== m.id).map((x) => (
            <Havola
              key={x.id}
              href={'/testlar/' + x.slug}
              className="flex justify-between gap-3 border-b border-chiz py-3 font-semibold text-sar hover:underline"
            >
              {x.nom}
              <span className="font-normal text-sust">{baza.filter((r) => r[0] === x.id).length} ta savol</span>
            </Havola>
          ))}
        </div>
      </Bolim>
    </>
  );
}
