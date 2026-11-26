import { serviceSlugs } from '@/data/content';
import { OG_IMAGE, SITE_URL } from '@/lib/seo';

// /sitemap.xml, so search engines find every page.
export default function sitemap() {
  const now = new Date();
  const page = (path, priority) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority,
    images: [`${SITE_URL}${OG_IMAGE.url}`],
  });
  return [
    page('/', 1),
    page('/portfolio', 0.9),
    ...serviceSlugs.map((slug) => page(`/${slug}`, 0.8)),
  ];
}
