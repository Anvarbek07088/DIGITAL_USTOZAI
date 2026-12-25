'use client';
import { useEffect, useState } from 'react';
import type { QueryDocumentSnapshot } from 'firebase/firestore/lite';
import type { Seans } from '@/lib/admin';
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
/** uid berilsa bitta odamniki, berilmasa hammaniki */
export function Seanslar({ uid, xato }: { uid?: string; xato: (e: unknown) => void }) {
  const [R, sR] = useState<Seans[] | null>(null),
    [ox, so] = useState<QueryDocumentSnapshot | null>(null),
    [y, sy] = useState(false),
    [t, st] = useState('');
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
      <ul className="grid gap-2">
        {R.map((s) => {
          const och = t === s.id;
          return (
            <li key={s.id} className="rounded-xl border-[1.5px] border-chiz bg-karta p-4">
              <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-2.5">
                <div className="min-w-0 flex-[1_1_260px]">
                  {!uid && (
                    <p className="[overflow-wrap:anywhere]">
                      <b className="text-sar">{s.ism}</b> <span className="text-sust">{s.email}</span>
                    </p>
                  )}
                  <p>
                    {kun(s.boshi)}, kirdi: <b className="text-sar">{soat(s.boshi)}</b>,{' '}
                    {s.hozir ? (
                      <b className="text-yashil">hozir saytda</b>
                    ) : (
                      <>
                        chiqdi:{' '}
                        <b className="text-sar">
                          {kun(s.oxiri) !== kun(s.boshi) ? kun(s.oxiri) + ' ' : ''}
                          {soat(s.oxiri)}
                        </b>
                      </>
                    )}
                  </p>
                  <p className="text-[.92rem] text-sust">
                    {davom(s.oxiri - s.boshi)}, {s.amallar.length} ta amal, {s.qurilma}
                  </p>
                </div>
                <Tugma kichik tur="chiziq" aria-expanded={och} onClick={() => st(och ? '' : s.id)}>
                  {och ? 'Yopish' : 'Nima qildi'}
                </Tugma>
              </div>
              {och && (
                <ol className="mt-3 max-h-[420px] overflow-auto border-t border-chiz pt-3">
                  {s.amallar.map(([v, m], i) => (
                    <li key={i} className="grid grid-cols-[72px_1fr] gap-3 py-1">
                      <time className="tabular-nums text-sust">{soat(v, true)}</time>
                      <span className="[overflow-wrap:anywhere]">{m}</span>
                    </li>
                  ))}
                  {s.chiqdi && (
                    <li className="grid grid-cols-[72px_1fr] gap-3 py-1">
                      <time className="tabular-nums text-sust">{soat(s.oxiri, true)}</time>
                      <span>Hisobdan chiqdi</span>
                    </li>
                  )}
                </ol>
              )}
            </li>
          );
        })}
      </ul>
      {ox && (
        <Tugma tur="chiziq" className="mt-4" disabled={y} onClick={() => void yukla(ox)}>
          Yana ko‘rsatish
        </Tugma>
      )}
    </div>
  );
}
