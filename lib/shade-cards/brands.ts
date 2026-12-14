// Settings and shade data of each brand shade card. The brand pages
// (/colour-catalogue/shadeCard-*) and the shade pages under them read from here.
// Server only: it loads every brand's shades. The header menu uses lib/shadeCards.ts instead.
import type { BrandFamily, BrandShade } from "@/lib/shadeCards";
import { shadeSlug } from "@/lib/shadeCards";
import asianPaints from "./asian-paints.json";
import nerolacPaints from "./nerolac-paints.json";
import duluxPaints from "./dulux-paints.json";
import nipponPaints from "./nippon-paints.json";

export type ShadeCardPageBrand = {
  slug: string; // URL part: /colour-catalogue/<slug>
  name: string; // "Asian Paints"
  families: BrandFamily[];
  /** Link to the downloadable shade card. Leave empty until it exists: the download buttons then open the lead form. */
  pdf: string;
  /** Show the "Download shade card" banners between colour families. Default: true. */
  showDownload?: boolean;
  /** Background photo of the top banner. Default: the shade-card fan photo. */
  heroImage?: string;
  /** Tailwind gradient classes for the colour wash over the hero photo (keep the left side dark for the white text). Default: navy. */
  heroTint?: string;
};

export const BRANDS: Record<string, ShadeCardPageBrand> = {
  "shadeCard-asianPaints": {
    slug: "shadeCard-asianPaints",
    name: "Asian Paints",
    families: asianPaints as BrandFamily[],
    pdf: "", // link to the downloadable shade card; until then the download buttons open the lead form
  },
  "shadeCard-nerolacPaints": {
    slug: "shadeCard-nerolacPaints",
    name: "Nerolac Paints",
    families: nerolacPaints as BrandFamily[],
    heroImage: "/misc/nerolac.jpg.webp",
    pdf: "",
  },
  "shadeCard-duluxPaints": {
    slug: "shadeCard-duluxPaints",
    name: "Dulux Paints",
    families: duluxPaints as BrandFamily[],
    heroImage: "/misc/dulux-bg.webp",
    heroTint: "from-[#7a4f00]/90 via-[#b9860f]/70 to-[#f2c94c]/35", // warm mustard-to-yellow wash
    pdf: "",
    showDownload: false, // no "Download shade card" banners on this page
  },
  "shadeCard-nipponPaints": {
    slug: "shadeCard-nipponPaints",
    name: "Nippon Paints",
    families: nipponPaints as BrandFamily[],
    heroTint: "from-[#8f1d24]/90 via-[#c8424a]/70 to-[#f08a8a]/35", // deep red fading to light red
    pdf: "",
  },
};

/** Finds a shade by its URL slug (e.g. "snowflake-8332"), with the family it belongs to. */
export function findShade(brand: ShadeCardPageBrand, slug: string): { family: BrandFamily; shade: BrandShade } | undefined {
  for (const family of brand.families) {
    const shade = family.shades.find((s) => shadeSlug(s) === slug);
    if (shade) return { family, shade };
  }
}

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};

/** The shade and the 7 shades of its family closest to it in colour, light to dark: the "shade palette". */
export function palette(family: BrandFamily, shade: BrandShade, size = 8): BrandShade[] {
  const [r, g, b] = rgb(shade.hex);
  // Weighted RGB distance: close enough to "looks similar" for picking neighbours
  const dist = (s: BrandShade) => {
    const [r2, g2, b2] = rgb(s.hex);
    return 2 * (r - r2) ** 2 + 4 * (g - g2) ** 2 + 3 * (b - b2) ** 2;
  };
  const light = (s: BrandShade) => {
    const [r2, g2, b2] = rgb(s.hex);
    return 0.299 * r2 + 0.587 * g2 + 0.114 * b2;
  };
  return [...family.shades]
    .sort((x, y) => dist(x) - dist(y))
    .slice(0, size)
    .sort((x, y) => light(y) - light(x));
}
