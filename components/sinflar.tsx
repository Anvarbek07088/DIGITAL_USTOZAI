import { SINFLAR } from '@/lib/fanlar';
import { Havola } from './ui';
export function Sinflar({ joriy }: { joriy?: number }) {
  return (
    <nav aria-label="Sinflar" className="mb-5 grid grid-cols-4 gap-2 sm:grid-cols-7">
      {SINFLAR.map((g) => (
        <Havola
          key={g}
          href={`/darsliklar/${g}-sinf`}
          aria-current={g === joriy ? 'page' : undefined}
          className="group rounded-xl border-[1.5px] border-chiz bg-karta py-2.5 text-center text-[.9rem] text-sust transition-colors hover:border-sar aria-[current]:border-sar aria-[current]:bg-sar aria-[current]:text-fon"
        >
          <b className="block font-serif text-[1.55rem] font-semibold leading-tight text-sar group-aria-[current]:text-fon">{g}</b>sinf
        </Havola>
      ))}
    </nav>
  );
}
export function Manba({ inf }: { inf?: boolean }) {
  return (
    <p className="mt-4 text-[.93rem] text-sust">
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
