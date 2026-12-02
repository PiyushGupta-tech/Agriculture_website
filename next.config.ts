import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "media.bighaat.com" },
      { protocol: "https", hostname: "www.bighaat.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "img.magnific.com" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
    ],
    // Prefer sharper outputs for retina / wide banners
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920, 2048, 2560, 3840],
    imageSizes: [64, 96, 128, 256, 384, 512, 640, 750],
    formats: ["image/webp", "image/avif"],
    minimumCacheTTL: 60 * 60 * 24,
    // Keep banner outputs as sharp as possible
    qualities: [75, 90, 95, 100],
  },
};

export default nextConfig;
