/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  images: {
    // Serve modern formats: AVIF (smallest) first, WebP as fallback; originals are never sent to visitors.
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1280, 1600, 1920, 2048],
    imageSizes: [96, 128, 256, 384],
    // Keep optimized photos cached for 30 days so repeat visits and other visitors get them instantly.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    const longCache = [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }];
    return [
      { source: '/assets/:path*', headers: longCache },
      { source: '/og/:path*', headers: longCache },
      { source: '/downloads/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
    ];
  },
};
export default nextConfig;
