import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { meta, personSchema, site } from '@/lib/content';

const m = meta.fa;

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: m.title,
  description: m.description,
  alternates: {
    canonical: '/',
    languages: { 'fa-IR': '/', 'en': '/en/' },
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Zahra Goudarzi Rad',
    title: m.title,
    description: m.description,
    locale: m.ogLocale,
    alternateLocale: [m.altLocale],
    images: [{ url: '/images/og-cover.jpg', width: 1200, height: 630, alt: m.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: m.title,
    description: m.description,
    images: ['/images/og-cover.jpg'],
  },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }], shortcut: '/icon.svg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF4F0' },
    { media: '(prefers-color-scheme: dark)', color: '#14150F' },
  ],
};

const boot = `(function(){try{var d=document.documentElement;var q=new URLSearchParams(location.search).get('lang');if(q==='en'){location.replace('/en/'+location.search+location.hash);return;}if(localStorage.getItem('zg-language')==='en'&&q!=='fa'){location.replace('/en/'+location.search+location.hash);return;}var t=localStorage.getItem('zg-theme');d.dataset.theme=(t==='dark'||t==='light')?t:'light';d.classList.add('js');}catch(e){document.documentElement.dataset.theme='light';document.documentElement.classList.add('js');}})();`;

export default function FaLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/general-sans-700.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/general-sans-600.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/general-sans-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/sahel-vf.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/images/models/hero-zahra.webp" as="image" type="image/webp" fetchPriority="high" />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
