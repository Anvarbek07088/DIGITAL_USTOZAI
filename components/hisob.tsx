'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { ULANGAN } from '@/lib/firebase-sozlama';
import { chiq, hisobOchir, ismSaqla, kir, royxat, tasdiqTekshir, tikla, useHisob, xatYubor } from '@/lib/hisob';
import { mavzuNom } from '@/lib/mavzular';
import { BOSH, BOSHOB, qoy, useMijoz, useOmbor } from '@/lib/ombor';
import type { Kun, Mavzu, Natija, Reja, Savol } from '@/lib/tur';
import { useXatolar } from '@/lib/test';
import { bugun } from '@/lib/yordam';
import { Belgi } from './belgi';
import { Oyna, sora, xabar, Yopish } from './oyna';
import { SovrinKabinet } from './sovrin';
import { qaytManzil } from './talab';
import { BoshlaTugma, foizQ } from './testlar';
import { Bolim, Bosh, Foizlar, Havola, HTugma, Tugma, tugma } from './ui';
const L = 'block font-semibold text-sar',
  M = 'maydon mt-1.5 font-normal',
  XA = 'rounded-lg bg-xatof px-3.5 py-2.5 text-xato';
function Parol({ q, s, yangi, nom = 'Parol' }: { q: string; s: (x: string) => void; yangi?: boolean; nom?: string }) {
  const [k, sk] = useState(false);
  return (
    <div>
      <label className={L} htmlFor="parol">
        {nom}
      </label>
      <div className="relative mt-1.5">
        <input
          id="parol"
          className="maydon !pr-12"
          type={k ? 'text' : 'password'}
          required
          minLength={yangi ? 8 : 1}
          autoComplete={yangi ? 'new-password' : 'current-password'}
          value={q}
          onChange={(e) => s(e.target.value)}
        />
        <button
          type="button"
          aria-pressed={k}
          aria-label="Parolni ko‘rsatish"
          className="absolute right-0.5 top-0.5 grid size-[42px] place-items-center text-sust aria-pressed:text-sar"
          onClick={() => sk(!k)}
        >
          <Belgi n="koz" />
        </button>
      </div>
      {yangi && <p className="mt-1.5 text-[.94rem] text-sust">Kamida 8 ta belgi. Gmail parolingizni emas, yangi parol o‘ylab toping.</p>}
    </div>
  );
}
export function HisobForma({ tur }: { tur: 'kirish' | 'royxat' | 'tiklash' }) {
  const r = useRouter(),
    h = useHisob(),
    [ism, si] = useState(''),
    [e, se] = useState(''),
    [p, sp] = useState(''),
    [x, sx] = useState(''),
    [b, sb] = useState(false),
    [ok, sok] = useState(false);
  useEffect(() => {
    if (h.holat === 'kirgan' && !b) r.replace('/kabinet');
  }, [h.holat, b, r]);
  const yubor = async () => {
    sx('');
    if (tur === 'royxat' && !(/\p{L}/u.test(p) && /\d/.test(p))) return sx('Parolda kamida bitta harf va bitta raqam bo‘lsin.');
    sb(true);
    try {
      if (tur === 'tiklash') {
        await tikla(e);
        sok(true);
        sb(false);
        return;
      }
      if (tur === 'royxat') {
        await royxat(ism, e, p);
        xabar('Hisob ochildi');
      } else {
        await kir(e, p);
        xabar('Xush kelibsiz');
      }
      r.replace(qaytManzil());
    } catch (q) {
      sx((q as Error).message);
      sb(false);
    }
  };
  const havola = 'font-semibold text-asosm underline underline-offset-4';
  return (
    <div className="w-full max-w-[420px]">
      <h1>{{ kirish: 'Hisobga kirish', royxat: 'Hisob ochish', tiklash: 'Parolni tiklash' }[tur]}</h1>
      <p className="mt-2 text-sust">
        {
          {
            kirish: 'Natijalaringiz, rejangiz va saqlangan darsliklaringiz sizni kutyapti.',
            royxat: 'Bepul. Shundan keyin test yechasiz, darsliklarni yuklaysiz va kitob buyurtma qilasiz.',
            tiklash: 'Gmail manzilingizni yozing, unga yangi parol qo‘yish havolasini yuboramiz.',
          }[tur]
        }
      </p>
      {!ULANGAN && (
        <p className="mt-4 rounded-lg bg-[#ffe3dd] px-3.5 py-2.5 text-[#4a150c] dark:bg-[#4a221b] dark:text-[#ffd9d1]">
          Hisoblar tez orada ishga tushadi. Hozircha saytdan kirmasdan foydalanavering.
        </p>
      )}
      {ok ? (
        <div className="mt-6">
          <p className="rounded-lg bg-yal px-4 py-3">
            Agar <b className="text-sar">{e}</b> bilan hisob ochilgan bo‘lsa, xat bir necha daqiqada keladi. Ko‘rinmasa, “Spam” papkasini
            tekshiring.
          </p>
          <HTugma href="/kirish" className="mt-4">
            Kirish sahifasi
          </HTugma>
        </div>
      ) : (
        <form
          className="mt-6 grid gap-4"
          onSubmit={(ev) => {
            ev.preventDefault();
            void yubor();
          }}
        >
          {tur === 'royxat' && (
            <label className={L}>
              Ism va familiya
              <input className={M} required maxLength={60} autoComplete="name" value={ism} onChange={(ev) => si(ev.target.value)} />
            </label>
          )}
          <label className={L}>
            Gmail
            <input
              className={M}
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="ism@gmail.com"
              value={e}
              onChange={(ev) => se(ev.target.value)}
            />
          </label>
          {tur !== 'tiklash' && <Parol q={p} s={sp} yangi={tur === 'royxat'} />}
          {x && (
            <p role="alert" className={XA}>
              {x}
            </p>
          )}
          <button disabled={b || !ULANGAN} className={tugma('asosiy', false, 'w-full')}>
            {b ? 'Kuting…' : { kirish: 'Kirish', royxat: 'Hisob ochish', tiklash: 'Havola yuborish' }[tur]}
          </button>
        </form>
      )}
      <p className="mt-5 text-sust">
        {tur === 'royxat' ? (
          <>
            Hisobingiz bormi?{' '}
            <Havola href="/kirish" className={havola}>
              Kirish
            </Havola>
          </>
        ) : (
          <>
            Hisobingiz yo‘qmi?{' '}
            <Havola href="/royxatdan-otish" className={havola}>
              Hisob ochish
            </Havola>
          </>
        )}
      </p>
      {tur === 'kirish' && (
        <p className="mt-1.5">
          <Havola href="/parolni-tiklash" className={havola}>
            Parolni unutdingizmi?
          </Havola>
        </p>
      )}
      {tur === 'royxat' && (
        <p className="mt-3 text-[.94rem] text-sust">
          Hisob ochish orqali{' '}
          <Havola href="/maxfiylik" className="underline">
            maxfiylik qoidalariga
          </Havola>{' '}
          rozilik bildirasiz.
        </p>
      )}
    </div>
  );
}
function Grafik({ a }: { a: number[] }) {
  const W = 640,
    x = (i: number) => (a.length < 2 ? W / 2 : 72 + (i * (W - 92)) / (a.length - 1)),
    y = (v: number) => 190 - v * 1.7;
  return (
    <svg viewBox={`0 0 ${W} 210`} role="img" aria-label={`Test natijalari: ${a.join(', ')} foiz`} className="w-full">
      {[0, 50, 100].map((v) => (
        <g key={v}>
          <path d={`M72 ${y(v)}H${W - 10}`} className="stroke-chiz" />
          <text x="0" y={y(v) + 5} fontSize="14" className="fill-sust font-medium max-sm:[font-size:26px]">
            {v}%
          </text>
        </g>
      ))}
      <polyline
        points={a.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
        className="fill-none stroke-moviy"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {a.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r="5" className="fill-sar">
          <title>{v}%</title>
        </circle>
      ))}
    </svg>
  );
}
const KUN0: Kun = {};
export function Kabinet() {
  const h = useHisob(),
    mijoz = useMijoz(),
    H = useOmbor<Natija[]>('his', BOSH),
    K = useOmbor<Mavzu>('mavzu', BOSHOB),
    X = useOmbor<Savol[]>('xato', BOSH),
    R = useOmbor<Reja | null>('reja', null),
    D = useOmbor<string[]>('dars', BOSH),
    F = useOmbor<string[]>('fav', BOSH),
    kun = useOmbor<Kun>('kun', KUN0),
    xk = useXatolar();
  const kirgan = h.holat === 'kirgan',
    ort = H.length ? Math.round(H.reduce((a, x) => a + x.pc, 0) / H.length) : 0,
    ket = mijoz && (kun.d ?? 0) >= bugun() - 1 ? (kun.k ?? 0) : 0;
  const sust = Object.keys(K)
    .filter((c) => mavzuNom(c) && K[c][1] >= 3 && K[c][0] < K[c][1])
    .sort((a, b) => K[a][0] / K[a][1] - K[b][0] / K[b][1])[0];
  const Q = ({ n, t }: { n: ReactNode; t: string }) => (
      <>
        <b className="block font-serif text-[1.7rem] font-semibold leading-none text-sar">{n}</b>
        <span className="mt-1.5 block">{t}</span>
      </>
    ),
    kc = 'rounded-xl border-[1.5px] border-chiz bg-karta p-4 text-left text-sust hover:border-sar';
  return (
    <>
      <Bosh
        nom={kirgan ? `Salom, ${h.ism}` : 'Shaxsiy kabinet'}
        matn={
          H.length
            ? `${H.length} ta test yechdingiz, o‘rtacha natija ${ort}%.${ket ? ` Kun savoliga ${ket} kun ketma-ket javob berdingiz.` : ''}`
            : 'Hali test yechmagansiz. Birinchisidan boshlang.'
        }
      />
      <Bolim>
        {h.holat === 'mehmon' && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-tun px-5 py-5 text-[#dcf4f8] sm:px-6">
            <p className="max-w-[56ch]">
              <b className="text-white">Natijalaringiz hozir faqat shu qurilmada.</b> Hisob ochsangiz, ular yo‘qolmaydi va boshqa qurilmada
              ham ko‘rinadi.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <HTugma tur="sariq" href="/royxatdan-otish">
                Hisob ochish
              </HTugma>
              <HTugma tur="oq" href="/kirish">
                Kirish
              </HTugma>
            </div>
          </div>
        )}
        {kirgan && !h.tasdiq && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#ffe3dd] px-5 py-4 text-[#4a150c] dark:bg-[#4a221b] dark:text-[#ffd9d1]">
            <p className="max-w-[60ch]">
              {h.email} manziliga tasdiqlash xati yuborildi. Havolani bosing: parolni unutsangiz, hisobni shu Gmail orqali tiklaysiz.
            </p>
            <div className="flex gap-4 font-semibold underline underline-offset-4 [&>button]:min-h-11">
              <button
                type="button"
                onClick={() =>
                  void tasdiqTekshir()
                    .then((x) => xabar(x ? 'Gmail tasdiqlandi' : 'Hali tasdiqlanmagan. Xatdagi havolani bosing.'))
                    .catch(() => xabar('Internetga ulanib bo‘lmadi'))
                }
              >
                Tasdiqladim
              </button>
              <button
                type="button"
                onClick={() =>
                  void xatYubor()
                    .then(() => xabar('Xat yuborildi'))
                    .catch((e: Error) => xabar(e.message))
                }
              >
                Xatni qayta yuborish
              </button>
            </div>
          </div>
        )}
        {kirgan && mijoz && <SovrinKabinet />}
        {h.admin && (
          <HTugma href="/admin" className="mb-6">
            <Belgi n="qalqon" />
            Admin panel
          </HTugma>
        )}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Havola href="/tayyorgarlik-rejasi" className={kc}>
            <Q n={R ? `${Math.round((R.ok.filter(Boolean).length / R.list.length) * 100)}%` : '+'} t={R ? 'Tayyorgarlik rejasi' : 'Tayyorgarlik rejasi tuzish'} />
          </Havola>
          <button type="button" onClick={xk} className={kc}>
            <Q n={X.length} t="Xatolar daftaridagi savol" />
          </button>
          <Havola href="/darsliklar?saqlangan" className={kc}>
            <Q n={D.length} t="Saqlangan darslik" />
          </Havola>
          <Havola href="/kitoblar?tur=Sevimlilar" className={kc}>
            <Q n={F.length} t="Sevimli kitob" />
          </Havola>
        </div>
      </Bolim>
      <Bolim className="!pt-0">
        {Object.keys(K).length ? (
          <div className="grid gap-x-14 gap-y-5 md:grid-cols-[2fr_3fr]">
            <div>
              <h2>O‘zlashtirish</h2>
              {sust && (
                <>
                  <p className="mt-2 text-sust">Eng sust mavzu: {mavzuNom(sust)}.</p>
                  <BoshlaTugma className="mt-3" soz={{ n: 10, sek: 0, c: +sust, mashq: true, nm: mavzuNom(sust) }}>
                    Shu mavzuni mashq qilish
                  </BoshlaTugma>
                </>
              )}
            </div>
            <Foizlar q={foizQ(K)} />
          </div>
        ) : (
          <BoshlaTugma>Bepul testni boshlash</BoshlaTugma>
        )}
      </Bolim>
      {H.length > 0 && (
        <>
          <Bolim className="!pt-0">
            <div className="grid gap-x-14 gap-y-4 md:grid-cols-[2fr_3fr]">
              <div>
                <h2>Natijalar grafigi</h2>
                <p className="mt-2 text-sust">Oxirgi {Math.min(H.length, 15)} ta test.</p>
              </div>
              <Grafik a={H.slice(-15).map((x) => x.pc)} />
            </div>
          </Bolim>
          <Bolim className="!pt-0">
            <h2>Testlar tarixi</h2>
            <div className="mt-2 overflow-x-auto">
              <table className="jadval">
                <thead>
                  <tr>
                    <th>Sana</th>
                    <th>Test</th>
                    <th>To‘g‘ri</th>
                    <th>Foiz</th>
                  </tr>
                </thead>
                <tbody>
                  {H.slice()
                    .reverse()
                    .slice(0, 30)
                    .map((x, i) => (
                      <tr key={i}>
                        <td>{x.d}</td>
                        <td>{x.m || 'Test'}</td>
                        <td>
                          {x.ok}/{x.n}
                        </td>
                        <td>
                          <b className="text-sar">{x.pc}%</b>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <Tugma
              kichik
              tur="chiziq"
              className="mt-4"
              onClick={() =>
                sora('Barcha test natijalari o‘chirilsinmi?', 'O‘chirish', () => {
                  qoy('his', null);
                  qoy('mavzu', null);
                  qoy('xato', null);
                })
              }
            >
              Natijalarni o‘chirish
            </Tugma>
          </Bolim>
        </>
      )}
      {kirgan && <Sozlama ism={h.ism ?? ''} email={h.email ?? ''} />}
    </>
  );
}
function Sozlama({ ism, email }: { ism: string; email: string }) {
  const [i, si] = useState(ism),
    [o, so] = useState(false),
    [p, sp] = useState(''),
    [x, sx] = useState(''),
    [b, sb] = useState(false);
  return (
    <Bolim och>
      <h2>Hisob sozlamalari</h2>
      <p className="mt-1.5 text-sust">{email}</p>
      <form
        className="mt-4 flex max-w-[480px] items-end gap-2.5"
        onSubmit={(e) => {
          e.preventDefault();
          if (i.trim())
            void ismSaqla(i.trim())
              .then(() => xabar('Ism saqlandi'))
              .catch((q: Error) => xabar(q.message));
        }}
      >
        <label className={L + ' flex-1'}>
          Ism va familiya
          <input className={M} maxLength={60} value={i} onChange={(e) => si(e.target.value)} />
        </label>
        <button className={tugma('chiziq')}>Saqlash</button>
      </form>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Tugma tur="chiziq" onClick={() => void chiq().then(() => xabar('Hisobdan chiqdingiz'))}>Hisobdan chiqish</Tugma>
        <Tugma
          tur="xavf"
          onClick={() => {
            sp('');
            sx('');
            so(true);
          }}
        >
          Hisobni o‘chirish
        </Tugma>
      </div>
      <Oyna ochiq={o} yop={() => so(false)}>
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            sb(true);
            sx('');
            void hisobOchir(p)
              .then(() => {
                so(false);
                xabar('Hisob o‘chirildi');
              })
              .catch((q: Error) => sx(q.message))
              .finally(() => sb(false));
          }}
        >
          <h2 className="pr-8">Hisobni o‘chirish</h2>
          <p>Natijalar, reja va saqlangan darsliklar butunlay o‘chadi. Tasdiqlash uchun parolingizni yozing.</p>
          <Parol q={p} s={sp} />
          {x && (
            <p role="alert" className={XA}>
              {x}
            </p>
          )}
          <button disabled={b} className={tugma('xavf')}>
            {b ? 'Kuting…' : 'Butunlay o‘chirish'}
          </button>
        </form>
        <Yopish yop={() => so(false)} />
      </Oyna>
    </Bolim>
  );
}
export function HisobTaklif() {
  const h = useHisob(),
    k = h.holat === 'kirgan';
  return (
    <div>
      <h2>{k ? 'Natijalaringiz hisobingizda' : 'Bepul hisob oching'}</h2>
      <p className="mt-2 max-w-[56ch] text-sust">
        {k
          ? 'Test natijalari, reja va saqlangan darsliklar barcha qurilmalaringizda bir xil ko‘rinadi.'
          : 'Test yechish, darslik yuklash va kitob buyurtma qilish uchun Gmail va parol bilan ro‘yxatdan o‘ting. Natijalaringiz telefon va kompyuterda bir xil ko‘rinadi.'}
      </p>
      <HTugma tur="chiziq" className="mt-4 bg-karta" href={k ? '/kabinet' : '/royxatdan-otish'}>
        {k ? 'Kabinetni ochish' : 'Hisob ochish'}
      </HTugma>
    </div>
  );
}
