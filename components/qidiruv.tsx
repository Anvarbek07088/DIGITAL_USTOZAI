'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { yoz } from '@/lib/faoliyat';
import { HAMMA } from '@/lib/menyu';
import { MASALALAR } from '@/lib/masalalar';
import { MAVZULAR } from '@/lib/mavzular';
import { useSayt } from '@/lib/sayt';
import type { Fan } from '@/lib/tur';
import { past, som } from '@/lib/yordam';
import { Belgi } from './belgi';
let O = false;
const tk = new Set<() => void>();
export const qidiruvOch = (o: boolean) => {
  O = o;
  tk.forEach((f) => f());
};
export function QidiruvMaydon() {
  return (
    <button
      type="button"
      onClick={() => qidiruvOch(true)}
      className="mt-5 flex min-h-[52px] w-full max-w-[470px] items-center gap-3 rounded-xl border-[1.5px] border-chiz bg-karta px-4 text-left font-medium text-sust shadow-[0_8px_24px_-14px_rgb(25_27_33/.35)] transition-colors hover:border-sar"
    >
      <Belgi n="qidir" className="size-[22px] text-sar" />
      Darslik, mavzu yoki kitob qidiring
    </button>
  );
}
export function Qidiruv() {
  const ochiq = useSyncExternalStore(
    (f) => {
      tk.add(f);
      return () => {
        tk.delete(f);
      };
    },
    () => O,
    () => false,
  );
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        qidiruvOch(true);
      }
      if (e.key === 'Escape') qidiruvOch(false);
    };
    addEventListener('keydown', f);
    return () => removeEventListener('keydown', f);
  }, []);
  return ochiq ? <Ichi /> : null;
}
type N = [nom: string, izoh: string, href: string];
function Ichi() {
  const r = useRouter(),
    s = useSayt(),
    [q, sq] = useState(''),
    [m, sm] = useState<{ d: Record<string, Fan[]>; l: string[][] } | null>(null),
    [t, st] = useState(0);
  useEffect(() => {
    void Promise.all([import('@/data/darsliklar.json'), import('@/data/lugat.json')]).then(([d, l]) =>
      sm({ d: d.default as unknown as Record<string, Fan[]>, l: l.default as string[][] }),
    );
  }, []);
  const R = useMemo<N[]>(() => {
    const a: N[] = HAMMA.map(([h, n]) => [n, 'bo‘lim', h]),
      w = past(q.trim()).split(/\s+/);
    if (q.trim()) {
      s.kitoblar.forEach((b) => a.push([b.nom, som(s.yangiNarx(b.narx)), '/kitoblar?q=' + encodeURIComponent(b.nom)]));
      if (m) {
        for (const g in m.d)
          m.d[g].forEach((f) => a.push([`${g}-sinf ${f[0]}`, 'darslik', `/darsliklar/${g}-sinf?fan=${encodeURIComponent(f[0])}`]));
        m.l.forEach((x) => a.push([x[0], x[2], '/ic3-gs6/lugat?atama=' + encodeURIComponent(x[0])]));
      }
      MASALALAR.forEach((x) => a.push([x.nom, 'masala yechish', '/asboblar#' + x.id]));
      MAVZULAR.forEach((x) => a.push([x.nom, 'test', '/testlar/' + x.slug]));
    }
    return a.filter((x) => w.every((y) => past(x[0] + ' ' + x[1]).includes(y))).slice(0, 30);
  }, [q, m, s]);
  const bor = (x?: N) => {
    if (!x) return;
    qidiruvOch(false);
    yoz(`Qidiruvdan ochdi: ${x[0]}`);
    r.push(x[2]);
  };
  return (
    <div
      className="fixed inset-0 z-[90] bg-[rgb(8_14_36/.62)] px-4 pt-[10vh]"
      onClick={(e) => {
        if (e.target === e.currentTarget) qidiruvOch(false);
      }}
    >
      <div role="dialog" aria-label="Qidiruv" className="mx-auto flex max-h-[76vh] max-w-[640px] flex-col rounded-2xl bg-fon p-4 shadow-2xl dark:bg-karta dark:ring-1 dark:ring-chiq">
        <input
          autoFocus
          className="maydon"
          placeholder="Masalan: 9-sinf informatika"
          aria-label="Qidiruv"
          value={q}
          onChange={(e) => {
            sq(e.target.value);
            st(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              st(Math.min(t + 1, R.length - 1));
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              st(Math.max(t - 1, 0));
            }
            if (e.key === 'Enter') bor(R[t]);
          }}
        />
        <div className="mt-2 overflow-auto">
          {R.map((x, i) => (
            <button
              key={x[0] + x[2]}
              type="button"
              onClick={() => bor(x)}
              onPointerMove={() => st(i)}
              className={`flex w-full justify-between gap-4 rounded-lg px-3 py-2.5 text-left font-medium ${i === t ? 'bg-och dark:bg-asos dark:text-white dark:[&_small]:text-white' : ''}`}
            >
              {x[0]}
              <small className="text-right font-normal text-sust">{x[1]}</small>
            </button>
          ))}
          {!R.length && <p className="p-3 text-sust">Hech narsa topilmadi.</p>}
        </div>
      </div>
    </div>
  );
}
