// Brand shade cards (Asian Paints, Nerolac, ...) for the header menu.
// Kept free of shade data so the header (on every page) stays small: each
// /colour-catalogue/shadeCard-* page imports its own JSON from lib/shade-cards/.
// Shade data is extracted from a saved shade-card page with scripts/extract-shade-card.py.

export type BrandShade = { name: string; code: string; hex: string };
export type BrandFamily = { slug: string; name: string; hex: string; shades: BrandShade[] };

export type ShadeCardBrand = {
  slug: string; // URL part: /colour-catalogue/<slug>
  name: string; // "Asian Paints"
  /** Number of shades on the page, shown in the menu. null until the page exists: the menu then shows "Coming soon". */
  shades: number | null;
};

export const SHADE_CARDS: ShadeCardBrand[] = [
  { slug: "shadeCard-asianPaints", name: "Asian Paints", shades: 1828 },
  { slug: "shadeCard-nerolacPaints", name: "Nerolac Paints", shades: 1497 },
  { slug: "shadeCard-duluxPaints", name: "Dulux Paints", shades: 2127 },
  { slug: "shadeCard-nipponPaints", name: "Nippon Paints", shades: 2338 },
];

export const shadeCardHref = (b: ShadeCardBrand) => `/colour-catalogue/${b.slug}`;
export const shadeTotal = (families: BrandFamily[]) => families.reduce((n, f) => n + f.shades.length, 0);

/** URL part of one shade's page: its name and code, e.g. "snowflake-8332". */
export const shadeSlug = (s: BrandShade) =>
  `${s.name}-${s.code}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const shadeHref = (brandSlug: string, s: BrandShade) => `/colour-catalogue/${brandSlug}/${shadeSlug(s)}`;

/**
 * Turns a Google Drive file link ("…/file/d/<id>/view?usp=sharing" or "…open?id=<id>") into a link
 * that downloads the file straight away. Other links are returned unchanged.
 * The file must be shared as "Anyone with the link".
 */
export function downloadLink(url: string) {
  const id = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]+)/)?.[1];
  return id ? `https://drive.usercontent.google.com/download?id=${id}&export=download` : url;
}
