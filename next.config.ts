import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    // AVIF first (smallest), WebP fallback; browsers pick the best they support.
    formats: ["image/avif", "image/webp"],
  },
  partialPrefetching: true,
  async redirects() {
    return [
      // Old WordPress pages on this domain (before Dec 2026), still in Google's results.
      { source: "/services", destination: "/en/our-work", permanent: true },
      { source: "/home-2", destination: "/en", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
