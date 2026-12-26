'use client';
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import { qoy, useOmbor } from '@/lib/ombor';
import { Belgi } from './belgi';
import { Tugma } from './ui';
type S = { t: string; ha: string; fn: () => void } | null;
let X = '',
  Q: S = null,
  v: ReturnType<typeof setTimeout>;
const tk = new Set<() => void>(),
  ob = (f: () => void) => {
    tk.add(f);
    return () => {
      tk.delete(f);
    };
  },
  yur = () => tk.forEach((f) => f());
/** Pastda qisqa xabar */
export function xabar(t: string) {
  X = t;
  yur();
  clearTimeout(v);
  v = setTimeout(() => {
    X = '';
    yur();
  }, 3200);
}
/** Tasdiq so'rash */
export function sora(t: string, ha: string, fn: () => void) {
  Q = { t, ha, fn };
  yur();
}
export function Oyna({
  ochiq,
  yop,
  children,
  className = 'w-[min(440px,calc(100%-32px))]',
}: {
  ochiq: boolean;
  yop: () => void;
  children: ReactNode;
  className?: string;
}) {
  const r = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = r.current;
    if (!d) return;
    if (ochiq && !d.open) d.showModal();
    if (!ochiq && d.open) d.close();
  }, [ochiq]);
  return (
    <dialog
      ref={r}
      onClose={yop}
      onClick={(e) => {
        if (e.target === r.current) yop();
      }}
      className={`max-h-[92vh] overflow-auto rounded-2xl bg-fon p-0 shadow-2xl dark:bg-karta dark:ring-1 dark:ring-chiq ${className}`}
    >
      {ochiq && <div className="relative p-6 sm:p-7">{children}</div>}
    </dialog>
  );
}
export function Yopish({ yop }: { yop: () => void }) {
  return (
    <button
      type="button"
      aria-label="Yopish"
      onClick={yop}
      className="absolute right-2 top-2 grid size-11 place-items-center rounded-lg text-sar hover:bg-och"
    >
      <Belgi n="yop" />
    </button>
  );
}
/** Hisob bloklanganda chiqadigan oyna, foydalanuvchi yopguncha turadi */
function BlokOyna() {
  const m = useOmbor<string>('blok', ''),
    yop = () => qoy('blok', null);
  return (
    <Oyna ochiq={!!m} yop={yop}>
      <h2 className="pr-8">Hisob bloklangan</h2>
      <p className="mt-2.5">{m}</p>
      <Tugma className="mt-5" onClick={yop}>
        Tushunarli
      </Tugma>
    </Oyna>
  );
}
export function Xabarlar() {
  const x = useSyncExternalStore(
      ob,
      () => X,
      () => '',
    ),
    q = useSyncExternalStore(
      ob,
      () => Q,
      () => null,
    ),
    yop = () => {
      Q = null;
      yur();
    };
  return (
    <>
      <BlokOyna />
      <div
        role="status"
        className={`pointer-events-none fixed left-1/2 top-[84px] z-[99] w-max max-w-[90vw] -translate-x-1/2 rounded-lg bg-sar px-5 py-3 font-semibold text-fon transition-all shadow-lg sm:bottom-7 sm:top-auto ${x ? 'opacity-100' : '-translate-y-4 opacity-0 sm:translate-y-4'}`}
      >
        {x}
      </div>
      <Oyna ochiq={!!q} yop={yop}>
        <p className="text-[1.1rem] text-sar">{q?.t}</p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Tugma
            onClick={() => {
              const f = q?.fn;
              yop();
              f?.();
            }}
          >
            {q?.ha}
          </Tugma>
          <Tugma tur="chiziq" onClick={yop}>
            Bekor qilish
          </Tugma>
        </div>
      </Oyna>
    </>
  );
}
