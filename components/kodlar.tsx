'use client';
// Admin: 86+ testlari uchun maxsus kodlar va savollar bazasini yuklash
import { useEffect, useRef, useState } from 'react';
import type { Kod } from '@/lib/admin';
import { BOLIM86, JAMI86, YOL86 } from '@/lib/kitob86';
import type { Xom86 } from '@/lib/pullik';
import { MANZIL } from '@/lib/yordam';
import { sora, xabar } from './oyna';
import { Tugma, tugma } from './ui';
const A = () => import('@/lib/admin');
const QUTI = 'rounded-xl border-[1.5px] border-chiz bg-karta',
  L = 'block font-semibold text-sar',
  M = 'maydon mt-1.5 font-normal';
const sana = (d: Date | null) => (d ? d.toLocaleDateString('ru-RU') : '');
const nusxa = (t: string, x: string) =>
  void navigator.clipboard
    .writeText(t)
    .then(() => xabar(x))
    .catch(() => xabar('Nusxa olinmadi. Kodni belgilab, qo‘lda nusxalang.'));
const xat = (k: string) =>
  `“Informatika 86+” testlari uchun maxsus kodingiz: ${k}\n\n1. Saytga kiring yoki ro‘yxatdan o‘ting: ${MANZIL}\n2. Shu sahifani oching: ${MANZIL}${YOL86}\n3. Kodni yozib, “Kodni yoqish” tugmasini bosing.\n\nKod bir marta ishlaydi va hisobingizga biriktiriladi. Uni boshqalarga bermang.`;
export function Kodlar({ xato }: { xato: (e: unknown) => void }) {
  const [R, sR] = useState<Kod[] | null>(null),
    [soni, ss] = useState<number | null>(null),
    [izoh, si] = useState(''),
    [n, sn] = useState(1),
    [b, sb] = useState(false),
    [f, sf] = useState<'hammasi' | 'bosh' | 'olgan'>('hammasi'),
    [q, sq] = useState('');
  const yukla = () =>
    A()
      .then((m) => Promise.all([m.kodlar(), m.bolimSoni()]))
      .then(([k, s]) => {
        sR(k);
        ss(s);
      })
      .catch((e) => {
        sR((x) => x ?? []);
        xato(e);
      });
  useEffect(() => {
    void yukla(); /* eslint-disable-next-line */
  }, []);
  const yarat = async () => {
    sb(true);
    try {
      const k = await (await A()).kodYarat(izoh.trim(), Math.min(50, Math.max(1, n || 1)));
      si('');
      sn(1);
      if (k.length === 1) nusxa(xat(k[0]), 'Kod yaratildi, xabar matni nusxalandi');
      else xabar(`${k.length} ta kod yaratildi`);
      await yukla();
    } catch (e) {
      xato(e);
    }
    sb(false);
  };
  const olgan = R?.filter((k) => k.uid).length ?? 0,
    T = (R ?? []).filter(
      (k) => (f === 'hammasi' || (f === 'olgan') === !!k.uid) && (k.kod + k.izoh + k.email).toLowerCase().includes(q.trim().toLowerCase()),
    );
  return (
    <>
      {soni !== null && soni < BOLIM86.length && <Yuklash soni={soni} xato={xato} tugadi={() => void yukla()} />}
      <section className={QUTI + ' p-5'}>
        <h2 className="!text-[1.2rem]">Yangi kod</h2>
        <p className="mt-1 max-w-[70ch] text-sust">To‘lov kelgach, kod yarating va xaridorga yuboring. Bitta kod bitta hisobni ochadi.</p>
        <form
          className="mt-4 flex flex-wrap items-end gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            void yarat();
          }}
        >
          <label className={L + ' flex-[1_1_240px]'}>
            Kim uchun
            <input className={M} maxLength={100} placeholder="Ism yoki Telegram nomi" value={izoh} onChange={(e) => si(e.target.value)} />
          </label>
          <label className={L + ' w-24'}>
            Soni
            <input type="number" min={1} max={50} className={M} value={n} onChange={(e) => sn(+e.target.value)} />
          </label>
          <button disabled={b} className={tugma()}>
            {b ? 'Yaratilmoqda…' : 'Kod yaratish'}
          </button>
        </form>
      </section>
      <div className="mb-3 mt-6 flex flex-wrap items-center gap-2.5">
        <div role="group" aria-label="Kod holati" className="flex flex-wrap gap-1.5">
          {(
            [
              ['hammasi', `Hammasi (${R?.length ?? 0})`],
              ['bosh', `Ishlatilmagan (${(R?.length ?? 0) - olgan})`],
              ['olgan', `Ishlatilgan (${olgan})`],
            ] as const
          ).map(([k, m]) => (
            <button
              key={k}
              type="button"
              aria-pressed={f === k}
              onClick={() => sf(k)}
              className="min-h-10 rounded-full bg-karta px-4 font-medium aria-pressed:bg-asos aria-pressed:text-white"
            >
              {m}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="maydon min-w-0 flex-[1_1_200px]"
          placeholder="Kod, ism yoki Gmail"
          aria-label="Kod qidirish"
          value={q}
          onChange={(e) => sq(e.target.value)}
        />
      </div>
      <ul className={QUTI + ' divide-y divide-chiz'}>
        {T.map((k) => (
          <li key={k.kod} className="flex flex-wrap items-center gap-x-5 gap-y-2.5 px-4 py-3">
            <div className="min-w-0 flex-[1_1_260px]">
              <p className="flex flex-wrap items-center gap-x-3">
                <b className="select-all font-semibold tracking-wide text-sar">{k.kod}</b>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[.88rem] font-semibold ${k.uid ? (k.faol ? 'bg-yal text-yashil' : 'bg-xatof text-xato') : 'bg-och text-sust'}`}
                >
                  {k.uid ? (k.faol ? 'Ishlatilgan' : 'Bekor qilingan') : 'Ishlatilmagan'}
                </span>
              </p>
              <p className="text-[.95rem] text-sust [overflow-wrap:anywhere]">
                {k.izoh || 'Izohsiz'}, {sana(k.vaqt)}
                {k.uid && (
                  <>
                    . Olgan:{' '}
                    <a className="text-yashil underline" href={`#odamlar/${k.uid}`}>
                      {k.email || 'foydalanuvchi'}
                    </a>
                    , {sana(k.olgan)}
                  </>
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {k.uid ? (
                k.faol && (
                  <Tugma
                    kichik
                    tur="xavf"
                    onClick={() =>
                      sora(
                        `${k.email} uchun 86+ testlari yopilsinmi? Kod qayta ishlamaydi.`,
                        'Yopish',
                        () =>
                          void A()
                            .then((m) => m.ruxsatOl(k.uid))
                            .then(() => {
                              xabar('Ruxsat bekor qilindi');
                              void yukla();
                            })
                            .catch(xato),
                      )
                    }
                  >
                    Ruxsatni bekor qilish
                  </Tugma>
                )
              ) : (
                <>
                  <Tugma kichik tur="chiziq" onClick={() => nusxa(xat(k.kod), 'Xabar matni nusxalandi')}>
                    Xabarni nusxalash
                  </Tugma>
                  <Tugma kichik tur="chiziq" onClick={() => nusxa(k.kod, 'Kod nusxalandi')}>
                    Faqat kod
                  </Tugma>
                  <Tugma
                    kichik
                    tur="xavf"
                    onClick={() =>
                      sora(
                        `${k.kod} o‘chirilsinmi? U endi ishlamaydi.`,
                        'O‘chirish',
                        () =>
                          void A()
                            .then((m) => m.kodOchir(k.kod))
                            .then(() => {
                              xabar('Kod o‘chirildi');
                              void yukla();
                            })
                            .catch(xato),
                      )
                    }
                  >
                    O‘chirish
                  </Tugma>
                </>
              )}
            </div>
          </li>
        ))}
        {!T.length && (
          <li className="px-4 py-4 text-sust">{!R ? 'Yuklanmoqda…' : R.length ? 'Bunday kod topilmadi.' : 'Hali kod yaratilmagan.'}</li>
        )}
      </ul>
      {soni === BOLIM86.length && (
        <details className={QUTI + ' mt-6 px-5'}>
          <summary className="py-3.5 font-semibold text-sar">Savollar bazasi yuklangan: {JAMI86} ta savol. Yangilash</summary>
          <div className="pb-5">
            <Yuklash soni={soni} xato={xato} tugadi={() => void yukla()} ichki />
          </div>
        </details>
      )}
    </>
  );
}
function Yuklash({ soni, xato, tugadi, ichki }: { soni: number; xato: (e: unknown) => void; tugadi: () => void; ichki?: boolean }) {
  const r = useRef<HTMLInputElement>(null),
    [h, sh] = useState('');
  const yubor = async (f: File) => {
    let B: Record<string, Xom86[]>;
    try {
      const j = JSON.parse(await f.text());
      B = j.bolimlar;
      const ok =
        j.tur === '86plus' &&
        BOLIM86.every(
          (b) =>
            Array.isArray(B[b.id]) &&
            B[b.id].length === b.soni &&
            B[b.id].every((q) => typeof q[0] === 'string' && q[1]?.length === 4 && q[1][q[2]] !== undefined),
        );
      if (!ok) throw 0;
    } catch {
      return xabar('Bu fayl mos emas. 86plus-testlar.json faylini tanlang.');
    }
    try {
      const m = await A();
      let i = 0;
      for (const b of BOLIM86) {
        sh(`Yuklanmoqda: ${++i}/${BOLIM86.length}`);
        await m.bolimSaqla(b.id, B[b.id]);
      }
      xabar(`${JAMI86} ta savol yuklandi`);
      tugadi();
    } catch (e) {
      xato(e);
    }
    sh('');
  };
  return (
    <section className={ichki ? '' : 'mb-5 rounded-xl bg-[#fff1d2] p-5 text-[#4a3204] dark:bg-[#4a3710] dark:text-[#ffe9bd]'}>
      {!ichki && <h2 className="!text-[1.2rem] !text-[#4a3204] dark:!text-[#ffe9bd]">Savollar bazasi hali yuklanmagan</h2>}
      <p className="mb-3.5 mt-1 max-w-[70ch]">
        {ichki
          ? 'Yangi fayl tanlasangiz, serverdagi savollar almashtiriladi.'
          : `Hozir ${soni}/${BOLIM86.length} bo‘lim bor. 86plus-testlar.json faylini tanlang, savollar serverga yoziladi. Shundan keyin testlar ishlaydi.`}
      </p>
      <input
        ref={r}
        type="file"
        accept="application/json,.json"
        className="hidden"
        aria-label="Savollar fayli"
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (f) void yubor(f);
        }}
      />
      <Tugma disabled={!!h} onClick={() => r.current?.click()}>
        {h || 'Fayl tanlash'}
      </Tugma>
    </section>
  );
}
