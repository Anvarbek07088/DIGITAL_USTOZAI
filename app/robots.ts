import type { MetadataRoute } from 'next';
import { MANZIL } from '@/lib/yordam';
export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: MANZIL + '/sitemap.xml' };
}
