import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { SITE_URL } from '@/lib/site';

/**
 * Branded 1200×630 social card (WhatsApp, Facebook, LinkedIn, X, Slack…) rendered at build time.
 * Each route's opengraph-image.tsx calls socialCard() with its own photo, title and description.
 * Fonts: Source Serif 4 and Nunito Sans (SIL Open Font License, see lib/og-fonts/).
 */
export const ogSize = { width: 1200, height: 630 };
// JPEG, not PNG: photo cards as PNG are ~1 MB, and WhatsApp drops previews above roughly 300 KB.
export const ogContentType = 'image/jpeg';

const root = process.cwd();
const file = (p: string) => readFile(path.join(root, p));
const dataUri = async (publicPath: string, mime: string) => `data:${mime};base64,${(await file(path.join('public', publicPath))).toString('base64')}`;

async function fonts() {
  const [serif, sans, sansBold, sansExt, sansExtBold] = await Promise.all([
    file('lib/og-fonts/source-serif-4-latin-400-normal.woff'),
    file('lib/og-fonts/nunito-sans-latin-400-normal.woff'),
    file('lib/og-fonts/nunito-sans-latin-700-normal.woff'),
    file('lib/og-fonts/nunito-sans-latin-ext-400-normal.woff'), // ₹ and other extended glyphs
    file('lib/og-fonts/nunito-sans-latin-ext-700-normal.woff'),
  ]);
  return [
    { name: 'Serif', data: serif, weight: 400 as const, style: 'normal' as const },
    { name: 'Sans', data: sans, weight: 400 as const, style: 'normal' as const },
    { name: 'Sans', data: sansBold, weight: 700 as const, style: 'normal' as const },
    { name: 'SansExt', data: sansExt, weight: 400 as const, style: 'normal' as const },
    { name: 'SansExt', data: sansExtBold, weight: 700 as const, style: 'normal' as const },
  ];
}

const SAFFRON = '#dfa04e';
const sans = 'Sans, SansExt';

export async function socialCard({ title, description, eyebrow, image, badge }: {
  title: string; description: string; eyebrow: string; image: string; badge?: string;
}) {
  const [photo, logo, fontList] = await Promise.all([dataUri(image, 'image/jpeg'), dataUri('/assets/images/logo-mark-512.png', 'image/png'), fonts()]);
  const host = new URL(SITE_URL).host;

  const png = await new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#17211b', fontFamily: sans }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={photo} width={1200} height={630} style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, objectFit: 'cover' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex', backgroundImage: 'linear-gradient(90deg, rgba(12,22,18,0.94) 0%, rgba(12,22,18,0.78) 48%, rgba(12,22,18,0.18) 100%)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '54px 72px 52px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={logo} width={74} height={74} style={{ borderRadius: 37 }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: 'Serif', fontSize: 34, color: '#fff' }}>YunHiRaahi</span>
              <span style={{ fontSize: 13, letterSpacing: 4, color: SAFFRON, fontWeight: 700 }}>SAFAR JAARI HAI</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 760 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22 }}>
              <div style={{ width: 46, height: 2, background: SAFFRON, display: 'flex' }} />
              <span style={{ fontSize: 18, letterSpacing: 4, fontWeight: 700, color: 'rgba(255,255,255,0.85)' }}>{eyebrow}</span>
            </div>
            {/* Use \n in a title to control where it breaks. */}
            <div style={{ fontFamily: 'Serif', fontSize: Math.max(...title.split('\n').map(l => l.length)) > 24 ? 64 : 76, lineHeight: 1.06, color: '#fff', display: 'flex', flexDirection: 'column' }}>
              {title.split('\n').map(line => <span key={line}>{line}</span>)}
            </div>
            <div style={{ marginTop: 22, fontSize: 27, lineHeight: 1.45, color: 'rgba(255,255,255,0.84)', display: 'flex', maxWidth: 700 }}>{description}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            {badge ? <div style={{ display: 'flex', background: SAFFRON, color: '#17211b', fontSize: 22, fontWeight: 700, padding: '12px 22px' }}>{badge}</div> : null}
            <span style={{ fontSize: 22, color: 'rgba(255,255,255,0.75)', letterSpacing: 1 }}>{host}</span>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: fontList },
  ).arrayBuffer();
  const jpeg = await sharp(Buffer.from(png)).jpeg({ quality: 80, mozjpeg: true, progressive: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': ogContentType } });
}
