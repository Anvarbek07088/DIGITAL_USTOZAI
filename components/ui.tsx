'use client';
import Link from 'next/link';
import { useState, type ButtonHTMLAttributes, type ComponentProps, type ReactNode } from 'react';
import { tugma, type Tur } from '@/lib/tugma';
export { tugma };
type Q = { tur?: Tur; kichik?: boolean };
export function Tugma({ tur, kichik, className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & Q) {
  return <button type="button" {...p} className={tugma(tur, kichik, className)} />;
}
/** Ichki havola: sahifa faqat sichqoncha yoki barmoq yaqinlashganda oldindan yuklanadi, ortiqcha so'rov ketmaydi */
export function Havola({ href, ...p }: ComponentProps<typeof Link>) {
  const [y, sy] = useState(false);
  return <Link href={href} prefetch={y ? null : false} onPointerEnter={() => sy(true)} onFocus={() => sy(true)} {...p} />;
}
export function HTugma({ tur, kichik, className, ...p }: ComponentProps<typeof Link> & Q) {
  return <Havola {...p} className={tugma(tur, kichik, className)} />;
}
/** amal: faoliyat tarixiga yoziladigan matn */
export function Tashqi({ href, className, children, amal }: { href: string; className?: string; children: ReactNode; amal?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" data-amal={amal} className={className ?? 'text-yashil underline underline-offset-[.2em]'}>
      {children}
    </a>
  );
}
export function Bosh({ nom, matn }: { nom: ReactNode; matn?: ReactNode }) {
  return (
    <div className="bg-och py-6 sm:py-11">
      <div className="ich">
        <h1>{nom}</h1>
        {matn && <p className="mt-2.5 max-w-[62ch] text-[1.06rem] text-sust">{matn}</p>}
      </div>
    </div>
  );
}
export function Bolim({ children, och, className = '', id }: { children: ReactNode; och?: boolean; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-7 sm:py-12 ${och ? 'bg-och' : ''} ${className}`}>
      <div className="ich">{children}</div>
    </section>
  );
}
export function Sarlavha({ children, href, h }: { children: ReactNode; href?: string; h?: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h2>{children}</h2>
      {href && (
        <Havola href={href} className="py-1 font-semibold text-yashil underline underline-offset-[.2em]">
          {h}
        </Havola>
      )}
    </div>
  );
}
export function Savollar({ q }: { q: [string, ReactNode][] }) {
  return (
    <div>
      {q.map(([a, b]) => (
        <details key={a} className="group border-b border-chiz">
          <summary className="relative py-3 pr-9 font-semibold text-sar">
            {a}
            <span
              aria-hidden
              className="absolute right-2.5 top-4 size-2.5 rotate-45 border-b-2 border-r-2 border-sar transition-transform group-open:translate-y-1 group-open:rotate-[225deg]"
            />
          </summary>
          <div className="mb-3.5 max-w-[65ch] text-sust">{b}</div>
        </details>
      ))}
    </div>
  );
}
export function Foizlar({ q, tor }: { q: { nom: string; pc: number; rang: string }[]; tor?: boolean }) {
  return (
    <div>
      {q.map((x) => (
        <div
          key={x.nom}
          className={`grid grid-cols-[1fr_48px] items-center gap-x-4 gap-y-1.5 py-2 ${tor ? '' : 'sm:grid-cols-[minmax(110px,220px)_1fr_48px]'}`}
        >
          <span className={`col-span-2 ${tor ? '' : 'sm:col-span-1'}`}>{x.nom}</span>
          <div className="h-2.5 overflow-hidden rounded-full bg-och">
            <i className="block h-full rounded-full" style={{ width: `${x.pc}%`, background: x.rang }} />
          </div>
          <b className="text-right text-sar">{x.pc}%</b>
        </div>
      ))}
    </div>
  );
}
