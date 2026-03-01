import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // ensure both 75 (default) and 90 qualities are allowed so warnings disappear
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 90],
  },
  // experimental performance tweaks
  experimental: {
    optimizeCss: true,
  },
};

export default nextConfig;
