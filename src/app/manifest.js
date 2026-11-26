import { DEFAULT_DESCRIPTION, SITE_NAME } from '@/lib/seo';

// /manifest.webmanifest: name, colours and icons when saved to a phone's home screen.
export default function manifest() {
  return {
    name: `${SITE_NAME}, Makeup by Vinu Gokul`,
    short_name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#500003',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
