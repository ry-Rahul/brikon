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
  /** Link to the downloadable shade card: a Google Drive file link ("Share → Copy link", shared as "Anyone with the link")
   *  or any direct PDF link. Leave empty until it exists: the download buttons then open the lead form. */
  pdf: string;
  /** The brand has no shade card to download: the download buttons show a short message instead. */
  noShadeCard?: boolean;
  /** Show the "Download shade card" banners between colour families. Default: true. */
  showDownload?: boolean;
  /** Background photo of the top banner. Default: the shade-card fan photo. */
  heroImage?: string;
  /** Alt text for heroImage. Default: describes the shade-card fan photo. */
  heroAlt?: string;
  /** Tailwind gradient classes for the colour wash over the hero photo (keep the left side dark for the white text). Default: navy. */
  heroTint?: string;
};

export const BRANDS: Record<string, ShadeCardPageBrand> = {
  "shadeCard-asianPaints": {
    slug: "shadeCard-asianPaints",
    name: "Asian Paints",
    families: asianPaints as BrandFamily[],
    pdf: "https://drive.google.com/file/d/1YtmygnLdblPJqUujW2nO_FCEnSogb2ni/view?usp=sharing",
  },
  "shadeCard-nerolacPaints": {
    slug: "shadeCard-nerolacPaints",
    name: "Nerolac Paints",
    families: nerolacPaints as BrandFamily[],
    heroImage: "/misc/paintbrushes-white-room.webp",
    heroAlt: "Paintbrushes held up in a freshly painted white room",
    pdf: "",
    noShadeCard: true, // download buttons say there is no Nerolac shade card yet
  },
  "shadeCard-duluxPaints": {
    slug: "shadeCard-duluxPaints",
    name: "Dulux Paints",
    families: duluxPaints as BrandFamily[],
    heroImage: "/misc/green-panelled-bedroom.webp",
    heroAlt: "Bedroom with a pale green panelled wall, a wall clock and a bedside table",
    heroTint: "from-[#7a4f00]/90 via-[#b9860f]/70 to-[#f2c94c]/35", // warm mustard-to-yellow wash
    pdf: "https://drive.google.com/file/d/1gtA3FT8kKAF8odp6UoyH-7rKf10dSep3/view?usp=sharing",
  },
  "shadeCard-nipponPaints": {
    slug: "shadeCard-nipponPaints",
    name: "Nippon Paints",
    families: nipponPaints as BrandFamily[],
    heroTint: "from-[#8f1d24]/90 via-[#c8424a]/70 to-[#f08a8a]/35", // deep red fading to light red
    pdf: "https://drive.google.com/file/d/12zRV6JomZ5rWMmQS0TyJ_UxjW1YuPie7/view?usp=sharing",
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
