import { absoluteUrl, site, SITE_URL } from '@/lib/site';

/** Renders schema.org structured data so search engines understand the business, trips and page hierarchy. */
// One <script> per object: some parsers (browser extensions, older SEO tools) crash on a top-level JSON array.
export default function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <>{(Array.isArray(data) ? data : [data]).map((item, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }} />
  ))}</>;
}

export const ORG_ID = `${SITE_URL}/#organization`;

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': ORG_ID,
  name: site.name,
  alternateName: 'Yun Hi Raahi',
  slogan: site.tagline,
  description: site.description,
  url: SITE_URL,
  logo: absoluteUrl('/assets/images/logo-mark-512.png'),
  image: absoluteUrl(site.ogImage),
  email: site.email,
  telephone: site.phone,
  sameAs: site.sameAs,
  priceRange: '₹₹',
  areaServed: [
    { '@type': 'State', name: 'Himachal Pradesh' },
    { '@type': 'State', name: 'Uttarakhand' },
  ],
  knowsAbout: ['Sangla Valley', 'Kinnaur', 'Kalpa', 'Chitkul', 'Spiti Valley', 'Jibhi', 'Seraj Valley', 'Sissu', 'Harshil', 'Gangotri', 'Niti Valley', 'Lipulekh', 'Himalayan travel'],
  contactPoint: [
    { '@type': 'ContactPoint', telephone: site.phone, contactType: 'customer service', areaServed: 'IN', availableLanguage: ['English', 'Hindi'] },
    { '@type': 'ContactPoint', telephone: site.phoneSecondary, contactType: 'reservations', areaServed: 'IN', availableLanguage: ['English', 'Hindi'] },
  ],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: site.name,
  url: SITE_URL,
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem', position: i + 1, name: item.name, item: absoluteUrl(item.path),
    })),
  };
}
