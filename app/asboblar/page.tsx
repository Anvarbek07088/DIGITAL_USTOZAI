import lugat from '@/data/lugat.json';
import { Baho, Lugat, Sanoq, Tanlagich, Taymer, Varaqa } from '@/components/asboblar';
import { Bolim, Bosh } from '@/components/ui';
import { DU, meta, Yol } from '@/lib/meta';
export const metadata = meta(
  '/asboblar',
  'O‘qituvchi uchun onlayn asboblar' + DU,
  'Dars taymeri, guruhlarga bo‘lish, sanoq sistemalari kalkulyatori, baho hisoblagich, test varaqasi va IC3 lug‘ati. Bepul.',
);
const S = [
  ['Blooket', 'o‘yin va bellashuvlar', 'https://www.blooket.com'],
  ['Gimkit', 'strategik o‘yinlar', 'https://www.gimkit.com'],
  ['Wayground (Quizizz)', 'interaktiv testlar', 'https://wayground.com'],
  ['Kahoot!', 'tezkor savol-javob', 'https://kahoot.com'],
  ['Quizlet', 'kartochkalar', 'https://quizlet.com'],
  ['Scratch', 'vizual dasturlash', 'https://scratch.mit.edu'],
  ['W3Schools', 'HTML, CSS, Python, SQL', 'https://www.w3schools.com'],
  ['Python.org', 'Python’ning rasmiy sayti', 'https://www.python.org'],
];
export default function Sahifa() {
  return (
    <>
      <Yol y={[['Ustoz asboblari', '/asboblar']]} />
      <Bosh nom="Ustoz asboblari" matn="Darsda proyektorga chiqarib ishlatasiz. Kiritilgan ismlar hech qayerga yuborilmaydi." />
      <Bolim>
        <div className="grid gap-x-14 gap-y-11 md:grid-cols-2">
          <Tanlagich />
          <Taymer />
          <Sanoq />
          <Baho />
        </div>
      </Bolim>
      <Bolim och>
        <div className="grid gap-x-14 gap-y-5 md:grid-cols-2">
          <div>
            <h2>Test varaqasi tuzish</h2>
            <p className="mt-2 text-sust">
              Mavzu va savollar sonini tanlang. Har bir variantda savollar va javoblar tartibi boshqacha bo‘ladi, oxirida javoblar kaliti
              chiqadi. Qog‘ozga chop eting yoki PDF qilib saqlang.
            </p>
          </div>
          <Varaqa />
        </div>
      </Bolim>
      <Bolim id="lugat">
        <Lugat q={lugat as string[][]} />
      </Bolim>
      <Bolim className="!pt-0">
        <div className="grid gap-x-14 gap-y-4 md:grid-cols-2">
          <div>
            <h2>Dars uchun saytlar</h2>
            <p className="mt-2 text-sust">O‘yin, bellashuv va mustaqil o‘rganish uchun.</p>
          </div>
          <div>
            {S.map((x) => (
              <a
                key={x[0]}
                href={x[2]}
                target="_blank"
                rel="noopener"
                className="flex justify-between gap-3 border-b border-chiz py-2.5 font-semibold text-sar hover:underline"
              >
                {x[0]}
                <span className="font-normal text-sust">{x[1]}</span>
              </a>
            ))}
          </div>
        </div>
      </Bolim>
    </>
  );
}
