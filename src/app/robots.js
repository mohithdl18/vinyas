import { SITE_URL } from '@/lib/seo';

// /robots.txt: allow everything and point to the sitemap.
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
