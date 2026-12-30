import type { Metadata, Viewport } from 'next';
import './globals.css';
import NavigationLoader from '@/components/NavigationLoader';
import JsonLd, { organizationSchema, websiteSchema } from '@/components/JsonLd';
import { site, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  publisher: site.name,
  category: 'travel',
  formatDetection: { telephone: true, email: true, address: false },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_IN',
    title: site.title,
    description: site.description,
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  // Ownership tokens from Google Search Console and Bing Webmaster Tools (set on the host; see README).
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f3f0e8' }, { media: '(prefers-color-scheme: dark)', color: '#121b16' }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN" data-theme="light" suppressHydrationWarning><body><JsonLd data={[organizationSchema, websiteSchema]} /><NavigationLoader />{children}</body></html>;
}
