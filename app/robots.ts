import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Optimised images (/_next/image?url=...) and favicons (/icon1.png?<hash>) carry a query string.
// Google follows the longest matching rule, so these beat "/*?*" below and stay crawlable.
const ALLOW = ["/", "/_next/image", "/favicon.ico", "/icon", "/apple-icon"];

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
        allow: ALLOW,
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
        allow: ALLOW,
        disallow: DISALLOW,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
