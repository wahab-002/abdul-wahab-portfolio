/**
 * Central portfolio data — Abdul Wahab freelance site.
 * Update content here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const crimson: Palette = { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' };
export const amber: Palette = { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' };
export const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
export const violet: Palette = { from: '#12081f', via: '#4a1d7a', to: '#08060e', accent: '#b388ff' };
export const jade: Palette = { from: '#041612', via: '#0d5c45', to: '#060a08', accent: '#46e3a8' };

export const profile = {
  fullName: 'Abdul Wahab',
  displayName: 'Abdul Wahab',
  firstName: 'ABDUL WAHAB',
  seriesTag: 'THE SERIES',
  originalLabel: 'AN A SERIES ORIGINAL',
  role: 'Freelance Developer',
  tagline: ['AI Chatbots', 'Web Design', 'Forex Automation'],
  intro:
    'I build AI chatbots, sharp websites, and Forex automation that follows signals on MT5 with proper risk management — for clients who want results, not fluff.',
  location: 'United Kingdom',
  phone: '+44 7784 347743',
  whatsapp: 'https://wa.me/447784347743',
  email: '',
  links: {
    linkedin: '',
    github: '',
  },
  resumePdf: '',
  portrait: {
    src: '/assets/portrait-720.webp?v=7',
    srcSet: '/assets/portrait-420.webp?v=7 420w, /assets/portrait-720.webp?v=7 720w, /assets/portrait-1100.webp?v=7 1100w',
    alt: 'Portrait of Abdul Wahab',
  },
  interests: ['AI automation', 'Client websites', 'Forex tooling'],
};

export type Service = {
  id: string;
  title: string;
  logline: string;
  deliverables: string[];
  ctaLabel: string;
  palette: Palette;
};

export const services: Service[] = [
  {
    id: 'ai-chatbots',
    title: 'AI Chatbots',
    logline: 'Custom chatbots that answer questions, qualify leads, and support customers around the clock.',
    deliverables: [
      'Discovery & conversation design',
      'Bot build & knowledge setup',
      'Website / WhatsApp integration',
      'Handoff notes & light training',
    ],
    ctaLabel: 'Enquire on WhatsApp',
    palette: violet,
  },
  {
    id: 'website-design',
    title: 'Website Design',
    logline: 'Clean, fast sites that sell your offer — landing pages to full multi-page builds.',
    deliverables: [
      'Layout & visual direction',
      'Responsive build',
      'Contact / WhatsApp CTAs',
      'Launch-ready handoff',
    ],
    ctaLabel: 'Enquire on WhatsApp',
    palette: crimson,
  },
  {
    id: 'forex-trading-bots',
    title: 'Forex Trading Bots',
    logline: 'Automation that follows your signals and places trades on MT5 with risk controls baked in.',
    deliverables: [
      'Signal → MT5 execution flow',
      'Position sizing & risk rules',
      'Filters / guards against bad entries',
      'Monitoring hooks & documentation',
    ],
    ctaLabel: 'Enquire on WhatsApp',
    palette: jade,
  },
];

export type ProductStatus = 'coming_soon' | 'available';

export type Product = {
  id: string;
  title: string;
  logline: string;
  status: ProductStatus;
  palette: Palette;
};

export const products: Product[] = [
  {
    id: 'trading-bot',
    title: 'Trading Bot',
    logline: 'A ready-to-run Forex bot you can license — signal-driven execution with risk management.',
    status: 'coming_soon',
    palette: jade,
  },
  {
    id: 'forex-dashboards',
    title: 'Forex Dashboards',
    logline: 'Live panels for pairs, signals, and account health — built for traders who want clarity.',
    status: 'coming_soon',
    palette: ocean,
  },
  {
    id: 'on-screen-trade-keys',
    title: 'On-Screen Trade Keys',
    logline: 'Hotkey overlays for faster manual entries and exits while you stay in control.',
    status: 'coming_soon',
    palette: amber,
  },
];

export type Metric = { value: string; label: string };

export type ProjectVideo = {
  id: string;
  title: string;
  status: 'coming_soon' | 'ready';
  /** Optional embed/watch URL when ready */
  url?: string;
};

export type Project = {
  id: string;
  title: string;
  subtitle?: string;
  year: string;
  genre: string;
  logline: string;
  problem?: string;
  solution?: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  liveUrl?: string;
  videos?: ProjectVideo[];
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'office-elegance',
    title: 'Online Store',
    subtitle: 'Office Elegance',
    year: '2026',
    genre: 'Web • E‑commerce • Office Furniture',
    logline:
      'Full online store for Office Elegance — an established office furniture business since 1996, now selling chairs, desks, and workspaces on the web.',
    problem:
      'A long-running furniture business (est. 1996) had strong trade reputation but no online presence — buyers couldn’t browse the range or enquire online.',
    solution:
      'Built a complete online storefront: product catalogue, search and categories, configurable options, WhatsApp ordering, and admin tools so the team can keep the shop live and up to date.',
    stack: ['Next.js', 'Supabase', 'Tailwind', 'Vercel'],
    build: [
      'Gave a 1996-era office furniture business its first full online storefront.',
      'Built product browsing with search, categories, and configurable variants for chairs, desks, and office setups.',
      'Wired WhatsApp enquire/order flows and admin tooling so the catalogue stays current after launch.',
    ],
    features: [
      'Complete office furniture storefront',
      'Product search & category browsing',
      'Variant / option configurator',
      'WhatsApp enquire & order path',
      'Admin catalogue management',
    ],
    metrics: [
      { value: '1996', label: 'business established' },
      { value: '1st', label: 'online presence built' },
      { value: 'CFG', label: 'variant configurator' },
      { value: 'LIVE', label: 'elegence-site.vercel.app' },
    ],
    liveUrl: 'https://elegence-site.vercel.app',
    videos: [
      { id: 'oe-demo-1', title: 'Storefront walkthrough', status: 'coming_soon' },
      { id: 'oe-demo-2', title: 'Product & variant browsing', status: 'coming_soon' },
      { id: 'oe-demo-3', title: 'WhatsApp order flow', status: 'coming_soon' },
    ],
    palette: amber,
    motif: 'tenants',
  },
  {
    id: 'sofa-hub-website',
    title: 'E-com Website',
    subtitle: 'The Sofa Hub',
    year: '2026',
    genre: 'Web • E‑commerce • Retail',
    logline:
      'Live storefront for The Sofa Hub — quality UK sofas with clear collections, colour options, and WhatsApp ordering.',
    problem:
      'The shop needed a fast, mobile-ready website that shows sofas clearly and makes it easy to order without a complicated checkout.',
    solution:
      'A Next.js storefront with collections, colour previews, honest pricing, and Order on WhatsApp — plus free UK delivery and cash-on-delivery messaging baked into the journey.',
    stack: ['Next.js', 'Vercel', 'WhatsApp CTA'],
    build: [
      'Shipped the full thesofahub.co.uk storefront for browsing sofas by collection and style.',
      'Built product presentation with colour swatches so shoppers can preview options before messaging.',
      'Wired Order on WhatsApp as the primary conversion path — talk to a real person, no deposit required.',
    ],
    features: [
      '12 collections / shop-by-design browsing',
      'Colour swatch previews on products',
      'Order on WhatsApp',
      'Free UK delivery & cash-on-delivery messaging',
      'Mobile-first storefront',
    ],
    metrics: [
      { value: '12', label: 'collections to browse' },
      { value: '10', label: 'colour options shown' },
      { value: 'WA', label: 'order on WhatsApp' },
      { value: 'UK', label: 'live at thesofahub.co.uk' },
    ],
    liveUrl: 'https://thesofahub.co.uk',
    videos: [
      { id: 'site-demo-1', title: 'Storefront walkthrough', status: 'coming_soon' },
      { id: 'site-demo-2', title: 'Collections & colour swatches', status: 'coming_soon' },
      { id: 'site-demo-3', title: 'WhatsApp order flow', status: 'coming_soon' },
    ],
    palette: crimson,
    motif: 'flow',
  },
  {
    id: 'sofa-hub-chatbot',
    title: 'AI Virtual Assistant',
    subtitle: 'The Sofa Hub',
    year: '2026',
    genre: 'AI • Chatbots • Retail',
    logline: 'Virtual assistance for The Sofa Hub — answers from the shop’s own data, never invents prices, and hands off to a human when needed.',
    problem: 'Customers ask the same delivery, price and returns questions all day — eating staff time and slowing replies.',
    solution:
      'A chatbot that answers from the shop’s own data, never invents prices, and hands off to a human when the conversation needs a person.',
    stack: ['Next.js', 'Gemini API', 'Google Sheets', 'Vercel'],
    build: [
      'Grounded answers in the shop’s own product and policy data so replies stay accurate.',
      'Blocked invented prices — the bot only uses what’s in the source sheets.',
      'Added lead capture and a clear handoff path to WhatsApp for human follow-up.',
    ],
    features: [
      'Answers FAQs instantly from shop data',
      'Never invents prices',
      'Captures leads',
      'Hands off to WhatsApp / human staff',
    ],
    metrics: [
      { value: 'FAQ', label: 'instant answers from shop data' },
      { value: '£', label: 'prices only from source data' },
      { value: '↗', label: 'lead capture built in' },
      { value: 'WA', label: 'handoff to WhatsApp' },
    ],
    liveUrl: 'https://thesofahub-chatbot.vercel.app/',
    videos: [
      { id: 'demo-1', title: 'Product walkthrough', status: 'coming_soon' },
      { id: 'demo-2', title: 'FAQ & pricing answers', status: 'coming_soon' },
      { id: 'demo-3', title: 'Lead capture & WhatsApp handoff', status: 'coming_soon' },
    ],
    palette: violet,
    motif: 'shield',
  },
  {
    id: 'test-and-discover',
    title: 'Quiz Platform',
    subtitle: 'Test & Discover',
    year: '2026',
    genre: 'Web • Product • Self‑discovery',
    logline:
      'My own product — a growing library of original quizzes for curiosity and self-reflection, with instant results and no signup.',
    problem:
      'Most quiz sites feel scrapy, gated, or privacy-heavy. I wanted a clean place to publish original tests people can take and understand immediately.',
    solution:
      'Built testanddiscover.com as a privacy-conscious quiz platform: original questions and scoring, instant in-browser results, readable profiles, and no account wall.',
    stack: ['Next.js', 'TypeScript', 'Vercel'],
    build: [
      'Shipped a public quiz library with named result profiles and transparent score breakdowns.',
      'Kept scoring client-side so answers are not saved and no account is required.',
      'Organised tests by category (personality, career, self-discovery) so people can browse by intent.',
    ],
    features: [
      '18+ original live tests',
      'Instant in-browser results',
      'No account / answers not saved',
      'Category browsing',
      'Readable named result profiles',
    ],
    metrics: [
      { value: '18+', label: 'live tests published' },
      { value: '0', label: 'signup required' },
      { value: 'PRIV', label: 'answers stay in-browser' },
      { value: 'LIVE', label: 'testanddiscover.com' },
    ],
    liveUrl: 'https://testanddiscover.com/',
    videos: [
      { id: 'td-demo-1', title: 'Browse & pick a test', status: 'coming_soon' },
      { id: 'td-demo-2', title: 'Taking a quiz', status: 'coming_soon' },
      { id: 'td-demo-3', title: 'Reading a result profile', status: 'coming_soon' },
    ],
    palette: ocean,
    motif: 'flow',
  },
];

export type ProcessStep = { n: string; title: string; detail: string };

export const processSteps: ProcessStep[] = [
  { n: '01', title: 'Brief', detail: 'You tell me the goal, timeline, and constraints. I confirm scope and quote.' },
  { n: '02', title: 'Build', detail: 'I design and ship in clear milestones — you review as we go.' },
  { n: '03', title: 'Launch', detail: 'We go live, test the flows, and make sure CTAs and automation work.' },
  { n: '04', title: 'Support', detail: 'Light handoff and fixes so you are not stuck after delivery.' },
];

export type SectionId = 'services' | 'originals' | 'products' | 'about' | 'process';

export const homeOrder: SectionId[] = ['services', 'originals', 'products', 'about', 'process'];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  services: { nav: 'Services', card: 'Services', meta: `${services.length} packages`, palette: crimson },
  originals: { nav: 'Projects', card: 'Selected Projects', meta: `${projects.length} titles`, palette: violet },
  products: { nav: 'Products', card: 'Products', meta: 'Coming soon', palette: ocean },
  about: { nav: 'About', card: 'About', meta: 'Who I am', palette: amber },
  process: { nav: 'Process', card: 'How I Work', meta: `${processSteps.length} steps`, palette: jade },
};

/* —— stubs so unused legacy components still typecheck —— */

export type ProfileId = 'abdul';
export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  { id: 'abdul', name: 'Abdul Wahab', blurb: 'Full site', color: '#e5132b', order: homeOrder },
];

export const education = [{ school: '—', place: '—', degree: '—', period: '—', score: '—' }];
export const experience = [{ company: '—', role: 'Freelance', place: '—', period: '—', points: ['—'] }];
export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };
export const achievements: Achievement[] = [];
export type Certification = { issuer: string; name: string; link: string };
export const certifications: Certification[] = [];
export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };
export const skillCategories: SkillCategory[] = [];
export const skillEvidence: Record<string, string[]> = {};
export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };
export const seasons: Season[] = [];
export type TopPick = { label: string; title: string; detail: string; palette: Palette };
export const topPicks: TopPick[] = [];
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };
export const introSlides: IntroSlide[] = [];
