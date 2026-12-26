'use client';
import { useEffect, useState } from 'react';
import type { QueryDocumentSnapshot } from 'firebase/firestore/lite';
import type { Seans } from '@/lib/admin';
import { Belgi } from './belgi';
import { sora, xabar } from './oyna';
import { Tugma } from './ui';
const A = () => import('@/lib/admin');
const ikki = (n: number) => String(n).padStart(2, '0');
const kun = (t: number) => {
  const d = new Date(t);
  return `${ikki(d.getDate())}.${ikki(d.getMonth() + 1)}.${d.getFullYear()}`;
};
const soat = (t: number, s = false) => {
  const d = new Date(t);
  return `${ikki(d.getHours())}:${ikki(d.getMinutes())}${s ? ':' + ikki(d.getSeconds()) : ''}`;
};
const davom = (ms: number) => {
  const m = Math.round(ms / 6e4);
  return m < 1 ? '1 daqiqadan kam' : m < 60 ? `${m} daqiqa` : `${Math.floor(m / 60)} soat${m % 60 ? ` ${m % 60} daqiqa` : ''}`;
};
const kunNom = (t: number) => {
  const k = kun(t);
  return k === kun(Date.now()) ? 'Bugun' : k === kun(Date.now() - 864e5) ? 'Kecha' : k;
};
/** Amal turiga qarab belgi va rang */
const turi = (m: string): [string, string] =>
  /^(Testni|Mashqni|Kun savoli|Test varaqasi)/.test(m)
    ? ['test', '#2F5FD0']
    : /^(Darslik|Saqlanganlardan)/.test(m)
      ? ['kitob', '#16794F']
      : /^(Savat|Buyurtma|Sevimli)/.test(m)
        ? ['savat', '#C8452E']
        : /^(Saytga|Hisob|Ro‘yxat)/.test(m)
          ? ['odam', '#3B4254']
          : /^Qidiruv/.test(m)
            ? ['qidir', '#7A4FB0']
            : ['uy', '#59627A'];
/** uid berilsa bitta odamniki, berilmasa hammaniki */
export function Seanslar({ uid, xato }: { uid?: string; xato: (e: unknown) => void }) {
  const [R, sR] = useState<Seans[] | null>(null),
    [ox, so] = useState<QueryDocumentSnapshot | null>(null),
    [y, sy] = useState(false),
    [t, st] = useState<string | null>(null);
  const yukla = async (dav: QueryDocumentSnapshot | null) => {
    sy(true);
    try {
      const r = await (await A()).seansOl(uid, dav);
      sR((a) => (dav && a ? [...a, ...r.list] : r.list));
      so(r.oxiri);
    } catch (e) {
      sR((a) => a ?? []);
      xato(e);
    }
    sy(false);
  };
  useEffect(() => {
    void yukla(null);
    /* eslint-disable-next-line */
  }, [uid]);
  if (!R) return <p className="text-sust">Yuklanmoqda…</p>;
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2.5">
        <Tugma kichik tur="chiziq" disabled={y} onClick={() => void yukla(null)}>
          Yangilash
        </Tugma>
        {!uid && (
          <Tugma
            kichik
            tur="chiziq"
            disabled={y}
            onClick={() =>
              sora(
                '90 kundan eski faoliyat yozuvlari butunlay o‘chirilsinmi? Buni qaytarib bo‘lmaydi.',
                'O‘chirish',
                () =>
                  void A()
                    .then((m) => m.eskiSeansOchir())
                    .then((n) => {
                      xabar(n ? `${n} ta eski yozuv o‘chirildi` : 'Eski yozuv yo‘q');
                      void yukla(null);
                    })
                    .catch(xato),
              )
            }
          >
            90 kundan eskilarini o‘chirish
          </Tugma>
        )}
      </div>
      {!R.length && <p className="text-sust">Hali faoliyat yozilmagan. Yozuvlar foydalanuvchi keyingi safar kirganida paydo bo‘ladi.</p>}
      <ol className="grid gap-2.5">
        {R.map((s, i) => {
          const och = t === null ? !!uid && !i : t === s.id,
            k = kunNom(s.boshi);
          return (
            <li key={s.id}>
              {(!i || kunNom(R[i - 1].boshi) !== k) && <h3 className={`mb-2 text-sust ${i ? 'mt-3' : ''}`}>{k}</h3>}
              <article className="overflow-hidden rounded-xl border-[1.5px] border-chiz bg-karta">
                {!uid && (
                  <a href={`#odamlar/${s.uid}`} className="block px-4 pt-3 [overflow-wrap:anywhere] hover:underline">
                    <b className="text-sar">{s.ism}</b> <span className="text-sust">{s.email}</span>
                  </a>
                )}
                <button
                  type="button"
                  aria-expanded={och}
                  onClick={() => st(och ? '' : s.id)}
                  className="flex w-full flex-wrap items-center gap-x-5 gap-y-1 px-4 py-3 text-left hover:bg-och"
                >
                  <span className="flex items-center gap-2 font-serif text-[1.15rem] font-semibold tabular-nums text-sar">
                    {soat(s.boshi)}
                    <span className="font-sans text-[.94rem] font-normal text-sust">dan</span>
                    {s.hozir ? (
                      <span className="flex items-center gap-1.5 font-sans text-[.95rem] text-yashil">
                        <i aria-hidden className="size-2 rounded-full bg-yashil" />
                        hozir saytda
                      </span>
                    ) : (
                      <>
                        {kunNom(s.oxiri) !== k && kun(s.oxiri)} {soat(s.oxiri)}
                        <span className="font-sans text-[.94rem] font-normal text-sust">gacha</span>
                      </>
                    )}
                  </span>
                  <span className="flex-1 text-[.95rem] text-sust max-sm:order-3 max-sm:basis-full">
                    {davom(s.oxiri - s.boshi)}, {s.amallar.length} ta amal, {s.qurilma}
                  </span>
                  <span className="font-semibold text-yashil underline underline-offset-4">{och ? 'Yopish' : 'Nima qildi'}</span>
                </button>
                {och && (
                  <ol className="max-h-[460px] overflow-auto border-t border-chiz px-4 py-4">
                    {[...s.amallar, ...(s.chiqdi ? [[s.oxiri, 'Hisobdan chiqdi'] as [number, string]] : [])].map(([v, m], j, a) => {
                      const [n, r] = turi(m);
                      return (
                        <li key={j} className="relative flex items-start gap-3.5 pb-4 last:pb-0">
                          {j < a.length - 1 && <i aria-hidden className="absolute bottom-0 left-[15px] top-8 w-px bg-chiz" />}
                          <span className="grid size-[31px] shrink-0 place-items-center rounded-full text-white" style={{ background: r }}>
                            <Belgi n={n} className="size-[17px]" />
                          </span>
                          <span className="min-w-0 flex-1 pt-1 [overflow-wrap:anywhere]">{m}</span>
                          <time className="pt-1 text-[.94rem] tabular-nums text-sust">{soat(v, true)}</time>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </article>
            </li>
          );
        })}
      </ol>
      {ox && (
        <Tugma tur="chiziq" className="mt-4" disabled={y} onClick={() => void yukla(ox)}>
          Yana ko‘rsatish
        </Tugma>
      )}
    </div>
  );
}
