import type { Metadata } from 'next';
import { MANZIL } from './yordam';
export const DU = ' | Digital Ustoz';
export function meta(yol: string, title: string, description: string, yopiq = false): Metadata {
  const url = MANZIL + yol;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: yopiq ? { index: false } : { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: {
      type: 'website',
      siteName: 'Digital Ustoz',
      locale: 'uz_UZ',
      title,
      description,
      url,
      images: [{ url: MANZIL + '/og.png', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [MANZIL + '/og.png'] },
  };
}
export const ORG = {
  '@type': 'EducationalOrganization',
  '@id': MANZIL + '/#org',
  name: 'Digital Ustoz',
  alternateName: 'Digital Ustoz Informatika',
  url: MANZIL + '/',
  logo: MANZIL + '/belgi-512.png',
  sameAs: ['https://t.me/Informatika_ic3_ser', 'https://t.me/Digital_Ustoz_AT', 'https://www.youtube.com/@Digital_Ustoz'],
  founder: { '@type': 'Person', name: 'Anvarbek Toshmamatov', url: MANZIL + '/muallif' },
};
export function LD({ q }: { q: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': q }).replace(/</g, '\\u003c') }}
    />
  );
}
export function Yol({ y, qosh = [] }: { y: [string, string][]; qosh?: object[] }) {
  return (
    <LD
      q={[
        {
          '@type': 'BreadcrumbList',
          itemListElement: [['Bosh sahifa', '/'], ...y].map(([name, u], i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name,
            item: MANZIL + u,
          })),
        },
        ...qosh,
      ]}
    />
  );
}
