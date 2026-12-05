import type { NextConfig } from "next";

// GitHub Actions sets GITHUB_ACTIONS=true. When building for GitHub Pages the
// site is served from /Agriculture_website, so every asset and link needs that prefix.
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const repoBase = "/Agriculture_website";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? repoBase : "",
  assetPrefix: isGitHubPages ? repoBase : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: isGitHubPages ? repoBase : "",
  },
  images: {
    // Static export has no image optimizer server, so serve files as-is
    unoptimized: true,
    // Used by next/image quality props across banners and product cards
    qualities: [75, 90, 100],
    remotePatterns: [
      { protocol: "https", hostname: "media.bighaat.com" },
      { protocol: "https", hostname: "www.bighaat.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "img.magnific.com" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
    ],
  },
};

export default nextConfig;
