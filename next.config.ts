import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimize for production
  poweredByHeader: false,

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
