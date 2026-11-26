# Vinyas Elegance — website (Next.js + Tailwind)

Next.js 16 (App Router) + Tailwind CSS v4. GSAP + ScrollTrigger run the scroll animation, and Lenis handles smooth scrolling.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # local preview at http://localhost:3000
```

For production:

```bash
npm run build
npm start        # serves the production build on http://localhost:3000
```

Deploys as-is to Vercel (import the folder or repo, no settings needed) or any Node host.

## Pages

| URL | Page |
|---|---|
| `/` | Home: hero, About, Services, Portfolio, Reviews, Booking |
| `/bridal-makeup` | Bridal Makeup |
| `/photoshoot-makeup` | Photoshoot Makeup |
| `/everyday-glam` | Everyday Glam |
| `/portfolio` | Full portfolio: every photo, filterable (list in `fullGallery`, `src/data/images.js`) |

Home sections can be linked from anywhere: `/#about`, `/#services`, `/#portfolio`, `/#reviews`, `/#book`.
All pages are pre-rendered as static HTML, each with its own title and description.

## Where to edit things

| What | File |
|---|---|
| Home page copy, testimonials, booking terms | `src/data/content.js` |
| **Service page content** (title, tagline, intro, sections, which photos to use) | `src/data/content.js` → `servicePages` |
| **WhatsApp messages** and the phone number | `src/data/content.js` (top) |
| **Photos**: files, focal points, alt text, captions; hero choice; home gallery (`gallery`) and full portfolio page (`fullGallery`) order and categories | `src/data/images.js` + `public/photos/` |
| Colours, fonts, spacing, layouts | `src/app/globals.css` (brand tokens in `@theme` and `:root` at the top) |
| Animation timing and strength | `src/lib/motion.js`, plus the `parallax={…}` / `reveal` props on each `<Photo>` |
| Page-change curtain and link handling | `src/components/SiteShell.jsx` |
| Page titles, search description, social tags, structured data | `src/app/layout.js` (home) and `src/app/[slug]/page.js` (service pages) |

## Tailwind

Tailwind v4 is configured in `src/app/globals.css` (no `tailwind.config.js` needed in v4).

- The brand tokens are available as utilities: `bg-primary`, `text-primary`, `bg-primary-deep`, `text-ink`, `text-ink-soft`, `font-serif`, `font-sans`, `ease-luxe`, and so on.
- The site's component styles (`.hero`, `.service`, `.gallery`, …) sit in `@layer components`, so any utility you add to a JSX element overrides them cleanly, e.g. `<p className="lede mt-10 text-primary">`.
- `container` is redefined as the site container (max 1320px with the fluid gutter), replacing Tailwind's stepped container.

## Photos

1. Put a web-sized JPEG (about 1000–1400px on the long side) into `public/photos/`.
2. Add an entry to `photos` in `src/data/images.js`: file name, width, height, a `focal` point (`'50% 25%'` keeps the face in frame when cropped), alt text and a caption.
3. Use the photo's id in `slots` (home hero), a service in `services`, a `servicePages` section, or `gallery`.
4. Gallery `category` is `'bridal'`, `'photoshoot'`, `'everyday'` or `null` (null = shown under All only). A filter only appears if a photo uses it.
5. `slots.artist`: set this only to a photo confirmed to be Vinu. Until then, About uses the typographic "200+ brides" layout.

Images are served through `next/image`, which resizes them and converts them to AVIF/WebP automatically.

## Fonts

Headings, titles and the wordmark use **Cinzel**; everything else uses **Poppins**. Both are self-hosted from `src/fonts/` (SIL Open Font License, licence files included), so no request goes to Google. They're loaded in `src/app/layout.js`.

Cinzel has no italic, so the italic accents in titles (e.g. "like you.") show upright and keep their maroon colour.

## Motion & accessibility

- Parallax photos, word-by-word headline reveals, curtain-style image reveals, a scroll-reactive marquee, a 200+ counter and page-transition curtains.
- Intro elements start hidden before the page paints (no flash of the finished layout), and are revealed by GSAP.
- Everything switches off when the visitor has **reduce motion** turned on. Content is then shown immediately and scrolling is native.
- Keyboard: Services dropdown, mobile menu, lightbox (←/→/Esc, focus returns to the image that opened it) and booking accordion.

## Search & social sharing (metadata)

Everything lives in `src/lib/seo.js`: site name, address, default title and description, keywords, the share image, and the structured data Google reads.

- **Share image (all pages):** `public/og.jpg`, 1200 × 630. It's used for WhatsApp, Instagram, Facebook, LinkedIn, X and Google previews on every page. To change it, replace the file and keep the size.
- **Each page** has its own title, description and canonical link (`pageMetadata()` in `seo.js`). The service pages read theirs from `pageTitle` / `intro` in `src/data/content.js`.
- **Generated automatically:** `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, the favicon (`src/app/icon.svg`), the Apple home-screen icon (`src/app/apple-icon.png`) and app icons (`public/icon-*.png`).
- **Structured data:** a BeautySalon listing (name, phone, email, area, Instagram, services) and a WebSite entry, embedded on every page.

## Before going live

- **Set the site address:** add `NEXT_PUBLIC_SITE_URL=https://your-domain.com` to your hosting's environment variables, or to a `.env.local` file. Share previews, canonical links, the sitemap and structured data all use it. On Vercel it falls back to the production domain automatically.
- After launch, submit `https://your-domain.com/sitemap.xml` in Google Search Console, and check a share preview with a tool like opengraph.xyz.
- Confirm the photo categories in `src/data/images.js`, especially Everyday Glam: the festive silk photo and the sequin studio portrait are best guesses.
