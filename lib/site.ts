import type { Metadata } from 'next';

/**
 * One source of truth for SEO: canonical URLs, sitemap, structured data and social previews all read from here.
 * Set NEXT_PUBLIC_SITE_URL on the host if the live domain is not https://yunhiraahi.com (no trailing slash).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://yunhiraahi.com').replace(/\/+$/, '');

export const site = {
  name: 'YunHiRaahi',
  tagline: 'Safar Jaari Hai',
  title: 'YunHiRaahi | Himalayan Group Tours in Himachal & Uttarakhand',
  description:
    'Small-group Himalayan trips to Sangla, Kalpa & Chitkul in Kinnaur, Spiti, Jibhi and Uttarakhand. Local culture, thoughtful comfort, departures from Chandigarh.',
  email: 'yunhiraahi@gmail.com',
  phone: '+91-85955-77908',
  phoneSecondary: '+91-99155-22788',
  ogImage: '/og/yunhiraahi-og.jpg',
  sameAs: ['https://instagram.com/yunhiraahi', 'https://youtube.com/@yunhiraahi'],
  keywords: [
    'Sangla tour', 'Sangla Holi', 'Kinnaur tour package', 'Kalpa trip', 'Chitkul trip', 'Sangla Valley',
    'Himachal tour package', 'Himachal Pradesh travel', 'Spiti Valley trip', 'Jibhi trip', 'Uttarakhand tour',
    'Harshil trip', 'Himalayan tours', 'mountain trips', 'small group tours India', 'trips from Chandigarh',
    'group trips Himachal', 'offbeat Himachal', 'YunHiRaahi',
  ],
} as const;

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

/**
 * Per-page metadata with its own canonical URL and social preview.
 * Next.js replaces (does not merge) openGraph per page, so every page must go through this helper.
 */
export function pageMetadata({ title, description, path, absoluteTitle = false, keywords = [] }: {
  title: string; description: string; path: string; absoluteTitle?: boolean; keywords?: string[];
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  // The share image comes from the route's opengraph-image.tsx / twitter-image.tsx (see lib/og.tsx).
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...keywords, ...site.keywords],
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: site.name, locale: 'en_IN', url: path, title: fullTitle, description },
    twitter: { card: 'summary_large_image', title: fullTitle, description },
  };
}
