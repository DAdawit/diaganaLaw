import { site } from '@/content/site';
import type { Metadata, Viewport } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import SiteEffects from '@/components/site-effects';
import SiteMotion from '@/components/site-motion';
import LocalePathSync from '@/components/locale-path-sync';
import SkipLink from '@/components/skip-link';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  authors: [{ name: site.name }],
  robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  icons: { icon: '/assets/logo.png', apple: '/assets/logo.png' },
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US', images: ['/assets/owner.jpg'] },
  twitter: { card: 'summary_large_image', images: ['/assets/owner.jpg'] },
  other: { 'geo.region': `${site.address.country}-${site.address.region}`, 'geo.placename': site.address.city },
};
export const viewport: Viewport = { themeColor: '#111E36' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-ink antialiased">
        <LocalePathSync />
        <SkipLink />
        <Header />
        <SiteMotion>{children}</SiteMotion>
        <Footer />
        <SiteEffects />
      </body>
    </html>
  );
}
