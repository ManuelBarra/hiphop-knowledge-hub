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
