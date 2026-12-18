import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const DISALLOW = [
  "/api/",
  "/admin",
  "/login",
  "/cart",
  "/checkout",
  "/account",
  "/thank-you",
  "/search",
  "/*?*",
];

// Served at /robots.txt: allows search and AI crawlers on public pages, blocks private/query URLs,
// and points to the main sitemap index.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW,
      },
      {
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Bingbot",
          "GPTBot",
          "OAI-SearchBot",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
          "DuckAssistBot",
        ],
        allow: "/",
        disallow: DISALLOW,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
