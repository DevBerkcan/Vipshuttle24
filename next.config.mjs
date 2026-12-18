/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'vipshuttle24.de',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },

  // Security & SEO headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      // Long-term caching for static assets (images, fonts)
      {
        source: '/(.+\\.webp|.+\\.png|.+\\.jpg|.+\\.jpeg|.+\\.ico|.+\\.svg)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // Video: byte-range + correct MIME + caching (fixes Vercel streaming)
      {
        source: '/:path*.mp4',
        headers: [
          {
            key: 'Accept-Ranges',
            value: 'bytes',
          },
          {
            key: 'Content-Type',
            value: 'video/mp4',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000',
          },
        ],
      },
      {
        source: '/:path*.webm',
        headers: [
          {
            key: 'Accept-Ranges',
            value: 'bytes',
          },
          {
            key: 'Content-Type',
            value: 'video/webm',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000',
          },
        ],
      },
    ];
  },

  // Canonical domain is vipshuttle24.de — permanently redirect all other hostnames to it.
  // (If a domain is set up as a redirect in the Vercel dashboard, that setting takes
  // precedence: set it to "308 Permanent Redirect" there.)
  async redirects() {
    return ['www.vipshuttle24.de', 'vipshuttle-24.de', 'www.vipshuttle-24.de'].map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host }],
      destination: 'https://vipshuttle24.de/:path*',
      permanent: true,
    }));
  },
};

export default nextConfig;
