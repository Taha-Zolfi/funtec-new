/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'standalone',
  skipTrailingSlashRedirect: true,
  // Local destinations keep the internal locale out of the browser and avoid
  // a second HTTP request when standalone normalizes 127.0.0.1 to localhost.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/fa' },
        // Keep the deployed case-sensitive page. The edge can also supply /fa/Contact directly.
        { source: '/Contact', destination: '/fa/Contact' },
        {
          source: '/:section(products|news|blog|about|catalogue|club|login|services|vip-services|about-home|home2)/:rest*',
          destination: '/fa/:section/:rest*',
        },
      ],
    };
  },
  // 2. Image optimization (Clean and functional)
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 3600,
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1200],
    localPatterns: [
      {
        pathname: '/api/upload',
        search: '?*',
      },
      {
        pathname: '/**',
      },
    ],
  },

  // 3. Server performance settings
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,

  // 4. Remote console in production for security and speed
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  productionBrowserSourceMaps: false,

  // 6. Prisma fix for module resolution
  serverExternalPackages: ['@prisma/client'],

  // 5. Proper static asset caching for high load speeds
  async headers() {
    return [
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=3600' }],
      },
      {
        source: '/:path*.webp',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=3600' }],
      },
    ];
  },
};

module.exports = nextConfig;
