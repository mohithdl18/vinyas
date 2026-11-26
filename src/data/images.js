// ─────────────────────────────────────────────────────────────
//  Vinyas Elegance — photography
//
//  Every photo is defined ONCE in `photos` below, then referenced by id
//  wherever it is used (hero, services, service pages, gallery).
//
//  To add a photo:
//   1. Drop the JPEG into public/photos/ (Next.js resizes and serves
//      AVIF/WebP automatically through next/image).
//   2. Add an entry to `photos` with the file name, its pixel width/height,
//      a focal point ("50% 25%" = centre, upper quarter — keeps the face in
//      frame when the image is cropped), and honest alt text.
//   3. Reference its id in `slots`, a service page (content.js), or `gallery`.
// ─────────────────────────────────────────────────────────────

/** Public URL for a photo file in public/photos/. */
export function resolvePhoto(file) {
  if (!file) return null;
  return `/photos/${file}`;
}

export const photos = {
  // ── Home page Services section ──
  bridalRedLehenga: {
    file: 'bridal-01.jpg', width: 1717, height: 2576, focal: '48% 30%',
    alt: 'Bride in a red embroidered lehenga and veil, with a polished, glowing bridal look, standing by a curtain in soft light',
    caption: 'Wedding',
  },
  bridalPinkLehenga: {
    file: 'bridal-02.jpg', width: 1717, height: 2576, focal: '58% 28%',
    alt: 'Smiling bride in a pink embroidered lehenga with a mint-stone choker and maang tikka, framed by leaves',
    caption: 'Wedding',
  },
  photoshootVintageRoom: {
    file: 'photoshoot-hero.jpg', width: 2576, height: 2576, focal: '30% 30%',
    alt: 'Model in a red embellished saree and green blouse beside a vintage dressing table and radio, in a styled period room',
    caption: 'Editorial shoot',
  },
  everydayPurpleSilk: {
    file: 'everyday-1.jpg', width: 1080, height: 1350, focal: '45% 26%',
    alt: 'Woman in a purple and gold silk half-saree with a braid and red lip, smiling as she adjusts her bangles',
    caption: 'Festive',
  },
  everydayYellowSaree: {
    file: 'everyday-2.jpg', width: 2061, height: 2576, focal: '55% 30%',
    alt: 'Woman in a lime-yellow saree with soft curls, a maang tikka and statement necklace, under trees',
    caption: 'Occasion',
  },
  heroGreenSilk: {
    file: 'hero-bride-green-silk.jpg', width: 2164, height: 2576, focal: '72% 26%',
    alt: 'Smiling bride in a red silk saree and green embroidered blouse, with jasmine and lotus garlands, seated before a floral wall',
    caption: 'Wedding',
  },
  heroBride: {
    file: 'hero-bride-gold-dupatta.jpg', width: 1062, height: 1440, focal: '50% 24%',
    alt: 'Bride with soft bronze eyes and a red lip, wearing a diamond necklace and gold dupatta, showing her mehendi',
    caption: 'Pre-wedding',
  },
  receptionStanding: {
    file: 'reception-gown-standing.jpg', width: 1010, height: 1426, focal: '58% 24%',
    alt: 'Bride in a champagne embellished reception gown with a soft, glowing makeup look',
    caption: 'Reception',
  },
  receptionSeated: {
    file: 'reception-gown-seated.jpg', width: 968, height: 1304, focal: '60% 36%',
    alt: 'Bride seated in a champagne reception gown, lit dramatically against a dark background',
    caption: 'Reception',
  },
  weddingFull: {
    file: 'wedding-red-lehenga-full.jpg', width: 1034, height: 1418, focal: '50% 34%',
    alt: 'Bride in a red embroidered lehenga with a traditional bridal look, standing by a curtain',
    caption: 'Wedding',
  },
  weddingClose: {
    file: 'wedding-red-lehenga-closeup.jpg', width: 1046, height: 1350, focal: '55% 24%',
    alt: 'Close portrait of a bride in a red dupatta with nath, maang tikka and defined eyes',
    caption: 'Wedding',
  },
  coupleBeach: {
    file: 'couple-beach-shoot.jpg', width: 1046, height: 1274, focal: '55% 40%',
    alt: 'Couple on a misty beach in pale blue outfits, the woman wearing fresh, natural makeup',
    caption: 'Couple shoot',
  },
  festiveSilk: {
    file: 'festive-silk-pavadai.jpg', width: 1086, height: 1334, focal: '45% 24%',
    alt: 'Smiling woman in a red and gold silk outfit with temple jewellery and a polished festive look',
    caption: 'Festive glam',
  },
  floralJewellery: {
    file: 'floral-jewellery-ceremony.jpg', width: 1096, height: 1378, focal: '50% 25%',
    alt: 'Bride wearing pink floral jewellery and a coral dupatta, with fresh, dewy makeup',
    caption: 'Haldi',
  },
  redSareeEditorial: {
    file: 'red-saree-editorial.jpg', width: 1272, height: 1078, focal: '22% 30%',
    alt: 'Editorial shoot of a woman in a red silk saree beside a vintage dressing table',
    caption: 'Editorial',
  },
  goldSareeEditorial: {
    file: 'gold-saree-editorial.jpg', width: 1342, height: 976, focal: '76% 32%',
    alt: 'Editorial shoot of a woman in a gold Kanjeevaram saree reclining with a book',
    caption: 'Editorial',
  },
  veenaEditorial: {
    file: 'green-silk-veena-editorial.jpg', width: 934, height: 1308, focal: '55% 28%',
    alt: 'Styled shoot of a woman in a green silk saree seated beside a veena',
    caption: 'Styled shoot',
  },
  sequinGlam: {
    file: 'sequin-evening-glam.jpg', width: 942, height: 1192, focal: '50% 24%',
    alt: 'Studio portrait in a sequin dress with defined eyes, soft lips and long curls',
    caption: 'Studio glam',
  },
};

// ── Where each photo appears on the home page ────────────────
// Don't reuse the hero photo elsewhere.
export const slots = {
  hero: 'heroGreenSilk',
  artist: null, // set to a photo id ONLY when the photo is confirmed to be Vinu
};

// ── Social sharing image (used for og:image once the site has a domain) ──
export const shareImage = 'heroGreenSilk';

// ── Portfolio gallery (home page) ────────────────────────────
// Order = display order. `category`: 'bridal' | 'photoshoot' | 'everyday' | null.
// null = shows under All only. A filter only appears if a photo uses it.
export const gallery = [
  { id: 'weddingFull', category: 'bridal' },
  { id: 'veenaEditorial', category: 'photoshoot' },
  { id: 'receptionStanding', category: 'bridal' },
  { id: 'festiveSilk', category: 'everyday' },
  { id: 'floralJewellery', category: 'bridal' },
  { id: 'heroBride', category: 'bridal' },
  { id: 'weddingClose', category: 'bridal' },
  { id: 'sequinGlam', category: 'photoshoot' },
  { id: 'receptionSeated', category: 'bridal' },
  { id: 'coupleBeach', category: 'photoshoot' },
  { id: 'redSareeEditorial', category: 'photoshoot' },
  { id: 'goldSareeEditorial', category: 'photoshoot' },
];

export const photo = (id) => (id ? photos[id] : null);
