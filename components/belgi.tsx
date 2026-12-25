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
export function Logo({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={`overflow-visible ${className}`}>
      <rect width="48" height="48" rx="12" fill="#16794F" />
      <path d="M14 25v6.500c0 2.600 4.500 4.600 10 4.600s10-2 10-4.600V25l-10 4.600z" fill="#fff" />
      <path d="M24 12 43 20.500 24 29 5 20.500z" fill="#fff" />
      <path d="M39.500 22v9" stroke="#FFC857" strokeWidth="2.400" strokeLinecap="round" />
      <circle cx="39.500" cy="33.500" r="2.800" fill="#FFC857" />
      <g data-qalpoq transform="translate(1 1) rotate(-14 11 4)">
        <path d="M-2 4C-1-7 8-13 18-10 23-8 26-4 26 1V4Z" fill="#D3271F" />
        <rect x="-5" y="2" width="33" height="7.500" rx="3.700" fill="#fff" stroke="#D5DAE4" />
        <circle cx="26" cy="-1" r="4.500" fill="#fff" stroke="#D5DAE4" />
      </g>
    </svg>
  );
}
