import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

// Add every new public page here so search engines find it. Update lastModified when a page's content changes.
const pages: { path: string; lastModified: string; changeFrequency: 'weekly' | 'monthly' | 'yearly'; priority: number }[] = [
  { path: '/', lastModified: '2026-12-30', changeFrequency: 'weekly', priority: 1 },
  { path: '/journeys/sangla-holi-2027', lastModified: '2026-12-30', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/stories', lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/contact', lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/about', lastModified: '2026-12-30', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/downloads/sangla-holi-2027-trip-guide.pdf', lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(page => ({ url: absoluteUrl(page.path), lastModified: new Date(page.lastModified), changeFrequency: page.changeFrequency, priority: page.priority }));
}
