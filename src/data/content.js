// ─────────────────────────────────────────────────────────────
//  Vinyas Elegance — website copy and contact details
//  Edit text here; components read everything from this file.
// ─────────────────────────────────────────────────────────────

export const business = {
  name: 'Vinyas Elegance',
  artist: 'Vinu Gokul',
  location: 'Sanjaynagar, Bangalore',
  phoneDisplay: '+91 91081 06359',
  phoneTel: '+919108106359',
  whatsappNumber: '919108106359',
  email: 'vinyaselegance@gmail.com',
  instagram: 'https://www.instagram.com/vinyaselegance/',
  instagramHandle: '@vinyaselegance',
};

// WhatsApp prefilled messages — one per booking button.
export const whatsappMessages = {
  availability:
    'Hi Vinu Gokul, I’d like to check your availability for my event. My event date is ___ and the location is ___.',
  bridal:
    'Hi Vinu Gokul, I’d like to enquire about bridal makeup. My wedding or event date is ___ and the location is ___.',
  photoshoot:
    'Hi Vinu Gokul, I’d like to enquire about makeup for a photoshoot. The shoot date is ___ and the location is ___.',
  everyday:
    'Hi Vinu Gokul, I’d like to enquire about everyday glam makeup. My event date is ___ and the location is ___.',
};

export const waLink = (key) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(whatsappMessages[key])}`;

// `/#about` etc. scroll to a section on the home page (from any page);
// service pages live at their own URL: /bridal-makeup, /photoshoot-makeup, /everyday-glam.
export const nav = [
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services', children: true },
  { label: 'Portfolio', href: '/#portfolio' },
  { label: 'Reviews', href: '/#reviews' },
];

export const hero = {
  headline: 'Bridal makeup that feels like you.',
  copy: 'Beauty that feels like you, only elevated. Vinu Gokul creates refined, camera-ready looks tailored to your features, personal style and the moments that matter most.',
  primary: { label: 'Check Availability', message: 'availability' },
  secondary: { label: 'Explore the Portfolio', href: '/#portfolio' },
};

export const about = {
  eyebrow: 'The artist',
  title: 'Meet Vinu Gokul',
  paragraphs: [
    'I’m Vinu Gokul, a makeup artist based in Sanjaynagar, Bangalore. I’ve worked with more than 200 brides from across India and abroad. My signature is timeless bridal makeup that brings out your natural features and photographs beautifully from the first portrait to the last dance.',
    'We begin with a consultation about your style, outfit, and occasion. Together, we shape a look you’ll feel comfortable wearing. On the day, I bring a calm presence so you can enjoy getting ready.',
  ],
  proof: { figure: '200+', label: 'brides' },
};

export const servicesIntro = {
  eyebrow: 'Services',
  title: 'Makeup for your occasion',
};

// Home-page service rows. `layout` picks a composition in Services.jsx;
// `images` are photo ids from images.js; `slug` links to the service page.
export const services = [
  {
    id: 'bridal',
    slug: 'bridal-makeup',
    number: '01',
    title: 'Bridal Makeup',
    copy: 'A look for each celebration, from your engagement to your wedding and reception. Vinu Gokul takes cues from your outfit, features, and personal style to bring the details together.',
    button: 'Enquire',
    message: 'bridal',
    layout: 'feature',
    images: ['bridalRedLehenga', 'bridalPinkLehenga'],
  },
  {
    id: 'photoshoot',
    slug: 'photoshoot-makeup',
    number: '02',
    title: 'Photoshoot Makeup',
    copy: 'Makeup tailored to your shoot brief, lighting, and styling, with a finish designed to photograph beautifully.',
    button: 'Enquire',
    message: 'photoshoot',
    layout: 'offset',
    images: ['photoshootVintageRoom'],
  },
  {
    id: 'everyday',
    slug: 'everyday-glam',
    number: '03',
    title: 'Everyday Glam',
    copy: 'Fresh, polished makeup for the occasions you want to dress up for. Keep it soft or add definition to suit your style.',
    button: 'Enquire',
    message: 'everyday',
    layout: 'pair',
    images: ['everydayYellowSaree', 'everydayPurpleSilk'],
  },
];

// ── Service pages ────────────────────────────────────────────
// Each page is built from the blocks below (all optional except hero).
//   hero      – title, tagline, intro, image
//   moments   – image cards (title, copy, image)
//   points    – text-only columns
//   steps     – numbered process
//   feature   – a split block: text + one large image
//   gallery   – photo ids shown in a parallax grid
//   quote     – index into `testimonials`
export const servicePages = {
  'bridal-makeup': {
    service: 'bridal',
    title: 'Bridal Makeup',
    pageTitle: 'Bridal Makeup in Bangalore | Vinyas Elegance',
    tagline: 'A look for each celebration.',
    intro: 'From your engagement to your wedding and reception, Vinu Gokul takes cues from your outfit, features, and personal style to bring the details together.',
    heroImage: 'weddingClose',
    moments: {
      eyebrow: 'Every celebration',
      title: 'From the first ceremony to the last dance',
      items: [
        { title: 'Pre-wedding', copy: 'Fresh, luminous looks for the ceremonies leading up to the day.', image: 'floralJewellery' },
        { title: 'Wedding', copy: 'A traditional, regal look shaped around your outfit, jewellery, and features.', image: 'weddingFull' },
        { title: 'Reception', copy: 'An evening look with more definition, made for gowns, lights, and the camera.', image: 'receptionSeated' },
      ],
    },
    steps: {
      eyebrow: 'How it works',
      title: 'Calm, considered, and yours',
      items: [
        { title: 'Consultation', copy: 'We talk through your style, outfit, and occasion, and shape a look you’ll feel comfortable wearing.' },
        { title: 'Trial', copy: 'Your makeup trial is complimentary once the booking is confirmed.' },
        { title: 'On the day', copy: 'Vinu Gokul brings a calm presence so you can enjoy getting ready.' },
      ],
    },
    gallery: ['receptionStanding', 'weddingFull', 'floralJewellery', 'receptionSeated'],
    quote: 1,
  },
  'photoshoot-makeup': {
    service: 'photoshoot',
    title: 'Photoshoot Makeup',
    pageTitle: 'Photoshoot Makeup in Bangalore | Vinyas Elegance',
    tagline: 'Made for the camera.',
    intro: 'Makeup tailored to your shoot brief, lighting, and styling, with a finish designed to photograph beautifully.',
    heroImage: 'goldSareeEditorial',
    points: {
      eyebrow: 'Tailored to the shoot',
      title: 'Built around your brief',
      items: [
        { title: 'Your brief', copy: 'Share the concept, mood, and references, and the look is planned around them.' },
        { title: 'Your lighting', copy: 'Studio, outdoors, or low light, the finish is chosen for how you’ll be lit.' },
        { title: 'Your styling', copy: 'Makeup that works with the outfit, jewellery, and setting.' },
      ],
    },
    feature: {
      eyebrow: 'On set',
      title: 'A finish that holds up to the lens',
      copy: 'Editorial, styled, couple, or studio portraits, the makeup is designed to photograph beautifully from the first frame.',
      image: 'redSareeEditorial',
    },
    gallery: ['veenaEditorial', 'sequinGlam', 'coupleBeach'],
  },
  'everyday-glam': {
    service: 'everyday',
    title: 'Everyday Glam',
    pageTitle: 'Everyday Glam Makeup in Bangalore | Vinyas Elegance',
    tagline: 'Polished, for the days you dress up.',
    intro: 'Fresh, polished makeup for the occasions you want to dress up for. Keep it soft or add definition to suit your style.',
    heroImage: 'festiveSilk',
    points: {
      eyebrow: 'Your style',
      title: 'Soft or defined',
      items: [
        { title: 'Keep it soft', copy: 'Fresh skin and gentle colour for a look that still feels like you.' },
        { title: 'Add definition', copy: 'Sculpted eyes, lashes, and lips when the occasion calls for more.' },
      ],
    },
    feature: {
      eyebrow: 'For the occasion',
      title: 'Dressed up, never overdone',
      copy: 'Festivals, parties, family functions, and evenings out. Tell Vinu Gokul the occasion and your outfit, and she’ll suggest a look to suit.',
      image: 'sequinGlam',
    },
  },
};

export const serviceSlugs = Object.keys(servicePages);
export const serviceHref = (slug) => `/${slug}`;

export const portfolioIntro = {
  eyebrow: 'Portfolio',
  title: 'The Portfolio',
};

// Filter labels; a filter only appears if at least one gallery image uses it.
export const portfolioFilters = [
  { id: 'all', label: 'All' },
  { id: 'bridal', label: 'Bridal' },
  { id: 'photoshoot', label: 'Photoshoot' },
  { id: 'everyday', label: 'Everyday Glam' },
];

export const reviewsIntro = {
  eyebrow: 'Reviews',
  title: 'In Their Words',
};

// Quoted exactly — do not edit wording.
// `quote` = highlight reused on service pages; `lead` = shorter highlight for the
// home page (falls back to `quote`); `text` = the client's full review, verbatim.
export const testimonials = [
  {
    quote: 'Having her felt like having a friend by my side.',
    text: 'We had two weddings, a Christian and a Hindu one. On the engagement and wedding days, she had everything under control, made us look gorgeous, and even draped sarees for my mom, sister, and me. What touched me most was that she stayed beyond what was expected, ensuring I was comfortable till the very end. Having her felt like having a friend by my side.',
    name: 'Rebecca Castro',
  },
  {
    quote:
      'She nailed the traditional, regal bridal look. Beyond her incredible talent, she was such a calming and professional presence amidst the chaos.',
    lead: 'She nailed the traditional, regal bridal look.',
    text: 'I cannot thank Vinu enough for making me look and feel like a dream on my big days! I booked her for both my engagement and wedding, and she created two stunning, distinct looks that were absolute perfection. She nailed the traditional, regal bridal look. Beyond her incredible talent, she was such a calming and professional presence amidst the chaos. If you are a bride looking for someone who truly understands Indian features and bridal needs.',
    name: 'Shruti Agarwal',
  },
  {
    quote: 'And it lasted all day long!',
    text: 'Thank you so much for the lovely makeup. The compliments I received were unreal. I was very skeptical and indecisive about what I wanted, but the result was brilliant. I was delighted with the way how I looked. 🥰 And it lasted all day long! You are extremely professional & so prompt when it comes to your work, which I admire the most.',
    name: 'Spoorthi Nandakumar',
  },
];

export const marquee = ['Bridal', 'Engagement', 'Reception', 'Photoshoot', 'Everyday Glam', 'Sanjaynagar, Bangalore'];

export const booking = {
  title: 'Let’s plan your look.',
  copy: 'Send Vinu Gokul your event date, location, and the service you’re interested in. She’ll confirm availability and share the booking details on WhatsApp.',
  primary: { label: 'Check Availability', message: 'availability' },
  secondary: { label: 'Call Vinu Gokul' },
  detailsTitle: 'Booking Details',
  details: [
    {
      q: 'What’s included in a session?',
      a: 'One makeup look, one hairstyle, and either one lehenga dupatta drape or one saree drape. Bridal hair accessories such as artificial brooches are included for reception sessions only. Hair extensions are outside the standard package. Jewellery, wedding outfits, and costumes are excluded.',
    },
    {
      q: 'How do I secure my date?',
      a: 'A 50% advance is required to reserve the date. The advance is non-refundable if the full booking or individual sessions are cancelled. Cancelled sessions are ineligible for partial refunds or adjustments.',
    },
    {
      q: 'How does the makeup trial work?',
      a: 'The trial is complimentary once the booking is confirmed. If the booking is not finalized, the trial is chargeable. The client covers travel expenses for the trial.',
    },
    {
      q: 'What about travel and timing changes?',
      a: 'The client covers travel and accommodation charges. Please notify Vinu Gokul at least two hours in advance of a timing change to avoid additional charges.',
    },
  ],
};

export const footer = {
  line: 'Vinyas Elegance by Vinu Gokul',
};
