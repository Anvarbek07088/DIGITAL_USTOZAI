import { SINFLAR } from '@/lib/fanlar';
import { Havola } from './ui';
export function Sinflar({ joriy }: { joriy?: number }) {
  return (
    <nav aria-label="Sinflar" className="mb-4 grid grid-cols-7 gap-1.5 sm:mb-5 sm:gap-2">
      {SINFLAR.map((g) => (
        <Havola
          key={g}
          href={`/darsliklar/${g}-sinf`}
          aria-current={g === joriy ? 'page' : undefined}
          className="group rounded-xl border-[1.5px] border-chiz bg-karta py-2 text-center sm:py-2.5 text-[.94rem] text-sust transition-colors hover:border-sar aria-[current]:border-asos aria-[current]:bg-asos aria-[current]:text-white"
        >
          <b className="block font-serif text-[1.3rem] font-semibold leading-tight sm:text-[1.55rem] text-sar group-aria-[current]:text-white">{g}</b>
          <span className="max-sm:sr-only">sinf</span>
        </Havola>
      ))}
    </nav>
  );
}
export function Manba({ inf }: { inf?: boolean }) {
  return (
    <p className="mt-4 text-[.95rem] text-sust">
      Manba:{' '}
      <a className="text-yashil underline" href="https://oliygoh.uz/darsliklar" target="_blank" rel="noopener">
        oliygoh.uz
      </a>{' '}
      ochiq to‘plami.{' '}
      {!inf && (
        <>
          <Havola className="text-yashil underline" href="/darsliklar/informatika">
            Barcha sinflarning informatika darsliklari
          </Havola>
          .{' '}
        </>
      )}
      Havola ishlamasa,{' '}
      <Havola className="text-yashil underline" href="/aloqa">
        bizga yozing
      </Havola>
      .
    </p>
  );
}
