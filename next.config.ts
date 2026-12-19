import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    // Medium-hosted blog images (keep in sync with OPTIMIZED_HOSTS in lib/blog.ts)
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn-images-1.medium.com' },
      { protocol: 'https', hostname: 'miro.medium.com' },
    ],
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig
