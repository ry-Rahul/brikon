import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
