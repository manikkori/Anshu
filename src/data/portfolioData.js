export const PROFILE = {
  name: 'Anshu Yadav',
  firstName: 'Anshu',
  role: 'Graphic Designer',
  location: 'India',
  footerYear: '2026',
  taglineLine1: 'Made with curiosity, creativity,',
  taglineLine2: 'and way too many pixels.',
  email: 'anshuart39@gmail.com',
  phoneDisplay: '+91 7607639931',
  phoneHref: 'https://wa.me/917607639931',
  behanceLabel: 'behance.net/anshuart',
  behanceUrl: 'https://www.behance.net/anshuart',
  instagramHandle: '@ash.studi00',
  instagramUrl: 'https://www.instagram.com/ash.studi00/',
  education: [
    {
      title: 'Bachelor of Fine Arts',
      institution: 'University of Lucknow',
      period: '2022 – 2026',
    },
  ],
  experiences: [
    {
      role: 'InAmigos Foundation',
      tag: 'Intern',
      period: 'Jun 2025 – Jul 2025',
    },
    {
      role: 'Aurify Marketing',
      tag: 'Graphic Designer',
      period: 'Jun 2026 – Sep 2026',
    },
    {
      role: 'Freelancer',
      tag: 'Brand & Visual Design',
      period: '2025 – Now',
    },
  ],
  tools: [
    { name: 'Photoshop', icon: '/images/icons/photoshop.svg', alt: 'Adobe Photoshop logo' },
    { name: 'Illustrator', icon: '/images/icons/illustrator.svg', alt: 'Adobe Illustrator logo' },
    { name: 'Figma', icon: '/images/icons/figma-badge.svg', alt: 'Figma logo' },
    { name: 'CorelDRAW', icon: '/images/icons/coreldraw-x7.webp', alt: 'CorelDRAW X7 logo' },
  ],
  contacts: [
    {
      label: 'behance.net/anshuart',
      href: 'https://www.behance.net/anshuart',
      icon: '/images/icons/behance.svg',
      alt: 'Behance logo',
      external: true,
    },
    {
      label: '@ash.studi00',
      href: 'https://www.instagram.com/ash.studi00/',
      icon: '/images/icons/instagram.svg',
      alt: 'Instagram logo',
      external: true,
    },
    {
      label: 'anshuart39@gmail.com',
      href: 'mailto:anshuart39@gmail.com',
      icon: '/images/icons/gmail.svg',
      alt: 'Gmail logo',
      external: false,
    },
    {
      label: '+91 7607639931',
      href: 'https://wa.me/917607639931',
      icon: '/images/icons/whatsapp.svg',
      alt: 'WhatsApp logo',
      external: true,
    },
  ],
};

// Ordered to mirror the original Behance cover capsule 2x5 poster collage
export const CAPSULE_IMAGES = [
  '/images/poster-y2k-iconic.webp',
  '/images/poster-car-mclaren.webp',
  '/images/poster-car-huracan.webp',
  '/images/poster-car-ford-gt.webp',
  '/images/poster-car-bmw.webp',
  '/images/poster-car-f1.webp',
  '/images/poster-cultural-baddie.webp',
  '/images/poster-y2k-vixen.webp',
  '/images/poster-cultural-bombastic.webp',
  '/images/poster-y2k-boombastic.webp',
];

export const TOC_LINKS = [
  { id: 'logos', label: 'Logo' },
  { id: 'branding', label: 'Branding' },
  { id: 'posters', label: 'Posters' },
  { id: 'carousels', label: 'Social Media Carousel' },
];

export const LOGOS = [
  {
    index: '01 / Combination mark',
    brand: 'MORROW',
    mark: '/images/logo-morrow-mark.webp',
    mockup: '/images/logo-morrow-mockup.webp',
    reversed: false,
  },
  {
    index: '02 / Combination mark',
    brand: 'OFFICE CUPS & BITES',
    mark: '/images/logo-office-mark.webp',
    mockup: '/images/logo-office-mockup.webp',
    reversed: true,
  },
  {
    index: '03 / Combination mark',
    brand: 'SANCTUARY INTERIORS',
    mark: '/images/logo-sanctuary-mark.webp',
    mockup: '/images/logo-sanctuary-mockup.webp',
    reversed: false,
  },
];

export const BRAND_PROJECTS = [
  {
    id: 'morrow',
    title: 'MORROW',
    subtitle: 'Botanical Skincare Brand Identity',
    goal: "The goal was to create a skincare brand that makes everyday self-care feel simple, comforting and meaningful. MORROW aims to remind people that caring for their skin doesn't have to be complicated — sometimes, a few thoughtful moments of care are all it takes to feel good in your own skin.",
    decision:
      "The design combines organic forms, calming botanical colours and clean typography to reflect MORROW's natural, modern and comforting approach to skincare. Every element is kept simple, thoughtful and timeless.",
    heroImg: '/images/morrow-serum.webp',
    heroAlt: 'MORROW hydrating face serum lifestyle photograph',
    trio: [
      { src: '/images/morrow-trio-1.webp', alt: 'MORROW cap and apparel identity' },
      { src: '/images/morrow-trio-2.webp', alt: 'MORROW daily cleanser, lotion and mask packaging' },
      { src: '/images/morrow-trio-3.webp', alt: 'MORROW canvas tote and tube mockup' },
    ],
    symbolLabel: 'Standalone',
    symbolImg: '/images/morrow-symbol.webp',
    symbolConcept:
      "The standalone symbol subtly incorporates the letter 'M' into its organic, leaf-inspired form, creating a hidden connection to the brand name while symbolising nature, hydration and nourishment.",
    typoImg: '/images/morrow-wordmark.webp',
    typoConcept:
      "The custom wordmark features fluid, organic letterforms that create a distinctive and elegant identity, reflecting MORROW's natural, modern and sophisticated approach to skincare.",
    fontNote: 'Font: Saharas',
    collageImg: '/images/morrow-collage.webp',
    collageAlt: 'MORROW brand identity moodboard and packaging suite',
    stories: [
      { src: '/images/morrow-story-1.webp', alt: 'MORROW Story — Let your skin breathe' },
      { src: '/images/morrow-story-2.webp', alt: "MORROW Story — Your skin's new favourite" },
      { src: '/images/morrow-story-3.webp', alt: 'MORROW Story — Everyday skincare tote' },
    ],
  },
  {
    id: 'office-cups',
    title: 'OFFICE',
    subtitle: 'CUPS & BITES',
    goal: 'The goal was to create a modern and memorable identity for Office Cups & Bites that brings together the comfort of a café and the convenience of an office setting. The brand aims to make everyday coffee breaks and quick bites feel welcoming, enjoyable and refreshing.',
    decision:
      'The design combines a bold circular symbol, clean Helvetica typography and a rich burgundy palette to create a visual identity that feels modern, welcoming and professional. Each element reflects the balance between workplace convenience and café comfort.',
    heroImg: '/images/office-croissant.webp',
    heroAlt: 'Office Cups & Bites logo overlaid on fresh croissants',
    trio: [
      { src: '/images/office-trio-1.webp', alt: 'Office Cups & Bites loyalty stamp cards' },
      { src: '/images/office-trio-2.webp', alt: 'Office Cups & Bites takeaway carrier bag' },
      { src: '/images/office-trio-3.webp', alt: 'Office Cups & Bites street billboard mockup' },
    ],
    symbolLabel: 'Symbol',
    symbolImg: '/images/office-symbol.webp',
    symbolConcept:
      'The symbol combines a steaming coffee cup with an office-inspired chair silhouette, representing the perfect blend of work, refreshment and everyday comfort.',
    typoImg: '/images/office-wordmark.webp',
    typoConcept:
      'Helvetica was chosen for its clean, modern and highly readable character. Its timeless simplicity brings balance to the identity, giving OCB a professional yet approachable visual personality.',
    fontNote: 'Font: Helvetica Now Display',
    collageImg: '/images/office-collage.webp',
    collageAlt: 'Office Cups & Bites brand identity collage and collateral',
    stories: [
      { src: '/images/office-story-1.webp', alt: 'Office Cups & Bites Story — Let every sip refresh you' },
      { src: '/images/office-story-2.webp', alt: 'Office Cups & Bites Story — Cup & Bites toast visual' },
      { src: '/images/office-story-3.webp', alt: 'Office Cups & Bites Story — Take a better break carrier' },
    ],
  },
];

export const POSTER_CATEGORIES = [
  { id: 'all', label: 'All Posters' },
  { id: 'cars', label: 'Automotive' },
  { id: 'y2k', label: 'Y2K Editorial' },
  { id: 'cultural', label: 'Cultural' },
  { id: 'metaphoric', label: 'Metaphoric' },
];

export const POSTERS = [
  // Automotive (9)
  { src: '/images/poster-car-bmw.webp', title: 'BMW M3 F80', category: 'cars', categoryLabel: 'Car Poster' },
  { src: '/images/poster-car-porsche-gt3r.webp', title: 'Porsche 911 GT3 R', category: 'cars', categoryLabel: 'Car Poster' },
  { src: '/images/poster-car-porsche-gt3rs.webp', title: 'Porsche 911 GT3 RS', category: 'cars', categoryLabel: 'Car Poster' },
  { src: '/images/poster-car-ferrari.webp', title: 'Ferrari SF90 Spider', category: 'cars', categoryLabel: 'Car Poster' },
  { src: '/images/poster-car-f1.webp', title: 'Formula 1 — Precision', category: 'cars', categoryLabel: 'Car Poster' },
  { src: '/images/poster-car-mclaren.webp', title: 'McLaren Sunset', category: 'cars', categoryLabel: 'Car Poster' },
  { src: '/images/poster-car-porsche-gt2rs.webp', title: 'Porsche GT2 RS', category: 'cars', categoryLabel: 'Car Poster' },
  { src: '/images/poster-car-huracan.webp', title: 'Lamborghini Huracán', category: 'cars', categoryLabel: 'Car Poster' },
  { src: '/images/poster-car-ford-gt.webp', title: 'Ford GT Heritage', category: 'cars', categoryLabel: 'Car Poster' },

  // Y2K Editorial (6)
  { src: '/images/poster-y2k-stawpp.webp', title: 'STAWPP', category: 'y2k', categoryLabel: 'Y2K Editorial' },
  { src: '/images/poster-y2k-vixen.webp', title: 'VIXEN', category: 'y2k', categoryLabel: 'Y2K Editorial' },
  { src: '/images/poster-y2k-iconic.webp', title: 'ICONIC', category: 'y2k', categoryLabel: 'Y2K Editorial' },
  { src: '/images/poster-y2k-diva.webp', title: 'DIVA', category: 'y2k', categoryLabel: 'Y2K Editorial' },
  { src: '/images/poster-y2k-boombastic.webp', title: 'BOOMBASTIC', category: 'y2k', categoryLabel: 'Y2K Editorial' },
  { src: '/images/poster-y2k-untamed.webp', title: 'UNTAMED', category: 'y2k', categoryLabel: 'Y2K Editorial' },

  // Cultural (6)
  { src: '/images/poster-cultural-baddie.webp', title: 'देसी BADDIE', category: 'cultural', categoryLabel: 'Cultural Poster' },
  { src: '/images/poster-cultural-bombastic.webp', title: 'बॉम्बास्टिक Eye', category: 'cultural', categoryLabel: 'Cultural Poster' },
  { src: '/images/poster-cultural-shringar.webp', title: 'श्रृंगार', category: 'cultural', categoryLabel: 'Cultural Poster' },
  { src: '/images/poster-cultural-angika.webp', title: 'अंगिका', category: 'cultural', categoryLabel: 'Cultural Poster' },
  { src: '/images/poster-cultural-mohini.webp', title: 'मोहिनी', category: 'cultural', categoryLabel: 'Cultural Poster' },
  { src: '/images/poster-cultural-ragini.webp', title: 'रागिनी', category: 'cultural', categoryLabel: 'Cultural Poster' },

  // Metaphoric (3)
  { src: '/images/poster-meta-224.webp', title: '224 — Seeing Differently', category: 'metaphoric', categoryLabel: 'Metaphoric' },
  { src: '/images/poster-meta-altered.webp', title: 'Altered Reality / Human Error', category: 'metaphoric', categoryLabel: 'Metaphoric' },
  { src: '/images/poster-meta-spiderlily.webp', title: 'Spider Lily', category: 'metaphoric', categoryLabel: 'Metaphoric' },
];

export const POSTER_CONCEPTS = [
  {
    id: 'cars',
    label: 'Car Posters',
    text: 'This poster series was created as an exploration of creativity, visual storytelling and design versatility. Each poster experiments with different concepts, typography, colours and compositions to communicate ideas in a unique way. Although the collection includes 30 designs, a curated selection is showcased here to highlight the strongest visual directions.',
    mockup: '/images/mockup-cars-ig.webp',
    mockupAlt: 'Instagram grid showcase of automotive posters',
  },
  {
    id: 'y2k',
    label: 'Y2K Posters',
    text: 'This poster collection explores the bold, playful and rebellious side of fashion and youth culture, drawing inspiration from the early 2000s Y2K aesthetic. Featuring futuristic typography, metallic effects, glossy textures, vibrant gradients and striking photography, each design celebrates confidence and individuality.',
    mockup: '/images/mockup-y2k-wall.webp',
    mockupAlt: 'Y2K blue editorial poster mounted on concrete wall',
  },
  {
    id: 'cultural',
    label: 'Cultural Posters',
    text: 'A blend of timeless Indian visual heritage, Devanagari display lettering, bandhani and textile patterns, and edgy contemporary color grading—turning classical grace into fearless modern poster art.',
    mockup: '/images/mockup-cultural-door.webp',
    mockupAlt: 'Bombastic Devanagari poster exhibited on deep crimson door',
  },
  {
    id: 'metaphoric',
    label: 'Metaphoric Posters',
    text: 'This poster series explores abstract ideas, emotions and human experiences through visual metaphors and conceptual storytelling. Each composition uses symbolic imagery, contrasting colours, surreal elements and experimental typography to invite viewers to pause, interpret and discover hidden perspectives.',
    mockup: '/images/mockup-meta-brick.webp',
    mockupAlt: 'Altered Reality metaphoric poster displayed on brick wall',
  },
];

export const CAROUSEL_PROJECTS = [
  {
    id: 'aurify',
    eyebrow: 'Client / Digital Marketing Agency',
    title: 'Aurify Marketing',
    brief:
      'Worked on social media creatives and visual communication, creating engaging carousel designs aligned with brand identity and marketing goals.',
    slides: [
      { src: '/images/aurify-1.webp', alt: 'Aurify Marketing — All-in-One Digital Marketing' },
      { src: '/images/aurify-2.webp', alt: 'Aurify Marketing — Meta Ads FB & IG' },
      { src: '/images/aurify-3.webp', alt: 'Aurify Marketing — Social Media Management' },
      { src: '/images/aurify-4.webp', alt: 'Aurify Marketing — Google Ads PPC Management' },
      { src: '/images/aurify-5.webp', alt: 'Aurify Marketing — Your Growth Partner' },
      { src: '/images/aurify-6.webp', alt: 'Aurify Marketing — SEO That Works' },
    ],
    mockup: '/images/mockup-aurify-ig.webp',
    mockupAlt: 'Aurify Marketing Instagram carousel preview mockup',
  },
  {
    id: 'career-thirst',
    eyebrow: 'Client / EdTech Platform',
    title: 'Career Thirst',
    brief:
      'An educational platform focused on learning and career growth, brought to life through engaging, informative, and visually appealing social media designs.',
    slides: [
      { src: '/images/career-1.webp', alt: 'Career Thirst — 5 Career Myths Cover' },
      { src: '/images/career-2.webp', alt: 'Career Thirst — Myth 1: Science' },
      { src: '/images/career-3.webp', alt: 'Career Thirst — Myth 2: Government Jobs' },
      { src: '/images/career-4.webp', alt: 'Career Thirst — Myth 3: High Package' },
      { src: '/images/career-5.webp', alt: 'Career Thirst — Myths 4 & 5' },
      { src: '/images/career-6.webp', alt: 'Career Thirst — Build Your Truth CTA' },
    ],
    mockup: '/images/mockup-career-ig.webp',
    mockupAlt: 'Career Thirst Instagram carousel phone mockup',
  },
];
