import type { Metadata } from 'next';
import { contact } from './contact';

export const SITE_URL = 'https://www.marktaleworld.com';
export const absoluteUrl = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path === '/' ? '' : path}`);

const ORG_ID = `${SITE_URL}/#organization`;
const BRAND = ' | MarkTale';

export const SOCIAL_PROFILES = [
  'https://www.instagram.com/marktaleworld/',
  'https://www.linkedin.com/company/marktaleworld/',
  'https://www.facebook.com/marktaleworld',
  'https://x.com/MarktaleAi',
];

export const FOUNDER = { name: 'Kautilya Kalyan', url: 'https://www.linkedin.com/in/kautilyakalyan/' };

/** Cuts at a word boundary, so search results never show half a word. */
export function clip(text: string, max = 155) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, clean.lastIndexOf(' ', max - 1)).replace(/[\s,;:.–—-]+$/, '')}…`;
}

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
}

/** Title, description, canonical address and share card for one page. */
export function pageMeta({ title, description, path, image, type = 'website' }: PageMetaInput): Metadata {
  const named = title.includes('MarkTale');
  // Google cuts titles near 60 characters; long ones drop the brand suffix instead of the topic.
  const full = named || title.length + BRAND.length > 65 ? title : title + BRAND;
  const url = absoluteUrl(path);
  const images = image ? [{ url: absoluteUrl(image) }] : [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'MarkTale, digital marketing agency in New Delhi and Dubai' }];
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: url },
    openGraph: { title: full, description, url, siteName: 'MarkTale', locale: 'en_IN', type, images },
    twitter: { card: 'summary_large_image', title: full, description, images: images.map((i) => i.url) },
  };
}

type Schema = Record<string, unknown>;

/** Facts for search engines and AI assistants. Only state here what the page itself says. */
export function JsonLd({ data }: { data: Schema | Schema[] }) {
  const graph = Array.isArray(data) ? { '@context': 'https://schema.org', '@graph': data } : { '@context': 'https://schema.org', ...data };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  );
}

export function siteSchema(services: { title: string; slug: string }[]): Schema[] {
  const [india, uae] = contact.offices;
  const office = (id: string, name: string, extra: Schema): Schema => ({
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#${id}`,
    name,
    image: `${SITE_URL}/images/og-image.jpg`,
    url: SITE_URL,
    email: contact.email,
    parentOrganization: { '@id': ORG_ID },
    ...extra,
  });

  return [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'MarkTale',
      legalName: 'MarkTale World Private Limited',
      alternateName: 'MarkTale World',
      slogan: 'Turning your tale into sales',
      description:
        'MarkTale is a full-service digital marketing, branding, web and app development agency with offices in New Delhi, India and Dubai, UAE.',
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo-square.png`,
      image: `${SITE_URL}/images/og-image.jpg`,
      email: contact.email,
      telephone: india.phone,
      founder: { '@type': 'Person', name: FOUNDER.name, jobTitle: 'Founder and CEO', sameAs: [FOUNDER.url] },
      sameAs: SOCIAL_PROFILES,
      areaServed: ['India', 'United Arab Emirates', 'Canada', 'United States', 'United Kingdom'].map((name) => ({
        '@type': 'Country',
        name,
      })),
      location: [{ '@id': `${SITE_URL}/#delhi` }, { '@id': `${SITE_URL}/#dubai` }],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, url: `${SITE_URL}/services/${s.slug}` },
        })),
      },
    },
    office('delhi', 'MarkTale, New Delhi', {
      telephone: india.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Chattarpur',
        addressLocality: 'New Delhi',
        addressRegion: 'Delhi',
        postalCode: '110074',
        addressCountry: 'IN',
      },
      areaServed: ['New Delhi', 'Delhi NCR', 'Gurugram', 'Noida'],
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    }),
    office('dubai', 'MarkTale, Dubai', {
      url: `${SITE_URL}/digital-marketing-agency-dubai`,
      telephone: uae.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Discovery Gardens',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      areaServed: ['Dubai', 'United Arab Emirates'],
    }),
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'MarkTale',
      publisher: { '@id': ORG_ID },
      inLanguage: 'en',
    },
  ];
}

export const organizationRef = { '@id': ORG_ID };

export const breadcrumbs = (trail: [name: string, path: string][]): Schema => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'] as [string, string], ...trail].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absoluteUrl(path),
  })),
});

export const faqSchema = (items: { question: string; answer: string }[]): Schema => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
});
