// Shared SEO / social-sharing settings, used by every page's metadata.
// Change the site address, descriptions or share image here once.
import { business } from '@/data/content';

/**
 * The live site address. Set NEXT_PUBLIC_SITE_URL (e.g. https://vinyaselegance.com)
 * in your hosting settings or a .env.local file. On Vercel it falls back to the
 * production domain automatically; locally it uses localhost.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/+$/, '');

export const SITE_NAME = 'Vinyas Elegance';
export const DEFAULT_TITLE = 'Vinyas Elegance | Bridal Makeup Artist in Bangalore';
export const DEFAULT_DESCRIPTION =
  'Beauty that feels like you, only elevated. Refined, camera-ready bridal, photoshoot and everyday makeup by Vinu Gokul in Sanjaynagar, Bangalore. Check availability on WhatsApp.';

/** Share image used on every page (1200 × 630, public/og.jpg). */
export const OG_IMAGE = {
  url: '/og.jpg',
  width: 1200,
  height: 630,
  alt: 'Vinyas Elegance: model in a royal blue and green silk saree holding lotus buds by a carved wooden doorway',
  type: 'image/jpeg',
};

export const KEYWORDS = [
  'bridal makeup artist Bangalore',
  'makeup artist Sanjaynagar',
  'bridal makeup Bangalore',
  'engagement makeup',
  'reception makeup',
  'photoshoot makeup Bangalore',
  'party makeup',
  'saree draping',
  'Vinu Gokul',
  'Vinyas Elegance',
];

/**
 * Metadata for a page. Next.js replaces (not merges) `openGraph` and `twitter`
 * per page, so every page builds them here to keep the share image everywhere.
 */
export function pageMetadata({ title = DEFAULT_TITLE, description = DEFAULT_DESCRIPTION, path = '/' } = {}) {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_IN',
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
    },
  };
}

/** Structured data (schema.org) for Google: the business and the website. */
export function structuredData() {
  const abs = (p) => `${SITE_URL}${p}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BeautySalon',
      '@id': abs('/#business'),
      name: SITE_NAME,
      description: 'Bridal, photoshoot and everyday glam makeup by Vinu Gokul.',
      url: abs('/'),
      image: abs(OG_IMAGE.url),
      logo: abs('/icon-512.png'),
      founder: { '@type': 'Person', name: business.artist, jobTitle: 'Makeup Artist' },
      telephone: business.phoneTel,
      email: business.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: business.location,
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
      areaServed: 'Bangalore',
      sameAs: [business.instagram],
      makesOffer: ['Bridal Makeup', 'Photoshoot Makeup', 'Everyday Glam'].map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': abs('/#website'),
      name: SITE_NAME,
      url: abs('/'),
      inLanguage: 'en-IN',
      publisher: { '@id': abs('/#business') },
    },
  ];
}
