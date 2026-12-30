import { absoluteUrl } from '@/lib/site';

// Served at /sitemap.xml; robots.txt points search engines here.
// Add every new public page below, and set lastModified to the day its content last changed.
// `images` lists each page's main photos so they can appear in Google Images (only the URL is needed; Google ignores captions).
// Next.js 14's built-in sitemap.ts cannot output image entries, which is why this is a route handler.
export const dynamic = 'force-static';

type Entry = { path: string; lastModified: string; changeFrequency: 'weekly' | 'monthly' | 'yearly'; priority: number; images?: string[] };

const img = (file: string) => `/assets/images/${file}`;

const pages: Entry[] = [
  {
    path: '/',
    lastModified: '2026-12-30',
    changeFrequency: 'weekly',
    priority: 1,
    images: [
      img('hero-banner-sangla.jpg'),
      img('sangla-2027/sangla-holi-street-2018.jpg'),
      img('56624F91-EEA8-41CC-B76B-2B088B6CB73A_4_5005_c.jpeg'),
      img('E0C4E725-245B-47F3-AA44-5EE7898CB842_1_105_c.jpeg'),
      img('09D626BA-34A2-4CEC-852F-607F41A29F91_1_105_c.jpeg'),
      img('sunset-mountain-pause.jpg'),
    ],
  },
  {
    path: '/journeys/sangla-holi-2027',
    lastModified: '2026-12-30',
    changeFrequency: 'weekly',
    priority: 0.9,
    images: [
      img('sangla-2027/sangla-holi-ai-illustration.jpg'),
      img('sangla-2027/sangla-holi-street-2018.jpg'),
      img('sangla-2027/sangla-holi-dance-2018.jpg'),
      img('sangla-2027/morning-cloudbreak.jpg'),
      img('sangla-2027/clouds-over-the-valley.jpg'),
      img('sangla-2027/snowy-peak-and-village.jpg'),
      img('sangla-2027/orchard-beneath-the-peaks.jpg'),
      img('sangla-2027/apple-orchard.jpg'),
      img('sangla-2027/apples-on-the-tree.jpg'),
      img('sangla-2027/picking-an-apple.jpg'),
      img('sangla-2027/balcony-and-mountain-view.jpg'),
      img('sangla-2027/roadside-transfer-stop.jpg'),
    ],
  },
  {
    path: '/stories',
    lastModified: '2026-12-30',
    changeFrequency: 'monthly',
    priority: 0.7,
    images: [
      img('8155E6E2-C455-43C2-8CD1-B03C8BB97084_1_105_c.jpeg'),
      img('0882A142-0ADE-4A2B-BF56-FBD6EB949DF3_1_105_c.jpeg'),
      img('jibhi-june-2026/4E75C47B-D14F-46F2-992B-762F46FAA695_1_105_c.jpeg'),
      img('jibhi-june-2026/647ED9A9-61D2-42E0-9251-2644ADC834A4_1_105_c.jpeg'),
      img('niti-may-2025/AB911223-C5B3-4E6F-80FF-F4E6BCE145A0_1_105_c.jpeg'),
    ],
  },
  {
    path: '/contact',
    lastModified: '2026-12-30',
    changeFrequency: 'monthly',
    priority: 0.6,
    images: [img('10B2EE33-B6DD-4C0A-820D-E50B5EE887D3_1_105_c.jpeg')],
  },
  {
    path: '/about',
    lastModified: '2026-12-30',
    changeFrequency: 'yearly',
    priority: 0.5,
    images: [
      img('sunset-mountain-pause.jpg'),
      img('DEF99F55-0AC0-4AE8-B5E7-A3327D8C586E_1_105_c.jpeg'),
      img('FF0C4859-E82D-4AD5-88EC-0F7C8F1C500D_1_105_c.jpeg'),
      img('F433115F-8E06-41D3-82D1-A8A89B6FAFF7_1_105_c.jpeg'),
    ],
  },
  { path: '/downloads/sangla-holi-2027-trip-guide.pdf', lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.4 },
];

const xml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export function GET() {
  const urls = pages
    .map(page => {
      const images = (page.images ?? []).map(src => `\n    <image:image><image:loc>${xml(absoluteUrl(src))}</image:loc></image:image>`).join('');
      return `  <url>
    <loc>${xml(absoluteUrl(page.path))}</loc>
    <lastmod>${page.lastModified}</lastmod>
    <changefreq>${page.changeFrequency}</changefreq>
    <priority>${page.priority}</priority>${images}
  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
