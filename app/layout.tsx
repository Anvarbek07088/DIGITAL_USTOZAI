import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Qobiq } from '@/components/qobiq';
import { MANZIL } from '@/lib/yordam';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(MANZIL),
  applicationName: 'Digital Ustoz',
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: '48x48' },
      { url: '/favicon-192.png?v=2', sizes: '192x192', type: 'image/png' },
      { url: '/belgi.svg?v=2', type: 'image/svg+xml' },
    ],
    apple: '/belgi-180.png?v=2',
  },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#1F3FA6' };
// Sahifa chizilishidan oldin: tungi rejim, qishki bezak va eski #havolalar
const BOSHI = `(function(){var d=document.documentElement,t;try{t=JSON.parse(localStorage.getItem('mavzu_rang'))}catch(e){}d.dataset.theme=t=='dark'?t:'light';var n=new Date(),k=(n.getMonth()+1)*100+n.getDate();if(k>=1210||k<=114)d.classList.add('fest');var E={att:'attestatsiya',courses:'ic3-gs6',darsliklar:'darsliklar',books:'kitoblar',tests:'testlar',asboblar:'asboblar',reja:'tayyorgarlik-rejasi',me:'kabinet',author:'muallif',contact:'aloqa'},h=location.hash.slice(1).split(':')[0];if(location.pathname=='/'&&Object.hasOwn(E,h))location.replace('/'+E[h])})()`;
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/shrift/literata-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/shrift/commissioner-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: BOSHI }} />
      </head>
      <body>
        <Qobiq>{children}</Qobiq>
      </body>
    </html>
  );
}
