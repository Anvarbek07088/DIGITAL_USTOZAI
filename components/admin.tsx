'use client';
import { useEffect, useState, type ReactNode } from 'react';
import type { QueryDocumentSnapshot } from 'firebase/firestore/lite';
import type { Odam } from '@/lib/admin';
import { useHisob } from '@/lib/hisob';
import { MAVZULAR, mavzuNom } from '@/lib/mavzular';
import { ASOS, type SavolBaza } from '@/lib/sayt';
import type { Elon, Fikr, Kitob, Savol, Sayt } from '@/lib/tur';
import { havolaTozala, iso, past, som } from '@/lib/yordam';
import { Logo } from './belgi';
import { Muqova } from './muqova';
import { sora, xabar } from './oyna';
import { Seanslar } from './seanslar';
import { foizQ } from './testlar';
import { Bolim, Bosh, Foizlar, HTugma, Tugma, tugma } from './ui';
const A = () => import('@/lib/admin');
const L = 'block font-semibold text-sar',
  M = 'maydon mt-1.5 font-normal',
  QUTI = 'rounded-xl border-[1.5px] border-chiz bg-karta';
const xatoM = (e: unknown) =>
  xabar(
    (e as { code?: string })?.code === 'permission-denied'
      ? 'Ruxsat yo‘q: bu hisob admin emas'
      : 'Amal bajarilmadi. Internetni tekshirib, qayta urinib ko‘ring.',
  );
const BL = [
  ['umumiy', 'Umumiy'],
  ['odamlar', 'Foydalanuvchilar'],
  ['faoliyat', 'Faoliyat'],
  ['kitoblar', 'Kitoblar'],
  ['savollar', 'Savollar'],
  ['elonlar', 'E’lon va fikrlar'],
  ['sozlama', 'Sozlamalar'],
] as const;
type B = (typeof BL)[number][0];
export function AdminPanel() {
  const h = useHisob(),
    [b, sb] = useState<B>('umumiy');
  useEffect(() => {
    const f = () => {
      const x = location.hash.slice(1) as B;
      if (BL.some((y) => y[0] === x)) sb(x);
    };
    f();
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  if (h.holat === 'yuklanmoqda')
    return (
      <Bolim>
        <p className="min-h-[50vh] text-sust">Tekshirilmoqda…</p>
      </Bolim>
    );
  if (h.holat === 'mehmon')
    return (
      <>
        <Bosh nom="Admin panel" matn="Avval admin hisobi bilan kiring." />
        <Bolim>
          <HTugma href="/kirish">Kirish</HTugma>
        </Bolim>
      </>
    );
  if (!h.admin)
    return (
      <>
        <Bosh nom="Bu sahifa adminlar uchun" matn={`${h.email} hisobida admin huquqi yo‘q.`} />
        <Bolim>
          <p className="max-w-[62ch]">
            Agar siz sayt egasi bo‘lsangiz, Firebase konsolidagi “adminlar” to‘plamiga quyidagi ID bilan hujjat qo‘shing, keyin saytdan
            chiqib qayta kiring:
          </p>
          <p className="mt-3 select-all rounded-lg bg-och px-4 py-3 font-semibold text-sar [overflow-wrap:anywhere]">{h.uid}</p>
          <HTugma href="/kabinet" tur="chiziq" className="mt-5">
            Kabinetga qaytish
          </HTugma>
        </Bolim>
      </>
    );
  return (
    <div className="min-h-screen bg-och lg:grid lg:grid-cols-[236px_minmax(0,1fr)]">
      <aside className="bg-tun p-3 text-[#c3c8d2] lg:p-4">
        <p className="mb-4 hidden items-center gap-2.5 px-2 font-serif text-[1.1rem] font-semibold text-white lg:flex">
          <Logo className="size-7" />
          Admin panel
        </p>
        <nav aria-label="Admin bo‘limlari" className="flex gap-1 overflow-x-auto lg:sticky lg:top-20 lg:grid">
          {BL.map(([k, n]) => (
            <a
              key={k}
              href={'#' + k}
              aria-current={k === b ? 'page' : undefined}
              className="shrink-0 whitespace-nowrap rounded-lg px-3 py-2.5 font-medium hover:bg-white/10 aria-[current]:bg-white aria-[current]:text-[#191b21]"
            >
              {n}
            </a>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 p-4 pb-24 sm:p-7">
        <h1 className="mb-5 !text-[1.8rem]">{BL.find((x) => x[0] === b)![1]}</h1>
        {b === 'umumiy' ? (
          <Umumiy />
        ) : b === 'odamlar' ? (
          <Odamlar />
        ) : b === 'faoliyat' ? (
          <Seanslar xato={xatoM} />
        ) : b === 'savollar' ? (
          <Savollar />
        ) : (
          <Tahrir key={b} b={b} />
        )}
      </div>
    </div>
  );
}
function Umumiy() {
  const [s, ss] = useState<{ jami: number; yangi: number; faol: number; yechgan: number; hozir: number } | null>(null),
    [x, sx] = useState(false);
  useEffect(() => {
    void A()
      .then((m) => m.sanoq())
      .then(ss)
      .catch((e) => {
        sx(true);
        xatoM(e);
      });
  }, []);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">
        {(
          [
            ['hozir', 'Oxirgi daqiqalarda saytda'],
            ['jami', 'Ro‘yxatdan o‘tganlar'],
            ['yangi', 'Oxirgi 7 kunda qo‘shilganlar'],
            ['faol', 'Oxirgi 7 kunda faol bo‘lganlar'],
            ['yechgan', 'Kamida bitta test yechganlar'],
          ] as const
        ).map(([k, n]) => (
          <div key={k} className={QUTI + ' p-5'}>
            <b className="block font-serif text-[2.2rem] font-semibold leading-none text-sar">{s ? s[k] : x ? '?' : '…'}</b>
            <span className="mt-2 block text-sust">{n}</span>
          </div>
        ))}
      </div>
      <div className={QUTI + ' mt-4 p-5'}>
        <h2 className="!text-[1.2rem]">Tez-tez kerak bo‘ladigan ishlar</h2>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {[
            ['#elonlar', 'E’lon qo‘shish'],
            ['#savollar', 'Savol qo‘shish'],
            ['#sozlama', 'Chegirmani o‘zgartirish'],
            ['#kitoblar', 'Kitob narxini o‘zgartirish'],
          ].map(([h, n]) => (
            <a key={h} href={h} className={tugma('chiziq', true)}>
              {n}
            </a>
          ))}
        </div>
        <p className="mt-4 max-w-[68ch] text-sust">
          Saqlagan o‘zgarishlaringiz saytda 15 daqiqa ichida hammaga ko‘rinadi, savollar esa 1 soat ichida. Shu tanaffus serverga yuklamani
          kamaytiradi.
        </p>
      </div>
    </>
  );
}
const sana = (d: Date | null) => (d ? d.toLocaleDateString('ru-RU') : '');
function Odamlar() {
  const [R, sR] = useState<Odam[]>([]),
    [ox, so] = useState<QueryDocumentSnapshot | null>(null),
    [q, sq] = useState(''),
    [qq, sqq] = useState(''),
    [y, sy] = useState(true),
    [t, st] = useState('');
  const yukla = async (s: string, dav: QueryDocumentSnapshot | null) => {
    sy(true);
    try {
      const r = await (await A()).odamOl(s, dav);
      sR((a) => (dav ? [...a, ...r.list] : r.list));
      so(r.oxiri);
      sqq(s);
    } catch (e) {
      xatoM(e);
    }
    sy(false);
  };
  useEffect(() => {
    void yukla('', null);
  }, []);
  const csv = () => {
    const b = new Blob(
        [
          '\ufeffIsm;Gmail;Ro‘yxatdan o‘tgan;Oxirgi faollik;Testlar;O‘rtacha foiz\n' +
            R.map((o) =>
              [o.ism, o.email, sana(o.yaratilgan), sana(o.faol), o.soni, o.foiz]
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
        <Tugma tur="chiziq" disabled={!R.length} onClick={csv}>
          Excel uchun yuklash (CSV)
        </Tugma>
      </form>
      <div className={QUTI + ' relative overflow-x-auto px-4'}>
        <table className="jadval">
          <thead>
            <tr>
              <th>Ism</th>
              <th>Ro‘yxatdan o‘tgan</th>
              <th>Oxirgi faollik</th>
              <th>Testlar</th>
              <th>O‘rtacha</th>
              <th>
                <span className="sr-only">Amal</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {R.map((o) => [
              <tr key={o.uid}>
                <td>
                  <b className="text-sar">{o.ism}</b>
                  <br />
                  <span className="text-sust">{o.email}</span>
                </td>
                <td>{sana(o.yaratilgan)}</td>
                <td>{sana(o.faol)}</td>
                <td>{o.soni}</td>
                <td>{o.soni ? o.foiz + '%' : ''}</td>
                <td className="!text-right">
                  <Tugma kichik tur="chiziq" aria-expanded={t === o.uid} onClick={() => st(t === o.uid ? '' : o.uid)}>
                    {t === o.uid ? 'Yopish' : 'Batafsil'}
                  </Tugma>
                </td>
              </tr>,
              t === o.uid && (
                <tr key={o.uid + 'b'}>
                  <td colSpan={6}>
                    <div className="max-lg:sticky max-lg:left-0 max-lg:w-[calc(100vw-68px)] sm:max-lg:w-[calc(100vw-92px)]">
                      <div className="grid gap-4 py-2 md:grid-cols-[3fr_1fr]">
                        {Object.keys(o.mavzu).length ? <Foizlar q={foizQ(o.mavzu)} /> : <p className="text-sust">Hali test yechmagan.</p>}
                        <div className="md:text-right">
                          <Tugma
                            kichik
                            tur="xavf"
                            onClick={() =>
                              sora(
                                `${o.email} ning natijalari va faoliyat tarixi butunlay o‘chirilsinmi? Buni qaytarib bo‘lmaydi.`,
                                'O‘chirish',
                                () =>
                                  void A()
                                    .then((m) => m.odamOchir(o.uid))
                                    .then(() => {
                                      sR((a) => a.filter((x) => x.uid !== o.uid));
                                      xabar('Ma’lumot o‘chirildi');
                                    })
                                    .catch(xatoM),
                              )
                            }
                          >
                            Ma’lumotini o‘chirish
                          </Tugma>
                        </div>
                      </div>
                      <h3 className="mb-2.5 mt-3">Faoliyat tarixi</h3>
                      <Seanslar uid={o.uid} xato={xatoM} />
                    </div>
                  </td>
                </tr>
              ),
            ])}
            {!R.length && (
              <tr>
                <td colSpan={6} className="text-sust">
                  {y ? 'Yuklanmoqda…' : qq ? 'Bunday Gmail topilmadi.' : 'Hali hech kim ro‘yxatdan o‘tmagan.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {ox && (
        <Tugma tur="chiziq" className="mt-4" disabled={y} onClick={() => void yukla(qq, ox)}>
          Yana 25 ta
        </Tugma>
      )}
    </>
  );
}
function Saqlash({ ozgardi, ish, saqla }: { ozgardi: boolean; ish: boolean; saqla: () => void }) {
  useEffect(() => {
    if (!ozgardi) return;
    const f = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener('beforeunload', f);
    return () => removeEventListener('beforeunload', f);
  }, [ozgardi]);
  return ozgardi ? (
    <div className="sticky bottom-3 z-20 mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-tun px-5 py-3 text-white shadow-xl">
      <span>Saqlanmagan o‘zgarish bor</span>
      <Tugma tur="sariq" disabled={ish} onClick={saqla}>
        {ish ? 'Saqlanmoqda…' : 'Saqlash'}
      </Tugma>
    </div>
  ) : null;
}
/** Sozlama hujjatini yuklab, tahrirlab, bitta yozuv bilan saqlaydi */
function Tahrir({ b }: { b: 'kitoblar' | 'elonlar' | 'sozlama' }) {
  const [s, ss] = useState<Sayt | null>(null),
    [o, so] = useState(false),
    [i, si] = useState(false);
  useEffect(() => {
    void A()
      .then((m) => m.ochiqYukla<Partial<Sayt>>('sayt'))
      .then((x) => ss({ ...structuredClone(ASOS), ...(x ?? {}) }))
      .catch(xatoM);
  }, []);
  if (!s) return <p className="text-sust">Yuklanmoqda…</p>;
  const y = (p: Partial<Sayt>) => {
    ss({ ...s, ...p });
    so(true);
  };
  const saqla = async () => {
    if (!(s.chegirma.foiz >= 0 && s.chegirma.foiz <= 90)) return xabar('Chegirma 0 dan 90 foizgacha bo‘lsin');
    if (s.kitoblar.some((k) => !k.nom.trim() || !(k.narx >= 0))) return xabar('Har bir kitobning nomi va narxi bo‘lsin');
    if (!/^[A-Za-z0-9_]{4,32}$/.test(s.admin)) return xabar('Telegram admin nomini @ belgisisiz yozing');
    if (!s.guruh.startsWith('https://t.me/')) return xabar('Guruh havolasi https://t.me/ bilan boshlansin');
    si(true);
    const T: Sayt = {
      ...s,
      elonlar: s.elonlar
        .filter((e) => e.matn.trim())
        .map((e) => ({ ...e, havola: havolaTozala(e.havola) }))
        .sort((a, c) => c.sana.localeCompare(a.sana)),
      fikrlar: s.fikrlar.filter((f) => f.matn.trim()),
    };
    try {
      await (await A()).ochiqSaqla('sayt', T);
      ss(T);
      so(false);
      xabar('Saqlandi');
    } catch (e) {
      xatoM(e);
    }
    si(false);
  };
  return (
    <>
      {b === 'kitoblar' ? <Kitoblar s={s} y={y} /> : b === 'elonlar' ? <Elonlar s={s} y={y} /> : <Sozlama s={s} y={y} />}
      <Saqlash ozgardi={o} ish={i} saqla={() => void saqla()} />
    </>
  );
}
type Q = { s: Sayt; y: (p: Partial<Sayt>) => void };
function Kitoblar({ s, y }: Q) {
  const [t, st] = useState(''),
    oz = (id: string, p: Partial<Kitob>) => y({ kitoblar: s.kitoblar.map((k) => (k.id === id ? { ...k, ...p } : k)) });
  const yangi = () => {
    const id = 'k' + Date.now().toString(36);
    y({
      kitoblar: [
        {
          id,
          nom: 'Yangi kitob',
          tur: 'Informatika',
          tavsif: '',
          format: 'PDF',
          bet: 0,
          narx: 0,
          muqova: 'b12',
          yozuv: ['Digital Ustoz', 'Yangi', 'Kitob'],
          yashirin: true,
        },
        ...s.kitoblar,
      ],
    });
    st(id);
  };
  return (
    <>
      <Tugma onClick={yangi}>Kitob qo‘shish</Tugma>
      <div className="mt-4 grid gap-2.5">
        {s.kitoblar.map((k) => (
          <div key={k.id} className={QUTI + ' p-3.5'}>
            <div className="flex items-center gap-4">
              <div className="w-12 shrink-0">
                <Muqova b={k} />
              </div>
              <div className="min-w-0 flex-1">
                <b className="text-sar">{k.nom}</b>
                <p className="text-sust">
                  {som(k.narx)}
                  {k.yashirin ? ', saytda yashirin' : ''}
                </p>
              </div>
              <Tugma kichik tur="chiziq" aria-expanded={t === k.id} onClick={() => st(t === k.id ? '' : k.id)}>
                {t === k.id ? 'Yopish' : 'Tahrirlash'}
              </Tugma>
            </div>
            {t === k.id && (
              <div className="mt-4 grid gap-4 border-t border-chiz pt-4 sm:grid-cols-2">
                <label className={L + ' sm:col-span-2'}>
                  Nomi
                  <input className={M} value={k.nom} onChange={(e) => oz(k.id, { nom: e.target.value })} />
                </label>
                <label className={L + ' sm:col-span-2'}>
                  Tavsifi
                  <input className={M} value={k.tavsif} onChange={(e) => oz(k.id, { tavsif: e.target.value })} />
                </label>
                <label className={L}>
                  Asl narxi, so‘m
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    className={M}
                    value={k.narx}
                    onChange={(e) => oz(k.id, { narx: +e.target.value })}
                  />
                </label>
                <label className={L}>
                  Bo‘limi
                  <input className={M} list="turlar" value={k.tur} onChange={(e) => oz(k.id, { tur: e.target.value })} />
                </label>
                <label className={L}>
                  Formati
                  <input className={M} value={k.format} onChange={(e) => oz(k.id, { format: e.target.value })} />
                </label>
                <label className={L}>
                  Beti
                  <input type="number" min={0} className={M} value={k.bet} onChange={(e) => oz(k.id, { bet: +e.target.value })} />
                </label>
                <label className={L}>
                  Muqova rasmi
                  <select className={M} value={k.muqova} onChange={(e) => oz(k.id, { muqova: e.target.value })}>
                    {ASOS.kitoblar.map((a) => (
                      <option key={a.id} value={a.muqova}>
                        {a.nom}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={L}>
                  Muqova yozuvlari (vergul bilan 3 ta)
                  <input
                    className={M}
                    defaultValue={k.yozuv.join(', ')}
                    onBlur={(e) => {
                      const z = e.target.value.split(',').map((x) => x.trim());
                      oz(k.id, { yozuv: z.length > 3 ? [z.slice(0, -2).join(', '), ...z.slice(-2)] : z });
                    }}
                  />
                </label>
                <label className="flex items-center gap-2.5 font-semibold text-sar">
                  <input
                    type="checkbox"
                    className="size-5 accent-[var(--yashil)]"
                    checked={!k.yashirin}
                    onChange={(e) => oz(k.id, { yashirin: !e.target.checked })}
                  />
                  Saytda ko‘rinsin
                </label>
                {!ASOS.kitoblar.some((a) => a.id === k.id) && (
                  <Tugma
                    kichik
                    tur="xavf"
                    className="justify-self-start"
                    onClick={() =>
                      sora(`“${k.nom}” ro‘yxatdan olib tashlansinmi?`, 'Olib tashlash', () =>
                        y({ kitoblar: s.kitoblar.filter((x) => x.id !== k.id) }),
                      )
                    }
                  >
                    Olib tashlash
                  </Tugma>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      <datalist id="turlar">
        {[...new Set(s.kitoblar.map((k) => k.tur))].map((x) => (
          <option key={x} value={x} />
        ))}
      </datalist>
    </>
  );
}
function Elonlar({ s, y }: Q) {
  const e1 = (i: number, p: Partial<Elon>) => y({ elonlar: s.elonlar.map((e, j) => (j === i ? { ...e, ...p } : e)) }),
    f1 = (i: number, p: Partial<Fikr>) => y({ fikrlar: s.fikrlar.map((e, j) => (j === i ? { ...e, ...p } : e)) });
  const Ol = ({ f }: { f: () => void }) => (
    <Tugma kichik tur="xavf" className="justify-self-start" onClick={f}>
      Olib tashlash
    </Tugma>
  );
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2>E’lonlar</h2>
        <Tugma onClick={() => y({ elonlar: [{ sana: iso(new Date()), matn: '', havola: '/' }, ...s.elonlar] })}>E’lon qo‘shish</Tugma>
      </div>
      <p className="mt-1 text-sust">Bosh sahifada eng yangi 4 tasi ko‘rinadi.</p>
      <div className="mt-4 grid gap-2.5">
        {s.elonlar.map((e, i) => (
          <div key={i} className={QUTI + ' grid gap-3 p-4 sm:grid-cols-[160px_1fr]'}>
            <label className={L}>
              Sana
              <input type="date" className={M} value={e.sana} onChange={(v) => e1(i, { sana: v.target.value })} />
            </label>
            <label className={L}>
              Matn
              <input className={M} maxLength={200} value={e.matn} onChange={(v) => e1(i, { matn: v.target.value })} />
            </label>
            <label className={L + ' sm:col-span-2'}>
              Havola (masalan /kitoblar yoki https://t.me/...)
              <input className={M} value={e.havola} onChange={(v) => e1(i, { havola: v.target.value })} />
            </label>
            <Ol f={() => y({ elonlar: s.elonlar.filter((_, j) => j !== i) })} />
          </div>
        ))}
      </div>
      <div className="mt-9 flex flex-wrap items-center justify-between gap-3">
        <h2>O‘quvchilar fikri</h2>
        <Tugma onClick={() => y({ fikrlar: [{ ism: '', kim: '', matn: '' }, ...s.fikrlar] })}>Fikr qo‘shish</Tugma>
      </div>
      <p className="mt-1 text-sust">
        Faqat haqiqiy fikrni, egasining roziligi bilan qo‘shing. Ro‘yxat bo‘sh bo‘lsa, bu bo‘lim saytda ko‘rinmaydi.
      </p>
      <div className="mt-4 grid gap-2.5">
        {s.fikrlar.map((f, i) => (
          <div key={i} className={QUTI + ' grid gap-3 p-4 sm:grid-cols-2'}>
            <label className={L}>
              Ismi
              <input className={M} value={f.ism} onChange={(v) => f1(i, { ism: v.target.value })} />
            </label>
            <label className={L}>
              Kim yoki natijasi
              <input className={M} value={f.kim} onChange={(v) => f1(i, { kim: v.target.value })} />
            </label>
            <label className={L + ' sm:col-span-2'}>
              Fikri
              <textarea rows={2} className={M} value={f.matn} onChange={(v) => f1(i, { matn: v.target.value })} />
            </label>
            <Ol f={() => y({ fikrlar: s.fikrlar.filter((_, j) => j !== i) })} />
          </div>
        ))}
      </div>
    </>
  );
}
function Sozlama({ s, y }: Q) {
  const Q1 = ({ t, children }: { t: string; children: ReactNode }) => (
    <section className={QUTI + ' p-5'}>
      <h2 className="mb-4 !text-[1.2rem]">{t}</h2>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
  const N = (k: keyof Sayt['narx'], t: string) => (
    <label className={L}>
      {t}
      <input
        type="number"
        min={0}
        step={1000}
        className={M}
        value={s.narx[k]}
        onChange={(e) => y({ narx: { ...s.narx, [k]: +e.target.value } })}
      />
    </label>
  );
  return (
    <div className="grid gap-4">
      {Q1({
        t: 'Kitoblarga chegirma',
        children: (
          <>
            <label className={L}>
              Foizi (0 bo‘lsa chegirma yo‘q)
              <input
                type="number"
                min={0}
                max={90}
                className={M}
                value={s.chegirma.foiz}
                onChange={(e) => y({ chegirma: { ...s.chegirma, foiz: +e.target.value } })}
              />
            </label>
            <label className={L}>
              Tugash sanasi (bo‘sh bo‘lsa muddatsiz)
              <input
                type="date"
                className={M}
                value={s.chegirma.tugash}
                onChange={(e) => y({ chegirma: { ...s.chegirma, tugash: e.target.value } })}
              />
            </label>
          </>
        ),
      })}
      {Q1({
        t: 'Narxlar, so‘m',
        children: (
          <>
            {N('kurs', 'Attestatsiya kursi, oyiga')}
            {N('paket', 'Maxsus paket')}
            {N('olimpiada', 'Olimpiada kursi, oyiga')}
          </>
        ),
      })}
      {Q1({
        t: 'Aloqa',
        children: (
          <>
            <label className={L}>
              Buyurtma oladigan Telegram admin (@ belgisisiz)
              <input className={M} value={s.admin} onChange={(e) => y({ admin: e.target.value.trim() })} />
            </label>
            <label className={L}>
              Bepul darslar guruhi havolasi
              <input className={M} value={s.guruh} onChange={(e) => y({ guruh: e.target.value.trim() })} />
            </label>
          </>
        ),
      })}
      {Q1({
        t: 'Sayt tepasidagi xabar',
        children: (
          <label className={L + ' sm:col-span-2'}>
            Matni (bo‘sh bo‘lsa chegirma haqidagi yozuv turadi)
            <input className={M} maxLength={140} value={s.xabar} onChange={(e) => y({ xabar: e.target.value })} />
          </label>
        ),
      })}
    </div>
  );
}
const NAMUNA =
  'Kompyuterning asosiy hisoblash qurilmasi qaysi?\nProtsessor\nMonitor\nKlaviatura\nPrinter\nBarcha hisob-kitobni protsessor bajaradi.';
function Savollar() {
  const [a, sa] = useState<Savol[]>([]),
    [x, sx] = useState<SavolBaza | null>(null),
    [o, so] = useState(false),
    [i, si] = useState(false),
    [q, sq] = useState(''),
    [m, sm] = useState(0),
    [f, sf] = useState({ m: 1, d: 2, t: '' }),
    [n, sn] = useState(20);
  useEffect(() => {
    void import('@/data/savollar.json').then((r) => sa(r.default as unknown as Savol[]));
    void A()
      .then((r) => r.ochiqYukla<SavolBaza>('savollar'))
      .then((r) => sx(r ?? { qosh: [], yashir: [] }))
      .catch(xatoM);
  }, []);
  if (!x) return <p className="text-sust">Yuklanmoqda…</p>;
  const y = (v: SavolBaza) => {
    sx(v);
    so(true);
  };
  const qosh = () => {
    const bor = new Set([...a, ...x.qosh].map((r) => r[2])),
      yangi: Savol[] = [];
    for (const b of f.t
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean)) {
      const l = b
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      if (l.length < 5) return xabar(`“${l[0].slice(0, 40)}”: savol, to‘g‘ri javob va 3 ta xato javob kerak`);
      if (new Set(l.slice(1, 5)).size < 4) return xabar(`“${l[0].slice(0, 40)}”: javoblar takrorlangan`);
      if (bor.has(l[0])) return xabar(`“${l[0].slice(0, 40)}” bazada bor`);
      bor.add(l[0]);
      yangi.push([f.m, f.d, l[0], l[1], l[2], l[3], l[4], l.slice(5).join(' ') || `To‘g‘ri javob: ${l[1]}.`]);
    }
    if (!yangi.length) return xabar('Avval savolni yozing');
    y({ ...x, qosh: [...yangi, ...x.qosh] });
    sf({ ...f, t: '' });
    xabar(`${yangi.length} ta savol qo‘shildi. Endi “Saqlash”ni bosing.`);
  };
  const saqla = async () => {
    si(true);
    try {
      await (await A()).ochiqSaqla('savollar', x);
      so(false);
      xabar('Saqlandi');
    } catch (e) {
      xatoM(e);
    }
    si(false);
  };
  const R = [...x.qosh.map((r) => ({ r, oz: true })), ...a.map((r) => ({ r, oz: false }))].filter(
    ({ r }) => (!m || r[0] === m) && past(r[2] + r[3]).includes(past(q.trim())),
  );
  return (
    <>
      <section className={QUTI + ' p-5'}>
        <h2 className="!text-[1.2rem]">Yangi savol qo‘shish</h2>
        <p className="mt-1 max-w-[70ch] text-sust">
          Birinchi qator savol, ikkinchisi to‘g‘ri javob, keyingi uchtasi xato javoblar, oxirgisi izoh. Bir nechta savol qo‘shsangiz,
          orasida bo‘sh qator qoldiring. Javoblar tartibini sayt o‘zi aralashtiradi.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className={L}>
            Mavzu
            <select className={M} value={f.m} onChange={(e) => sf({ ...f, m: +e.target.value })}>
              {MAVZULAR.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.nom}
                </option>
              ))}
            </select>
          </label>
          <label className={L}>
            Daraja
            <select className={M} value={f.d} onChange={(e) => sf({ ...f, d: +e.target.value })}>
              <option value={1}>Boshlang‘ich</option>
              <option value={2}>O‘rta</option>
              <option value={3}>Yuqori</option>
            </select>
          </label>
          <label className={L + ' sm:col-span-2'}>
            Savollar
            <textarea rows={8} className={M} placeholder={NAMUNA} value={f.t} onChange={(e) => sf({ ...f, t: e.target.value })} />
          </label>
        </div>
        <Tugma className="mt-4" onClick={qosh}>
          Ro‘yxatga qo‘shish
        </Tugma>
      </section>
      <div className="mb-3 mt-7 flex flex-wrap gap-2.5">
        <input
          type="search"
          className="maydon min-w-0 flex-[1_1_220px]"
          placeholder="Savol qidirish"
          aria-label="Savol qidirish"
          value={q}
          onChange={(e) => sq(e.target.value)}
        />
        <select className="maydon flex-[0_1_250px]" aria-label="Mavzu" value={m} onChange={(e) => sm(+e.target.value)}>
          <option value={0}>Barcha mavzular</option>
          {MAVZULAR.map((k) => (
            <option key={k.id} value={k.id}>
              {k.nom}
            </option>
          ))}
        </select>
      </div>
      <p className="mb-3 text-sust">
        {R.length} ta savol, {x.qosh.length} tasini siz qo‘shgansiz, {x.yashir.length} tasi yashirilgan.
      </p>
      <ul className="grid gap-2">
        {R.slice(0, n).map(({ r, oz }) => {
          const yash = x.yashir.includes(r[2]);
          return (
            <li key={r[2]} className={QUTI + ' flex items-start justify-between gap-4 px-4 py-3 ' + (yash ? 'opacity-60' : '')}>
              <div>
                <b className="text-sar">{r[2]}</b>
                <p className="mt-0.5">
                  <span className="text-yashil">{r[3]}</span> <span className="text-sust">({mavzuNom(r[0])})</span>
                </p>
              </div>
              {oz ? (
                <Tugma
                  kichik
                  tur="xavf"
                  onClick={() =>
                    sora('Bu savol butunlay o‘chirilsinmi?', 'O‘chirish', () => y({ ...x, qosh: x.qosh.filter((z) => z[2] !== r[2]) }))
                  }
                >
                  O‘chirish
                </Tugma>
              ) : (
                <Tugma
                  kichik
                  tur="chiziq"
                  onClick={() => y({ ...x, yashir: yash ? x.yashir.filter((z) => z !== r[2]) : [...x.yashir, r[2]] })}
                >
                  {yash ? 'Qaytarish' : 'Yashirish'}
                </Tugma>
              )}
            </li>
          );
        })}
      </ul>
      {R.length > n && (
        <Tugma tur="chiziq" className="mt-4" onClick={() => sn(n + 30)}>
          Yana ko‘rsatish
        </Tugma>
      )}
      <Saqlash ozgardi={o} ish={i} saqla={() => void saqla()} />
    </>
  );
}
