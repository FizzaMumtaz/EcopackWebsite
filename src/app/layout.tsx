import type { Metadata, Viewport } from 'next';
import { Noto_Nastaliq_Urdu, Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import { SITE, SITE_URL } from '@/content/site';
import { DEFAULT_OG_IMAGE } from '@/lib/metadata';
import { INTRO_BOOT_SCRIPT } from '@/components/layout/LogoIntro';
import { indexingAllowed } from '@/lib/security/headers';
import './globals.css';

// Self-hosted at build time; only the weights we use.
const outfit = Outfit({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'swap', variable: '--font-outfit' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap', variable: '--font-plus-jakarta' });
// Urdu pages (/ur). Not preloaded, so English pages never download it.
const nastaliq = Noto_Nastaliq_Urdu({ subsets: ['arabic'], weight: ['400', '700'], display: 'swap', preload: false, variable: '--font-nastaliq' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE.legalName} — PET Bottle & Preform Manufacturers in Pakistan`, template: `%s | ${SITE.legalName}` },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: '/' },
  robots: indexingAllowed()
    ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } }
    : { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: SITE.locale,
    url: '/',
    title: `${SITE.legalName} — PET Bottle & Preform Manufacturers in Pakistan`,
    description: SITE.description,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [DEFAULT_OG_IMAGE] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#00883a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the intro boot script may add data-intro to <html> before React hydrates.
    <html lang="en" className={`${outfit.variable} ${jakarta.variable} ${nastaliq.variable}`} suppressHydrationWarning>
      <body>
        {/* Must run before the first paint so the full-screen logo intro shows from the first frame. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
