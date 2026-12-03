import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Caveat, Bricolage_Grotesque, Manrope, Instrument_Serif } from 'next/font/google';
import { clashDisplay, satoshi, bespokeSerif } from '@/lib/fonts';
import QueryProvider from '@/components/providers/QueryProvider';
import LenisProvider from '@/components/shared/LenisProvider';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'SUMOSTA — Buy Raw & Organic Honey Online in India',
    template: '%s | SUMOSTA',
  },
  description:
    "SUMOSTA is India's single-origin honey brand. Buy 100% raw, NPOP-APEDA certified, NABL lab-tested honey from Saranda, Abujhmarh, Kandhamal and Himalayan forests. Free shipping across India.",
  keywords: [
    'sumosta',
    'sumosta honey',
    'buy sumosta honey',
    'sumosta honey online',
    'raw honey India',
    'organic honey India',
    'single origin honey',
    'wild forest honey',
    'NPOP APEDA honey',
    'unprocessed honey',
    'Saranda honey',
    'Abujhmarh honey',
    'Kandhamal honey',
    'Himalayan honey',
  ],
  applicationName: 'SUMOSTA',
  authors: [{ name: 'SUMOSTA' }],
  creator: 'SUMOSTA',
  publisher: 'SUMOSTA',
  metadataBase: new URL('https://sumosta.com'),
  alternates: { canonical: '/' },
  openGraph: {
    type:        'website',
    siteName:    'SUMOSTA',
    url:         'https://sumosta.com',
    title:       'SUMOSTA — Buy Raw & Organic Honey Online in India',
    description: "India's single-origin honey brand — raw, NPOP-APEDA certified, NABL lab-tested. Free shipping across India.",
    images:      [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'SUMOSTA Honey' }],
    locale:      'en_IN',
  },
  twitter: {
    card:        'summary_large_image',
    title:       'SUMOSTA — Buy Raw & Organic Honey Online in India',
    description: "India's single-origin honey brand — raw, NPOP-APEDA certified, NABL lab-tested.",
    images:      ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '300x300' },
    ],
    shortcut: [{ url: '/favicon.png', type: 'image/png' }],
    apple: [{ url: '/favicon.png', sizes: '180x180', type: 'image/png' }],
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://sumosta.com/#organization',
  name: 'SUMOSTA',
  alternateName: ['Sumosta', 'Sumosta Honey'],
  url: 'https://sumosta.com',
  logo: 'https://sumosta.com/favicon.png',
  description:
    "SUMOSTA is India's single-origin honey brand — raw, unprocessed, NPOP-APEDA certified and NABL lab-tested honey from wild forest apiaries.",
  sameAs: [
    'https://www.instagram.com/sumosta',
  ],
  contactPoint: [{
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: 'hello@sumosta.com',
    areaServed: 'IN',
    availableLanguage: ['en', 'hi'],
  }],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://sumosta.com/#website',
  url: 'https://sumosta.com',
  name: 'SUMOSTA',
  publisher: { '@id': 'https://sumosta.com/#organization' },
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://sumosta.com/search?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${caveat.variable} ${clashDisplay.variable} ${satoshi.variable} ${bespokeSerif.variable} ${bricolage.variable} ${manrope.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-[#FAF7F2] text-[#1A1A1A] font-jakarta antialiased">
        <script
          id="ld-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          id="ld-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <QueryProvider>
          <LenisProvider>
            {children}
          </LenisProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
