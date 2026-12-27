const Y: Record<string, string> = {
  qidir: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.500 6.500 0 0 0 0-13ZM15.500 15.500l5 5',
  oy: 'M20 14.500A8.500 8.500 0 1 1 9.500 4 7 7 0 0 0 20 14.500Z',
  savat: 'M5 8h14l-1 12H6zM8.500 8V6.500a3.500 3.500 0 0 1 7 0V8',
  odam: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21c0-5 3.500-7.500 8-7.500s8 2.500 8 7.500',
  menu: 'M3 7h18M3 12h18M3 17h18',
  yop: 'm6 6 12 12M18 6 6 18',
  uy: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z',
  test: 'M5 4h14v16H5zM9 9l1.500 1.500L13 8M9 15h6',
  kitob: 'M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',
  yukla: 'M12 4v11M7 11l5 5 5-5M5 20h14',
  xat: 'M6 4h12v16l-6-4.500L6 20z',
  yurak: 'M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500c0 3-2 6.500-9 11.500Z',
  koz: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  qalqon: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',
  qalpoq: 'M12 5 2 10l10 5 10-5zM6 12v5c3 3 9 3 12 0v-5M22 10v6',
  nishon: 'M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM8.500 14 7 21l5-3 5 3-1.500-7',
  javon: 'M4 4h4.500v16H4zM8.500 4H13v16H8.500zM14.500 5l3.800-1 3.200 15-3.800 1z',
  m1: 'M4 5h16v11H4zM9 20h6M12 16v4',
  m2: 'M7 5v14M4 7l3-2M13 7.500a3 3 0 0 1 6 0v9a3 3 0 0 1-6 0z',
  m3: 'M4 4h16v16H4zM4 10h16M10 4v16',
  m4: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',
  m5: 'm8 7-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14',
  m6: 'M4 6c0-4 16-4 16 0v12c0 4-16 4-16 0zM4 6c0 4 16 4 16 0M4 12c0 4 16 4 16 0',
};
export function Belgi({ n, className = 'size-[22px]', tola }: { n: string; className?: string; tola?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`shrink-0 ${className}`}
      fill={tola ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={Y[n]} />
    </svg>
  );
}
/** Belgi: "U" (Ustoz) bitiruvchi qalpog'ida, popugi piksel (Digital). Rangli yoki to'q fon ustida ishlatiladi */
export function Logo({ className = 'size-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 46 45" aria-hidden className={`shrink-0 overflow-visible ${className}`}>
      <path d="M9.500 21.200l7 3.100V30a6.500 6.500 0 0 0 13 0v-5.700l7-3.100V30a13.500 13.500 0 0 1-27 0z" fill="#fff" />
      <path d="M23 5.200 44.500 14.500 23 23.800 1.500 14.500z" fill="#ff6b55" stroke="#ff6b55" strokeWidth="1.600" strokeLinejoin="round" />
      <path d="M41.500 16v11" stroke="#ff6b55" strokeWidth="2.200" />
      <rect x="38.300" y="26.500" width="6.400" height="6.400" rx="1.300" fill="#ff6b55" />
      <path
        data-qalpoq
        d="M23 3.600 6.500 10.800c-1.800.9-1.300 3.300.8 3 1.500-.2 2.100-1.400 3.600-1.300 1.900.1 2 2.500 4.200 2.500 1.900 0 2.300-1.900 4.200-1.800 1.900.1 2 3.100 4.200 3.100 2.100 0 2.300-2.700 4.300-2.900 1.800-.1 2.400 1.600 4.200 1.500 2-.1 2.100-2.300 4-2.300 1.500 0 2.200 1.100 3.500 1.100 2 0 2.300-2.200.5-3z"
        fill="#fff"
      />
    </svg>
  );
}
