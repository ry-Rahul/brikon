import fs from "node:fs";
import path from "node:path";
import { BLOGS } from "@/lib/blogs";
import { CITIES } from "@/lib/cities";
import { CATALOGUE, FAMILIES } from "@/lib/colours";
import { BRANDS } from "@/lib/shade-cards/brands";
import { FACILITIES_PATH, FACILITY_GROUPS, type PlaceGroup } from "@/lib/facilities";
import { HOTEL_GROUPS, HOTELS_PATH } from "@/lib/hotels";
import { HOSPITAL_GROUPS, HOSPITALS_PATH } from "@/lib/hospitals";
import { PRIVACY_PATH, TERMS_PATH } from "@/lib/legal";
import { OFFICE_GROUPS, OFFICES_PATH } from "@/lib/offices";
import { SOCIETIES, SOCIETIES_PATH } from "@/lib/societies";
import { SITE_URL } from "@/lib/site";
import { listIndexable } from "@/lib/indexing";
import { WOOD_TYPES, woodTypeHref } from "@/components/wood/finishes";

export const SITEMAP_XML_NS = "http://www.sitemaps.org/schemas/sitemap/0.9";
export const SITEMAP_IMAGE_NS = "http://www.google.com/schemas/sitemap-image/1.1";
export const MAX_URLS_PER_SITEMAP = 50_000;
export const MAX_BYTES_PER_SITEMAP = 50 * 1024 * 1024;

export type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

export type SitemapImage = {
  loc: string;
  title?: string;
};

export type SitemapUrlEntry = {
  loc: string;
  lastmod: string;
  changefreq?: ChangeFreq;
  priority?: number;
  images?: SitemapImage[];
};

export type SitemapSectionDef = {
  key: string;
  getEntries: () => SitemapUrlEntry[];
};

const ROOT = process.cwd();
const BRAND_JSON_FILE: Record<string, string> = {
  "shadeCard-asianPaints": "lib/shade-cards/asian-paints.json",
  "shadeCard-nerolacPaints": "lib/shade-cards/nerolac-paints.json",
  "shadeCard-duluxPaints": "lib/shade-cards/dulux-paints.json",
  "shadeCard-nipponPaints": "lib/shade-cards/nippon-paints.json",
};

function formatDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function maxFileLastMod(...relativePaths: string[]): string {
  let latestMs = 0;
  for (const rel of relativePaths) {
    if (!rel) continue;
    try {
      const stat = fs.statSync(path.join(/*turbopackIgnore: true*/ ROOT, rel));
      if (stat.mtimeMs > latestMs) latestMs = stat.mtimeMs;
    } catch {
      // Ignore missing optional files
    }
  }
  return formatDate(latestMs > 0 ? new Date(latestMs) : new Date(0));
}

function normalizeDate(value: string | Date): string {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? maxFileLastMod("package.json") : formatDate(parsed);
}

/** Canonicalizes a route path onto SITE_URL with no trailing slash (except root) and no query/hash. */
export function canonicalUrl(routePath: string): string {
  const cleanPath = routePath.split(/[?#]/)[0].replace(/\/+$/, "");
  return `${SITE_URL}${cleanPath === "" || cleanPath === "/" ? "" : cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`}`;
}

function absoluteAssetUrl(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  return `${SITE_URL}${assetPath.startsWith("/") ? assetPath : `/${assetPath}`}`;
}

function normalizeImages(images?: SitemapImage[]): SitemapImage[] | undefined {
  if (!images || images.length === 0) return undefined;
  const seen = new Set<string>();
  const out: SitemapImage[] = [];
  for (const img of images) {
    if (!img.loc) continue;
    const loc = absoluteAssetUrl(img.loc);
    if (seen.has(loc)) continue;
    seen.add(loc);
    out.push({ loc, title: img.title });
  }
  return out.length > 0 ? out : undefined;
}

function entry(
  routePath: string,
  lastmod: string,
  priority?: number,
  changefreq: ChangeFreq = "monthly",
  images?: SitemapImage[]
): SitemapUrlEntry {
  return {
    loc: canonicalUrl(routePath),
    lastmod: normalizeDate(lastmod),
    changefreq,
    priority,
    images: normalizeImages(images),
  };
}

/** One entry per place page under "We Serve" (hotels, offices, hospitals, warehouses) */
function placeEntries(groups: PlaceGroup[], ...files: string[]): SitemapUrlEntry[] {
  const lastmod = maxFileLastMod(...files, "components/serve/PlaceDetailPage.tsx", "components/serve/kinds.ts");
  // Only places marked `index: true` (see lib/indexing.ts): the rest are noindex and stay out of the sitemap
  return groups.flatMap((g) => g.items).filter((p) => p.index === true).map((p) => entry(p.href, lastmod, 0.6));
}

/** Deduplicates URL entries by canonical <loc>, preserving first occurrence. */
function dedupeEntries(entries: SitemapUrlEntry[]): SitemapUrlEntry[] {
  const seen = new Set<string>();
  const unique: SitemapUrlEntry[] = [];
  for (const item of entries) {
    if (seen.has(item.loc)) continue;
    seen.add(item.loc);
    unique.push(item);
  }
  return unique;
}

/**
 * Central registry of child sitemaps.
 * To add a new section later:
 * 1) Append an entry here with its key and entry generator.
 * 2) Create `app/sitemap-<key>.xml/route.ts` calling `serveSectionSitemap("<key>")`.
 */
export const SITEMAP_SECTIONS: SitemapSectionDef[] = [
  {
    key: "pages",
    getEntries: () =>
      dedupeEntries([
        entry("/", maxFileLastMod("app/page.tsx", "components/HeroVideo.tsx", "components/Products.tsx"), 1.0, "weekly", [
          { loc: "/opengraph-image.jpg", title: "Brikon Home Painting - Wall Painting Services in Noida & NCR" },
          { loc: "/services/interior-painting.webp", title: "Interior Wall Painting Services" },
          { loc: "/services/exterior-painting.webp", title: "Exterior House Painting Services" },
          { loc: "/services/waterproofing-services.webp", title: "Waterproofing Solutions" },
          { loc: "/services/wood-solutions.webp", title: "Wood Polish & Finishing Services" },
        ]),
        entry(
          "/resources/tools/paint-quotation",
          maxFileLastMod("app/resources/tools/paint-quotation/page.tsx", "components/QuotationTool.tsx", "lib/pricing.ts"),
          0.85,
          "monthly",
          [
            { loc: "/services/painting-quotation-calculator.png", title: "Wall Painting Cost Calculator" },
            { loc: "/misc/paint-quotation-calculator-banner.webp", title: "Paint Quotation Estimator" },
          ]
        ),
        entry(TERMS_PATH, maxFileLastMod("app/terms-and-conditions/page.tsx", "lib/legal.ts"), 0.3, "yearly"),
        entry(PRIVACY_PATH, maxFileLastMod("app/privacy-policy/page.tsx", "lib/legal.ts"), 0.3, "yearly"),
      ]),
  },
  {
    key: "services",
    getEntries: () =>
      dedupeEntries([
        entry(
          "/services/brikon-paints-painting-service/interior-paints-and-textures",
          maxFileLastMod(
            "app/services/brikon-paints-painting-service/interior-paints-and-textures/page.tsx",
            "components/painting/interior.ts",
            "components/painting/PaintingServicePage.tsx"
          ),
          0.95,
          "monthly",
          [
            { loc: "/services/interior-painting.webp", title: "Interior Wall Painting Services" },
            { loc: "/services/before-after.webp", title: "Interior Wall Painting Before and After" },
          ]
        ),
        entry(
          "/services/brikon-paints-painting-service/exterior-paints-and-textures",
          maxFileLastMod(
            "app/services/brikon-paints-painting-service/exterior-paints-and-textures/page.tsx",
            "components/painting/exterior.ts",
            "components/painting/PaintingServicePage.tsx"
          ),
          0.95,
          "monthly",
          [
            { loc: "/services/exterior-painting.webp", title: "Exterior House Painting Services" },
            { loc: "/services/exterior-painting-before-after.webp", title: "Exterior Wall Painting Before and After" },
          ]
        ),
        entry(
          "/services/waterproofing-solutions",
          maxFileLastMod(
            "app/services/waterproofing-solutions/page.tsx",
            "components/waterproofing/content.ts",
            "components/waterproofing/problems.ts"
          ),
          0.95,
          "monthly",
          [
            { loc: "/services/waterproofing-services.webp", title: "Waterproofing Services in Noida & NCR" },
            { loc: "/waterproof/home-cutaway-waterproofing.jpg", title: "Terrace, Roof and Wall Waterproofing" },
          ]
        ),
        entry(
          "/services/wood-solutions",
          maxFileLastMod(
            "app/services/wood-solutions/page.tsx",
            "components/wood/content.ts",
            "components/wood/finishes.ts"
          ),
          0.95,
          "monthly",
          [
            { loc: "/services/wood-solutions.webp", title: "Wood Polish & Finishing Services" },
            { loc: "/wood/banner-range.webp", title: "Wood Finish Range" },
          ]
        ),
        // "We Serve" directory list pages, only when indexable (see lib/indexing.ts)
        ...[
          entry(FACILITIES_PATH, maxFileLastMod("app/noida-warehouses-cold-storage/page.tsx", "lib/facilities.ts"), 0.85),
          entry(HOTELS_PATH, maxFileLastMod("app/noida-hotels/page.tsx", "lib/hotels.ts"), 0.85),
          entry(OFFICES_PATH, maxFileLastMod("app/noida-corporate-offices/page.tsx", "lib/offices.ts"), 0.85),
          entry(HOSPITALS_PATH, maxFileLastMod("app/noida-hospitals/page.tsx", "lib/hospitals.ts"), 0.85),
        ].filter((e) => listIndexable(e.loc.replace(SITE_URL, ""))),
        entry(SOCIETIES_PATH, maxFileLastMod("app/noida-societies/page.tsx", "lib/societies.ts"), 0.85),
        ...SOCIETIES.map((s) => entry(s.href!, maxFileLastMod("app/noida-societies/[slug]/page.tsx", "lib/societies.ts"), 0.7)),
        ...placeEntries(FACILITY_GROUPS, "app/noida-warehouses-cold-storage/[slug]/page.tsx", "lib/facilities.ts"),
        ...placeEntries(HOTEL_GROUPS, "app/noida-hotels/[slug]/page.tsx", "lib/hotels.ts"),
        ...placeEntries(OFFICE_GROUPS, "app/noida-corporate-offices/[slug]/page.tsx", "lib/offices.ts"),
        ...placeEntries(HOSPITAL_GROUPS, "app/noida-hospitals/[slug]/page.tsx", "lib/hospitals.ts"),
        ...WOOD_TYPES.map((t) =>
          entry(
            woodTypeHref(t.slug),
            maxFileLastMod("app/services/wood-solutions/[type]/page.tsx", "components/wood/finishes.ts"),
            0.85,
            "monthly",
            [{ loc: t.img.src, title: t.h1 }]
          )
        ),
      ]),
  },
  {
    key: "locations",
    getEntries: () => {
      const lastmod = maxFileLastMod("app/[city]/page.tsx", "lib/cities.ts");
      return dedupeEntries(
        CITIES.map((c) =>
          entry(`/${c.slug}`, lastmod, 0.95, "monthly", [
            { loc: "/services/interior-painting.webp", title: `Wall Painting Services in ${c.name}` },
            { loc: "/services/exterior-painting.webp", title: `Exterior House Painting in ${c.name}` },
          ])
        )
      );
    },
  },
  {
    key: "blogs",
    getEntries: () => {
      // Each article's own last-modified date (its `updated` date, else its publish date)
      const sortedDates = [...BLOGS].map((b) => b.updated ?? b.date).sort();
      const latestBlogDate = sortedDates[sortedDates.length - 1] ?? maxFileLastMod("app/blogs/page.tsx", "lib/blogs.ts");
      return dedupeEntries([
        entry("/blogs", latestBlogDate, 0.8, "weekly"),
        ...BLOGS.map((b) => {
          const images: SitemapImage[] = [{ loc: b.cover.src, title: b.title }];
          for (const sec of b.sections) {
            if (sec.image?.src) images.push({ loc: sec.image.src, title: sec.heading });
          }
          return entry(`/blogs/${b.slug}`, b.updated ?? b.date, 0.8, "yearly", images);
        }),
      ]);
    },
  },
  {
    key: "categories",
    getEntries: () => {
      const catalogueLastMod = maxFileLastMod("app/colour-catalogue/page.tsx", "lib/colours.ts");
      const familyLastMod = maxFileLastMod("app/colour-catalogue/[family]/page.tsx", "lib/colours.ts", "lib/colours.json");
      return dedupeEntries([
        entry(CATALOGUE, catalogueLastMod, 0.9, "weekly", [
          { loc: "/misc/colour-swatch-fan-in-hands.webp", title: "Brikon Wall Paint Colour Catalogue" },
          { loc: "/misc/shade-card-fan.webp", title: "Paint Shade Cards" },
        ]),
        ...FAMILIES.map((f) => entry(`${CATALOGUE}/${f.slug}`, familyLastMod, 0.75, "monthly")),
        // Single shade pages (/colour-catalogue/shadeCard-*/[shade]) are intentionally omitted because they are noindex.
        ...Object.values(BRANDS).map((b) =>
          entry(
            `/colour-catalogue/${b.slug}`,
            maxFileLastMod(
              `app/colour-catalogue/${b.slug}/page.tsx`,
              "components/shadecard/ShadeCardPage.tsx",
              "lib/shade-cards/brands.ts",
              BRAND_JSON_FILE[b.slug] ?? ""
            ),
            0.85,
            "monthly",
            [{ loc: b.heroImage ?? "/misc/shade-card-fan.webp", title: `${b.name} Shade Card` }]
          )
        ),
      ]);
    },
  },
];

export function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function serializeUrlNode(item: SitemapUrlEntry): string {
  const lines = [
    "  <url>",
    `    <loc>${escapeXml(item.loc)}</loc>`,
    `    <lastmod>${escapeXml(item.lastmod)}</lastmod>`,
  ];
  if (item.changefreq) lines.push(`    <changefreq>${item.changefreq}</changefreq>`);
  if (item.priority !== undefined) lines.push(`    <priority>${item.priority}</priority>`);
  if (item.images) {
    for (const img of item.images) {
      lines.push("    <image:image>");
      lines.push(`      <image:loc>${escapeXml(img.loc)}</image:loc>`);
      if (img.title) lines.push(`      <image:title>${escapeXml(img.title)}</image:title>`);
      lines.push("    </image:image>");
    }
  }
  lines.push("  </url>");
  return `${lines.join("\n")}\n`;
}

function urlsetHeader(includeImageNs: boolean): string {
  const imageAttr = includeImageNs ? ` xmlns:image="${SITEMAP_IMAGE_NS}"` : "";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n<urlset xmlns="${SITEMAP_XML_NS}"${imageAttr}>\n`;
}

const URLSET_FOOTER = "</urlset>\n";
const MAX_URLSET_HEADER_BYTES = Buffer.byteLength(urlsetHeader(true) + URLSET_FOOTER, "utf8");

/**
 * Splits entries into chunks respecting both the 50,000-URL limit and 50 MB uncompressed XML byte limit.
 */
export function chunkSitemapEntries(
  entries: SitemapUrlEntry[],
  maxUrls = MAX_URLS_PER_SITEMAP,
  maxBytes = MAX_BYTES_PER_SITEMAP
): SitemapUrlEntry[][] {
  if (entries.length === 0) return [];
  const chunks: SitemapUrlEntry[][] = [];
  let current: SitemapUrlEntry[] = [];
  let currentBytes = MAX_URLSET_HEADER_BYTES;

  for (const item of entries) {
    const nodeBytes = Buffer.byteLength(serializeUrlNode(item), "utf8");
    const exceedsCount = current.length >= maxUrls;
    const exceedsSize = current.length > 0 && currentBytes + nodeBytes > maxBytes;
    if (exceedsCount || exceedsSize) {
      chunks.push(current);
      current = [];
      currentBytes = MAX_URLSET_HEADER_BYTES;
    }
    current.push(item);
    currentBytes += nodeBytes;
  }

  if (current.length > 0) chunks.push(current);
  return chunks;
}

export function renderUrlsetXml(entries: SitemapUrlEntry[]): string {
  const hasImages = entries.some((e) => e.images && e.images.length > 0);
  const body = entries.map(serializeUrlNode).join("");
  return `${urlsetHeader(hasImages)}${body}${URLSET_FOOTER}`;
}

export function getSectionChunks(sectionKey: string): SitemapUrlEntry[][] | null {
  const section = SITEMAP_SECTIONS.find((s) => s.key === sectionKey);
  if (!section) return null;
  return chunkSitemapEntries(section.getEntries());
}

export function renderSitemapIndexXml(): string {
  const items: { loc: string; lastmod: string }[] = [];

  for (const section of SITEMAP_SECTIONS) {
    const chunks = chunkSitemapEntries(section.getEntries());
    if (chunks.length === 0) continue;

    if (chunks.length === 1) {
      const latest = chunks[0].reduce((max, e) => (e.lastmod > max ? e.lastmod : max), chunks[0][0].lastmod);
      items.push({ loc: `${SITE_URL}/sitemap-${section.key}.xml`, lastmod: latest });
    } else {
      chunks.forEach((chunk, index) => {
        const latest = chunk.reduce((max, e) => (e.lastmod > max ? e.lastmod : max), chunk[0].lastmod);
        items.push({ loc: `${SITE_URL}/sitemap-${section.key}-${index + 1}.xml`, lastmod: latest });
      });
    }
  }

  const body = items
    .map(
      (item) =>
        `  <sitemap>\n    <loc>${escapeXml(item.loc)}</loc>\n    <lastmod>${escapeXml(item.lastmod)}</lastmod>\n  </sitemap>\n`
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n<sitemapindex xmlns="${SITEMAP_XML_NS}">\n${body}</sitemapindex>\n`;
}

export function xmlResponse(xml: string): Response {
  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}

export function serveSectionSitemap(sectionKey: string, part?: number): Response {
  const chunks = getSectionChunks(sectionKey);
  if (!chunks || chunks.length === 0) {
    return new Response("Sitemap not found", { status: 404 });
  }

  if (part === undefined) {
    // When unsplit (1 chunk), serve directly; if split, part 1 is served here as a safe fallback.
    return xmlResponse(renderUrlsetXml(chunks[0]));
  }

  if (!Number.isInteger(part) || part < 1 || part > chunks.length) {
    return new Response("Sitemap part not found", { status: 404 });
  }

  return xmlResponse(renderUrlsetXml(chunks[part - 1]));
}
