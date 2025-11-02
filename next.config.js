/** @type {import('next').NextConfig} */
const nextConfig = {
  // App directory is now stable in Next.js 16
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    domains: [], // Add external domains here if needed
    unoptimized: false, // Set to true for debugging if needed
  },
}

module.exports = nextConfig