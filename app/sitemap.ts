import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { BLOGS } from "@/lib/blogs";
import { CITIES } from "@/lib/cities";
import { CATALOGUE, FAMILIES } from "@/lib/colours";
import { BRANDS } from "@/lib/shade-cards/brands";
import { shadeHref } from "@/lib/shadeCards";

// Served at /sitemap.xml. Built from the same data as the pages, so new blogs,
// colour families and shades are listed automatically.
type Entry = MetadataRoute.Sitemap[number];
const url = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly"): Entry => ({
    url: url(path),
    changeFrequency,
    priority,
  });

  const main: Entry[] = [
    page("/", 1, "weekly"),
    page("/services/brikon-paints-painting-service/interior-paints-and-textures", 0.9),
    page("/services/brikon-paints-painting-service/exterior-paints-and-textures", 0.9),
    page("/services/waterproofing-solutions", 0.9),
    page("/services/wood-solutions", 0.9),
    page("/resources/tools/paint-quotation", 0.8),
    page("/blogs", 0.7, "weekly"),
    page(CATALOGUE, 0.7),
    ...CITIES.map((c) => page(`/${c.slug}`, 0.9)),
  ];

  const blogs: Entry[] = BLOGS.map((b) => ({
    url: url(`/blogs/${b.slug}`),
    lastModified: new Date(b.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const families: Entry[] = FAMILIES.map((f) => page(`${CATALOGUE}/${f.slug}`, 0.5));

  const brands = Object.values(BRANDS);
  const shadeCards: Entry[] = brands.map((b) => page(`/colour-catalogue/${b.slug}`, 0.6));

  // Every shade page of every brand (a shade can sit in two families: list it once)
  const seen = new Set<string>();
  const shades: Entry[] = [];
  for (const b of brands)
    for (const fam of b.families)
      for (const s of fam.shades) {
        const path = shadeHref(b.slug, s);
        if (seen.has(path)) continue;
        seen.add(path);
        shades.push(page(path, 0.3, "yearly"));
      }

  return [...main, ...blogs, ...shadeCards, ...families, ...shades];
}
