import localFont from 'next/font/local';
import SiteShell from '@/components/SiteShell';
import { business } from '@/data/content';
import './globals.css';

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

const HOME_TITLE = 'Vinyas Elegance | Bridal Makeup Artist in Bangalore';

// Once the site is live, set SITE_URL (e.g. https://vinyaselegance.com) so
// social previews and structured data get absolute URLs.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: HOME_TITLE,
  description:
    'Timeless, camera-ready bridal makeup by Vinu Gokul in Sanjaynagar, Bangalore. Bridal, photoshoot and everyday glam makeup. Check availability on WhatsApp.',
  openGraph: {
    type: 'website',
    siteName: 'Vinyas Elegance',
    title: HOME_TITLE,
    description: 'Bridal makeup that feels like you. Timeless, camera-ready makeup by Vinu Gokul in Sanjaynagar, Bangalore.',
    locale: 'en_IN',
    ...(SITE_URL ? { url: SITE_URL, images: ['/photos/hero-bride-green-silk.jpg'] } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: 'Timeless, camera-ready bridal makeup by Vinu Gokul in Sanjaynagar, Bangalore.',
    ...(SITE_URL ? { images: ['/photos/hero-bride-green-silk.jpg'] } : {}),
  },
};

export const viewport = {
  themeColor: '#500003',
  width: 'device-width',
  initialScale: 1,
};

// Structured data: only details verified in the brief.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: business.name,
  description: 'Bridal, photoshoot and everyday glam makeup by Vinu Gokul.',
  founder: { '@type': 'Person', name: business.artist, jobTitle: 'Makeup Artist' },
  telephone: '+91-8792360309',
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: business.location,
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  areaServed: 'Bangalore',
  sameAs: [business.instagram],
  ...(SITE_URL ? { url: SITE_URL, image: `${SITE_URL}/photos/hero-bride-green-silk.jpg` } : {}),
  makesOffer: ['Bridal Makeup', 'Photoshoot Makeup', 'Everyday Glam'].map((name) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name },
  })),
};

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
        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </body>
    </html>
  );
}
