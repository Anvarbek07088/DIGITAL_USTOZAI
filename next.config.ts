import type { NextConfig } from 'next';
// Sayt to'liq statik yig'iladi: tashrif buyurgan odam uchun serverda hech narsa hisoblanmaydi.
const sozlama: NextConfig = { output: 'export', images: { unoptimized: true }, reactStrictMode: true, poweredByHeader: false };
export default sozlama;
