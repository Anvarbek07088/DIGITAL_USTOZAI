import type { MetadataRoute } from 'next';
import { SINFLAR } from '@/lib/fanlar';
import { MAVZULAR } from '@/lib/mavzular';
import { MANZIL } from '@/lib/yordam';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/attestatsiya',
    '/ic3-gs6',
    '/ic3-gs6/lugat',
    '/darsliklar',
    ...SINFLAR.map((g) => `/darsliklar/${g}-sinf`),
    '/darsliklar/informatika',
    '/kitoblar',
    '/testlar',
    '/testlar/informatika-86',
    ...MAVZULAR.map((m) => '/testlar/' + m.slug),
    '/asboblar',
    '/tayyorgarlik-rejasi',
    '/muallif',
    '/aloqa',
  ].map((u) => ({ url: MANZIL + u, lastModified: new Date() }));
}
