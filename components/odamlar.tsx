'use client';
import { useEffect, useState } from 'react';
import type { QueryDocumentSnapshot } from 'firebase/firestore/lite';
import type { Blok, Odam } from '@/lib/admin';
import { Belgi } from './belgi';
import { Oyna, sora, xabar, Yopish } from './oyna';
import { Seanslar } from './seanslar';
import { foizQ } from './testlar';
import { Foizlar, Tugma, tugma } from './ui';
const A = () => import('@/lib/admin');
const QUTI = 'rounded-xl border-[1.5px] border-chiz bg-karta';
const sana = (d: Date | null) => (d ? d.toLocaleDateString('ru-RU') : '');
type X = { xato: (e: unknown) => void };
export function Odamlar({ uid, men, xato }: X & { uid: string; men: string }) {
  // Ro'yxat xotirada qoladi: profildan qaytganda qidiruv va joy yo'qolmaydi, qayta so'rov ketmaydi
  return (
    <>
      <div hidden={!!uid}>
        <Royxat uid={uid} xato={xato} />
      </div>
      {uid && <Profil key={uid} uid={uid} men={men} xato={xato} />}
    </>
  );
}
const Bosh = ({ ism, katta, blok }: { ism: string; katta?: boolean; blok?: boolean }) => (
  <span
    aria-hidden
    className={`grid shrink-0 place-items-center rounded-full font-bold uppercase ${katta ? 'size-16 text-[1.6rem]' : 'size-9'} ${blok ? 'bg-xatof text-xato' : 'bg-moviy text-fon'}`}
  >
    {ism[0]}
  </span>
);
const BlokBelgi = () => (
  <span className="whitespace-nowrap rounded-full bg-xatof px-2.5 py-0.5 text-[.88rem] font-semibold text-xato">Bloklangan</span>
);
function Royxat({ uid, xato }: X & { uid: string }) {
  const [R, sR] = useState<Odam[]>([]),
    [K, sK] = useState<Blok[]>([]),
    [ox, so] = useState<QueryDocumentSnapshot | null>(null),
    [q, sq] = useState(''),
    [qq, sqq] = useState(''),
    [fb, sfb] = useState(false),
    [y, sy] = useState(true);
  const yukla = async (s: string, dav: QueryDocumentSnapshot | null, blok = false) => {
    sy(true);
    try {
      const m = await A(),
        k = dav ? K : await m.bloklar();
      sK(k);
      if (blok) {
        sR((await Promise.all(k.slice(0, 50).map((x) => m.odamBitta(x.uid)))).filter((x): x is Odam => !!x));
        so(null);
      } else {
        const r = await m.odamOl(s, dav);
        sR((a) => (dav ? [...a, ...r.list] : r.list));
        so(r.oxiri);
      }
      sqq(s);
      sfb(blok);
    } catch (e) {
      xato(e);
    }
    sy(false);
  };
  useEffect(() => {
    if (!uid) void yukla(q, null, fb);
    /* eslint-disable-next-line */
  }, [uid]);
  const csv = () => {
    const b = new Blob(
        [
          '\ufeffIsm;Gmail;Ro‘yxatdan o‘tgan;Oxirgi faollik;Testlar;O‘rtacha foiz;Holati\n' +
            R.map((o) =>
              [o.ism, o.email, sana(o.yaratilgan), sana(o.faol), o.soni, o.foiz, K.some((k) => k.uid === o.uid) ? 'Bloklangan' : 'Faol']
                .map((x) => {
                  const v = String(x);
                  return `"${(/^[=+\-@]/.test(v) ? "'" + v : v).replace(/"/g, '""')}"`;
                })
                .join(';'),
            ).join('\n'),
        ],
        { type: 'text/csv' },
      ),
      a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = 'foydalanuvchilar.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <>
      <form
        className="mb-4 flex flex-wrap gap-2.5"
        onSubmit={(e) => {
          e.preventDefault();
          void yukla(q, null);
        }}
      >
        <input
          className="maydon min-w-0 flex-[1_1_220px] sm:!max-w-[380px]"
          type="search"
          placeholder="Gmail bo‘yicha qidirish"
          aria-label="Gmail bo‘yicha qidirish"
          value={q}
          onChange={(e) => sq(e.target.value)}
        />
        <button className={tugma()}>Qidirish</button>
        <Tugma tur={fb ? 'asosiy' : 'chiziq'} aria-pressed={fb} onClick={() => void yukla('', null, !fb)}>
          Bloklanganlar{K.length ? ` (${K.length})` : ''}
        </Tugma>
        <Tugma tur="chiziq" disabled={!R.length} onClick={csv}>
          Excel uchun yuklash (CSV)
        </Tugma>
      </form>
      <ul className={QUTI + ' divide-y divide-chiz'}>
        {R.map((o) => {
          const b = K.some((k) => k.uid === o.uid);
          return (
            <li key={o.uid}>
              <a href={`#odamlar/${o.uid}`} className="flex items-center gap-3.5 px-4 py-3 hover:bg-och">
                <Bosh ism={o.ism} blok={b} />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2.5">
                    <b className="text-sar">{o.ism}</b>
                    {b && <BlokBelgi />}
                  </span>
                  <span className="block truncate text-sust">{o.email}</span>
                </span>
                <span className="hidden w-36 text-sust md:block">
                  <small className="block">Oxirgi faollik</small>
                  {sana(o.faol)}
                </span>
                <span className="w-24 text-right text-sust">
                  <small className="block">{o.soni} ta test</small>
                  <b className="text-sar">{o.soni ? o.foiz + '%' : ''}</b>
                </span>
              </a>
            </li>
          );
        })}
        {!R.length && (
          <li className="px-4 py-4 text-sust">
            {y
              ? 'Yuklanmoqda…'
              : fb
                ? 'Bloklangan foydalanuvchi yo‘q.'
                : qq
                  ? 'Bunday Gmail topilmadi.'
                  : 'Hali hech kim ro‘yxatdan o‘tmagan.'}
          </li>
        )}
      </ul>
      {ox && (
        <Tugma tur="chiziq" className="mt-4" disabled={y} onClick={() => void yukla(qq, ox)}>
          Yana 25 ta
        </Tugma>
      )}
    </>
  );
}
function Profil({ uid, men, xato }: X & { uid: string; men: string }) {
  const [o, so] = useState<Odam | null | undefined>(undefined),
    [b, sb] = useState<Blok | null>(null),
    [d, sd] = useState(false),
    [s, ss] = useState(''),
    [ish, si] = useState(false),
    [r86, sr] = useState<boolean | null>(null);
  useEffect(() => {
    void A()
      .then((m) => Promise.all([m.odamBitta(uid), m.blokBitta(uid), m.ruxsatBormi(uid)]))
      .then(([x, k, z]) => {
        sr(z);
        so(x);
        sb(k);
      })
      .catch((e) => {
        so(null);
        xato(e);
      });
    /* eslint-disable-next-line */
  }, [uid]);
  const bajar = async (f: (m: Awaited<ReturnType<typeof A>>) => Promise<unknown>, t: string, k: Blok | null) => {
    si(true);
    try {
      await f(await A());
      sb(k);
      sd(false);
      xabar(t);
    } catch (e) {
      xato(e);
    }
    si(false);
  };
  const orqa = (
    <a href="#odamlar" className={tugma('chiziq', true, 'mb-4 bg-karta')}>
      Ro‘yxatga qaytish
    </a>
  );
  if (!o)
    return (
      <>
        {orqa}
        <p className="text-sust">{o === undefined ? 'Yuklanmoqda…' : 'Bu foydalanuvchining ma’lumoti topilmadi.'}</p>
      </>
    );
  return (
    <>
      {orqa}
      <section className={QUTI + ' overflow-hidden'}>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-4 p-5">
          <Bosh ism={o.ism} katta blok={!!b} />
          <div className="min-w-0 flex-[1_1_240px]">
            <h1 className="flex flex-wrap items-center gap-x-3 gap-y-1 !text-[1.6rem]">
              {o.ism} {b && <BlokBelgi />}
            </h1>
            <p className="text-sust [overflow-wrap:anywhere]">{o.email}</p>
          </div>
          {uid === men ? (
            <p className="text-sust">Bu sizning hisobingiz</p>
          ) : b ? (
            <Tugma disabled={ish} onClick={() => void bajar((m) => m.blokdanOl(uid), 'Blokdan olindi', null)}>
              Blokdan olish
            </Tugma>
          ) : (
            <Tugma
              tur="xavf"
              onClick={() => {
                ss('');
                sd(true);
              }}
            >
              <Belgi n="qalqon" className="size-5" />
              Bloklash
            </Tugma>
          )}
        </div>
        {b && (
          <p className="bg-xatof px-5 py-3 text-xato">
            {sana(b.vaqt)} kuni bloklangan.{b.sabab && ` Sabab: ${b.sabab}`}
          </p>
        )}
        <dl className="grid grid-cols-2 border-t border-chiz sm:grid-cols-4">
          {[
            ['Yechgan testlari', o.soni],
            ['O‘rtacha natija', o.soni ? o.foiz + '%' : 'Yo‘q'],
            ['Ro‘yxatdan o‘tgan', sana(o.yaratilgan)],
            ['Oxirgi faollik', sana(o.faol)],
          ].map(([a, v]) => (
            <div key={a} className="border-chiz px-5 py-3.5 max-sm:[&:nth-child(-n+2)]:border-b sm:border-r sm:last:border-r-0">
              <dt className="text-[.94rem] text-sust">{a}</dt>
              <dd className="font-serif text-[1.25rem] font-semibold text-sar">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section>
          <h2 className="mb-3 !text-[1.3rem]">Faoliyat tarixi</h2>
          <Seanslar uid={uid} xato={xato} />
        </section>
        <aside className="grid gap-5">
          <section className={QUTI + ' p-5'}>
            <h2 className="mb-2 !text-[1.15rem]">Mavzular bo‘yicha</h2>
            {Object.keys(o.mavzu).length ? <Foizlar tor q={foizQ(o.mavzu)} /> : <p className="text-sust">Hali test yechmagan.</p>}
          </section>
          <section className={QUTI + ' p-5'}>
            <h2 className="!text-[1.15rem]">Informatika 86+ testlari</h2>
            <p className="mb-3 mt-1.5 text-[.95rem] text-sust">
              {r86 ? 'Bu foydalanuvchi uchun ochiq.' : 'Yopiq. Kodsiz ham shu yerdan ochib berasiz.'}
            </p>
            <Tugma
              kichik
              tur={r86 ? 'xavf' : 'chiziq'}
              disabled={ish}
              onClick={() =>
                sora(
                  r86 ? `${o.email} uchun 86+ testlari yopilsinmi?` : `${o.email} uchun 86+ testlari ochilsinmi?`,
                  r86 ? 'Yopish' : 'Ochish',
                  () =>
                    void A()
                      .then((m) => (r86 ? m.ruxsatOl(uid) : m.ruxsatBer(uid, o.email)))
                      .then(() => {
                        sr(!r86);
                        xabar(r86 ? 'Testlar yopildi' : 'Testlar ochildi');
                      })
                      .catch(xato),
                )
              }
            >
              {r86 ? 'Ruxsatni bekor qilish' : 'Testlarni ochish'}
            </Tugma>
          </section>
          <section className={QUTI + ' p-5'}>
            <h2 className="!text-[1.15rem]">Ma’lumotni o‘chirish</h2>
            <p className="mb-3 mt-1.5 text-[.95rem] text-sust">Natijalar va faoliyat tarixi butunlay o‘chadi. Hisobning o‘zi qoladi.</p>
            <Tugma
              kichik
              tur="xavf"
              onClick={() =>
                sora(
                  `${o.email} ning natijalari va faoliyat tarixi butunlay o‘chirilsinmi? Buni qaytarib bo‘lmaydi.`,
                  'O‘chirish',
                  () =>
                    void A()
                      .then((m) => m.odamOchir(uid))
                      .then(() => {
                        xabar('Ma’lumot o‘chirildi');
                        location.hash = 'odamlar';
                      })
                      .catch(xato),
                )
              }
            >
              Ma’lumotini o‘chirish
            </Tugma>
          </section>
        </aside>
      </div>
      <Oyna ochiq={d} yop={() => sd(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const t = s.trim();
            void bajar((m) => m.blokla(uid, t), 'Foydalanuvchi bloklandi', { uid, sabab: t, vaqt: new Date() });
          }}
        >
          <h2 className="pr-8">{o.ism} bloklansinmi?</h2>
          <p className="mt-2 text-sust">
            Hisobidan chiqariladi, qayta kira olmaydi, test yecha olmaydi. Natijalari saqlanib qoladi, blokdan istagan paytda olasiz.
          </p>
          <label className="mt-4 block font-semibold text-sar">
            Sababi (foydalanuvchiga ko‘rinadi)
            <input className="maydon mt-1.5 font-normal" maxLength={200} value={s} onChange={(e) => ss(e.target.value)} />
          </label>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button disabled={ish} className={tugma('xavf')}>
              {ish ? 'Kuting…' : 'Bloklash'}
            </button>
            <Tugma tur="chiziq" onClick={() => sd(false)}>
              Bekor qilish
            </Tugma>
          </div>
        </form>
        <Yopish yop={() => sd(false)} />
      </Oyna>
    </>
  );
}
