/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  serverExternalPackages: ['html5-qrcode'],
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      '@supabase/supabase-js',
      'qrcode.react',
    ],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '**.srmap.edu.in',
      },
      {
        protocol: 'https',
        hostname: 'mscsrmap.xyz',
      },
      {
        protocol: 'https',
        hostname: '**.mscsrmap.xyz',
      },
    ],
  },
  cleanDistDir: true,
  webpack: (config, { dev }) => {
    if (dev) {
      config.devtool = 'eval-cheap-module-source-map';
    }
    config.infrastructureLogging = {
      ...(config.infrastructureLogging || {}),
      level: 'error',
    };
    // unzipper@0.12.5 optionally requires @aws-sdk/client-s3 inside its unused s3_v3 helper.
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      '@aws-sdk/client-s3': false,
    };
    return config;
  },
  async rewrites() {
    return [
      {
        source: '/custom-events/synora',
        destination: '/custom-events/synora/index.html',
      },
      {
        source: '/custom-events/synora-pitstop-01',
        destination: '/custom-events/synora-pitstop-01/index.html',
      },
    ];
  },
  async headers() {
    if (process.env.NODE_ENV !== 'production') {
      // Dev chunk filenames (e.g. not-found.js) are unhashed; never mark them immutable.
      return [
        {
          source: '/_next/static/:path*',
          headers: [
            {
              key: 'Cache-Control',
              value: 'no-store, must-revalidate',
            },
          ],
        },
      ];
    }

    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|ico|woff2)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
