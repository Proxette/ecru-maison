import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/lib/cart-context';

const serif = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Jost({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
});

const SITE = 'https://ecru-maison.example';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'ÉCRU — Тихая роскошь в одежде',
    template: '%s · ÉCRU',
  },
  description:
    'ÉCRU — дом сдержанной роскоши. Пальто, кашемир и костюмы из благородных тканей. Меньше, но лучше.',
  keywords: ['тихая роскошь', 'quiet luxury', 'кашемир', 'пальто', 'минимализм', 'одежда'],
  authors: [{ name: 'ÉCRU Maison' }],
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: 'ÉCRU',
    title: 'ÉCRU — Тихая роскошь в одежде',
    description: 'Дом сдержанной роскоши. Благородные ткани, чистые линии, вечный гардероб.',
    images: [{ url: '/images/og.svg', width: 1200, height: 630, alt: 'ÉCRU' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ÉCRU — Тихая роскошь в одежде',
    description: 'Дом сдержанной роскоши. Меньше, но лучше.',
    images: ['/images/og.svg'],
  },
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#FAF8F5',
  width: 'device-width',
  initialScale: 1,
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  name: 'ÉCRU',
  description: 'Дом тихой роскоши: пальто, кашемир, костюмы из благородных тканей.',
  url: SITE,
  currenciesAccepted: 'RUB',
  paymentAccepted: 'Credit Card',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
        >
          К основному содержимому
        </a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
