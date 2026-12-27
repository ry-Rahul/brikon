import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF is about 20% smaller than WebP; browsers without AVIF get WebP
    formats: ["image/avif", "image/webp"],
    // Serve every image at quality 60 (the default 75 is noticeably bigger and looks the same)
    qualities: [60],
    // Keep resized images cached for 7 days (default is 4 hours). Not longer, because
    // image file names are not hashed, so a replaced image must refresh in reasonable time.
    minimumCacheTTL: 604800,
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/sitemap-:section([a-z-]+)-:part(\\d+).xml",
        destination: "/sitemap-parts/:section/:part",
      },
    ];
  },
};

export default nextConfig;
