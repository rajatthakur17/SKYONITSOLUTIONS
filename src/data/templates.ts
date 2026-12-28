export type TemplateCategory = 'Healthcare' | 'Retail & Luxury' | 'Travel & Logistics';

export interface TemplateRouteLink {
  label: string;
  url: string;
}

export interface TemplateItem {
  slug: string;
  title: string;
  industryBadge: string;
  category: TemplateCategory;
  displayDomain: string;
  liveUrl: string;
  sitemapUrl?: string;
  pageCountLabel: string;
  summary: string;
  highlights: string[];
  sampleRoutes: TemplateRouteLink[];
  techStack: string[];
  iconPath: string;
  image?: string;
  imageAlt?: string;
}

export const TEMPLATE_CATEGORIES: Array<'All' | TemplateCategory> = [
  'All',
  'Healthcare',
  'Retail & Luxury',
  'Travel & Logistics',
];

export const WEB_TEMPLATES: TemplateItem[] = [
  {
    slug: 'dental-clinic',
    title: 'Dental Clinic & Implant Center',
    industryBadge: 'Dental & Healthcare',
    category: 'Healthcare',
    displayDomain: 'dental.skyonitsolutions.com',
    liveUrl: 'https://dental.skyonitsolutions.com/',
    sitemapUrl: 'https://dental.skyonitsolutions.com/sitemap.xml',
    pageCountLabel: '27 Included Pages',
    summary:
      'Complete multi-page dental clinic architecture featuring 14 dedicated treatment pages, emergency care routing, virtual clinic tour, smile gallery, and patient education blog.',
    highlights: [
      '14 SEO-structured treatment pages (Implants, Aligners, Root Canal, Veneers)',
      'Dedicated Emergency Dentist & Virtual Tour conversion pages',
      'Built-in patient education blog, clinic gallery, and compliance pages',
    ],
    sampleRoutes: [
      { label: 'Clinic Home', url: 'https://dental.skyonitsolutions.com/' },
      { label: 'Treatments Directory', url: 'https://dental.skyonitsolutions.com/treatments' },
      { label: 'Dental Implants', url: 'https://dental.skyonitsolutions.com/treatments/dental-implants' },
      { label: 'Clear Aligners', url: 'https://dental.skyonitsolutions.com/treatments/clear-aligners' },
      { label: 'Emergency Dentist', url: 'https://dental.skyonitsolutions.com/emergency-dentist' },
      { label: 'Smile Gallery', url: 'https://dental.skyonitsolutions.com/gallery' },
      { label: 'Virtual Tour', url: 'https://dental.skyonitsolutions.com/virtual-tour' },
      { label: 'Patient Blog', url: 'https://dental.skyonitsolutions.com/blog' },
    ],
    techStack: ['Multi-Page SEO', 'Treatment Architecture', 'Appointment UX', 'Schema Ready'],
    iconPath:
      'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    slug: 'upfsda-pharmacy',
    title: 'UPFSDA Pharmacy Disclosure Portal',
    industryBadge: 'Pharmacy Compliance',
    category: 'Healthcare',
    displayDomain: 'pharmacy.skyonitsolutions.com',
    liveUrl: 'https://pharmacy.skyonitsolutions.com/',
    sitemapUrl: 'https://pharmacy.skyonitsolutions.com/sitemap.xml',
    pageCountLabel: 'Single-Page Portal',
    summary:
      'Lightweight public disclosure portal built for retail medical stores and hospital-attached pharmacies to publish licence details, registered pharmacist profiles, and weekly stock availability.',
    highlights: [
      'Structured sections for drug licence numbers, premises address, and pharmacist info',
      'Weekly medicine stock availability and pricing disclosure layout',
      'Fast 4G/5G mobile loading with direct WhatsApp medicine-check routing',
    ],
    sampleRoutes: [
      { label: 'Disclosure Portal Home', url: 'https://pharmacy.skyonitsolutions.com/' },
    ],
    techStack: ['UP FSDA Format', 'Fast Mobile Load', 'Stock Disclosure', 'WhatsApp Ready'],
    iconPath:
      'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  },
  {
    slug: 'hiranya-jewellery',
    title: 'Hiranya Heritage Fine Jewellery',
    industryBadge: 'Luxury Retail',
    category: 'Retail & Luxury',
    displayDomain: 'jewellery.skyonitsolutions.com',
    liveUrl: 'https://jewellery.skyonitsolutions.com/',
    sitemapUrl: 'https://jewellery.skyonitsolutions.com/sitemap.xml',
    pageCountLabel: 'Showroom Showcase',
    summary:
      'Editorial heritage showroom website crafted for fine jewellery houses and bridal boutiques, highlighting hallmark trust, curated collections, and private showroom appointment booking.',
    highlights: [
      'High-trust luxury visual hierarchy tailored for bridal and fine jewellery',
      'Collection showcase sections designed for gold, diamond, and heritage pieces',
      'Direct showroom visit and private consultation inquiry pathways',
    ],
    sampleRoutes: [
      { label: 'Showroom Home', url: 'https://jewellery.skyonitsolutions.com/' },
    ],
    techStack: ['Editorial Layout', 'Showroom Booking', 'Mobile First', 'Brand Storytelling'],
    iconPath:
      'M12 3l4.5 6.5L12 21 7.5 9.5 12 3zm0 0h5.5L21 9.5 12 21M12 3H6.5L3 9.5 12 21',
  },
  {
    slug: 'ar-collection-boutique',
    title: 'AR Collection Footwear & Luxury Hub',
    industryBadge: 'Fashion & Retail',
    category: 'Retail & Luxury',
    displayDomain: 'arcollection.skyonitsolutions.com',
    liveUrl: 'https://arcollection.skyonitsolutions.com/',
    pageCountLabel: 'Interactive Catalog',
    summary:
      'Conversion-focused retail storefront for streetwear, imported sneakers, formal loafers, and luxury watches featuring instant UK size filtering and direct WhatsApp booking.',
    highlights: [
      'Interactive product filtering by category and UK footwear sizing',
      'Live video-check request and one-tap WhatsApp order handoff',
      'Social-first lookbook presentation built for Instagram-driven retail traffic',
    ],
    sampleRoutes: [
      { label: 'Boutique Storefront', url: 'https://arcollection.skyonitsolutions.com/' },
    ],
    techStack: ['UK Size Filter', 'WhatsApp Ordering', 'PWA Ready', 'Catalog UI'],
    iconPath:
      'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z',
  },
  {
    slug: 'compass-travel-holidays',
    title: 'Compass & Co. Handcrafted Holidays',
    industryBadge: 'Travel & Tourism',
    category: 'Travel & Logistics',
    displayDomain: 'travel.skyonitsolutions.com',
    liveUrl: 'https://travel.skyonitsolutions.com/',
    sitemapUrl: 'https://travel.skyonitsolutions.com/sitemap.xml',
    pageCountLabel: '9 Indexed Views',
    summary:
      'Curated holiday agency platform featuring deep-linked domestic and international tour packages across Kashmir, Kerala, Rajasthan, Ladakh, Bali, Dubai, Vietnam, and Thailand.',
    highlights: [
      'Deep-linkable itinerary views for 8 domestic and international holiday packages',
      'Destination-first visual presentation engineered for high-intent tour inquiries',
      'Clean package breakdown for dates, inclusions, and custom quote requests',
    ],
    sampleRoutes: [
      { label: 'All Destinations', url: 'https://travel.skyonitsolutions.com/' },
      { label: 'Kashmir Paradise', url: 'https://travel.skyonitsolutions.com/?package=kashmir-paradise' },
      { label: 'Kerala Backwaters', url: 'https://travel.skyonitsolutions.com/?package=kerala-backwaters' },
      { label: 'Rajasthan Royal', url: 'https://travel.skyonitsolutions.com/?package=rajasthan-royal' },
      { label: 'Ladakh Expedition', url: 'https://travel.skyonitsolutions.com/?package=ladakh-expedition' },
      { label: 'Bali Island Bliss', url: 'https://travel.skyonitsolutions.com/?package=bali-island-bliss' },
      { label: 'Dubai Luxury', url: 'https://travel.skyonitsolutions.com/?package=dubai-luxury' },
      { label: 'Vietnam Explorer', url: 'https://travel.skyonitsolutions.com/?package=vietnam-explorer' },
      { label: 'Thailand Krabi & Phuket', url: 'https://travel.skyonitsolutions.com/?package=thailand-krabi-phuket' },
    ],
    techStack: ['Package Deep-Links', 'Itinerary Showcase', 'Lead Capture', 'Responsive Grid'],
    iconPath:
      'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    slug: 'gatiway-logistics',
    title: 'Gatiway Logistics & Packers',
    industryBadge: 'Logistics & B2B Freight',
    category: 'Travel & Logistics',
    displayDomain: 'logistics.skyonitsolutions.com',
    liveUrl: 'https://logistics.skyonitsolutions.com/',
    sitemapUrl: 'https://logistics.skyonitsolutions.com/sitemap.xml',
    pageCountLabel: 'B2B Service Landing',
    summary:
      'High-credibility operations website for pan-India packers, movers, and B2B freight operators, built to capture relocation quotes and commercial transport leads cleanly.',
    highlights: [
      'Clear service separation for household shifting, office moves, and B2B freight',
      'Trust signals, process transparency, and fleet capability positioning',
      'Fast quote-request routing optimized for mobile search and Google Ads traffic',
    ],
    sampleRoutes: [
      { label: 'Logistics Home', url: 'https://logistics.skyonitsolutions.com/' },
    ],
    techStack: ['B2B Lead Funnel', 'Ad Landing Ready', 'Fast Load', 'Service Clarity'],
    iconPath:
      'M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1',
  },
];
