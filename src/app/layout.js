import localFont from 'next/font/local';
import SiteShell from '@/components/SiteShell';
import { DEFAULT_TITLE, KEYWORDS, SITE_NAME, SITE_URL, pageMetadata, structuredData } from '@/lib/seo';
import './globals.css';
import { Analytics } from '@vercel/analytics/next';

// Fonts are self-hosted from src/fonts (SIL Open Font License) — no Google request at runtime.
// Cinzel: headings, titles, wordmark. Poppins: everything else.
const cinzel = localFont({
  src: [
    { path: '../fonts/cinzel-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/cinzel-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/cinzel-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-cinzel',
});

const poppins = localFont({
  src: [
    { path: '../fonts/poppins-latin-300-normal.woff2', weight: '300', style: 'normal' },
    { path: '../fonts/poppins-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/poppins-latin-400-italic.woff2', weight: '400', style: 'italic' },
    { path: '../fonts/poppins-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/poppins-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-poppins',
});

// Site-wide metadata. Shared values (site address, share image, descriptions)
// live in src/lib/seo.js; set NEXT_PUBLIC_SITE_URL once the domain is live.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ path: '/' }),
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
  applicationName: SITE_NAME,
  authors: [{ name: 'Vinu Gokul' }],
  creator: 'Vinu Gokul',
  publisher: SITE_NAME,
  keywords: KEYWORDS,
  category: 'Beauty',
  referrer: 'origin-when-cross-origin',
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  appleWebApp: { capable: true, title: SITE_NAME, statusBarStyle: 'black-translucent' },
  other: { 'msapplication-TileColor': '#500003' },
};

export const viewport = {
  themeColor: '#500003',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

// Structured data for Google (business + website), from src/lib/seo.js.
const jsonLd = structuredData();

// Runs before first paint: flags that JS is on (photo loaders), that the browser can
// refract behind the navbar glass (Chromium), and that motion is on (intro elements start hidden).
const motionFlag = `document.documentElement.classList.add('js');try{var d=navigator.userAgentData;if(d&&d.brands.some(function(b){return b.brand==='Chromium'}))document.documentElement.classList.add('glass-refract')}catch(e){}try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${cinzel.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteShell>{children}</SiteShell>
        <Analytics />
        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </body>
    </html>
  );
}
