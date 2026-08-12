import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Remove X-Powered-By header (security: don't advertise tech stack)
  poweredByHeader: false,

  // Enable gzip/brotli compression
  compress: true,

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400, // 24 hours
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  // Tree-shake large icon/animation packages
  // Note: lucide-react is already optimized by default in Next.js 16,
  // but listing it explicitly here is harmless and documents intent.
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
};

export default nextConfig;
