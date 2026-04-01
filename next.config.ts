import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimize for production
  poweredByHeader: false,

  // Security headers
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        {
          key: 'Content-Security-Policy',
          value: [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline' https://js.stripe.com",
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
            "font-src 'self' https://fonts.gstatic.com",
            "img-src 'self' data: blob: https://img.youtube.com https://i.ytimg.com https://lh3.googleusercontent.com https://images.unsplash.com https://*.supabase.co",
            "media-src 'self' blob:",
            "frame-src 'self' https://www.youtube-nocookie.com https://js.stripe.com https://hooks.stripe.com",
            "connect-src 'self' https://*.supabase.co https://api.stripe.com https://js.stripe.com wss://*.supabase.co",
            "worker-src 'self' blob:",
          ].join('; '),
        },
      ],
    },
    // Allow PDF/media files in curriculum to be embedded (iframes same-origin)
    {
      source: '/curriculum/:path*',
      headers: [
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      ],
    },
  ],

  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com', // Google profile pictures
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co', // Supabase storage (if used later)
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com', // YouTube thumbnails (artist avatars)
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // Graffiti backgrounds
      },
    ],
  },

  // Logging
  logging: {
    fetches: {
      fullUrl: process.env.NODE_ENV === 'development',
    },
  },

  // Experimental features for better performance
  experimental: {
    // Enable React Compiler (Next.js 15+)
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
};

export default nextConfig;
