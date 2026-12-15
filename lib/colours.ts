// Brikon colour catalogue: families, types and helpers.
// Kept small on purpose (the header's colour menu imports it on every page).
// The 2,200 shades themselves live in lib/colours.json and are read through lib/colour-shades.ts.

export type Temp = "Warm" | "Cool" | "Neutral";
export type Tone = "Light" | "Mid" | "Dark";
export const ROOMS = ["Living Room", "Bedroom", "Kitchen", "Kids Room", "Bathroom", "Exterior"] as const;
export type Room = (typeof ROOMS)[number];
export const TEMPS: Temp[] = ["Warm", "Cool", "Neutral"];
export const TONES: Tone[] = ["Light", "Mid", "Dark"];

export type Shade = {
  code: string; // colour code, e.g. "9436"
  name: string;
  hex: string;
  temp: Temp;
  tone: Tone;
  rooms: Room[];
  family: string; // family slug
};

export type Family = {
  slug: string; // URL part: /colour-catalogue/<slug>, and the key in lib/colours.json
  name: string; // "Blue"
  tab: string; // label on the swatch tabs, e.g. "BLUES"
  /** Colours for the round tab swatch (1 = solid, 2 = split) */
  swatch: string[];
  blurb: string;
};

/** Order of the families in the menu and the tabs. */
export const FAMILIES: Family[] = [
  { slug: "grey-wall-colours", name: "Grey", tab: "GREYS", swatch: ["#8f9499"], blurb: "Calm, modern greys that sit well with wood, metal and bold accents." },
  { slug: "blue-wall-colours", name: "Blue", tab: "BLUES", swatch: ["#2f6fb3"], blurb: "From airy sky tints to deep navy, blues bring a cool, restful feel." },
  { slug: "brown-wall-colours", name: "Brown", tab: "BROWNS", swatch: ["#8a5a3b"], blurb: "Earthy browns and beiges that make rooms feel warm and grounded." },
  { slug: "red-wall-colours", name: "Red", tab: "REDS", swatch: ["#c4362f"], blurb: "Bold, confident reds from soft coral to deep maroon." },
  { slug: "orange-wall-colours", name: "Orange", tab: "ORANGES", swatch: ["#ee8a2a"], blurb: "Warm, sunny oranges that make a space feel welcoming and lively." },
  { slug: "yellow-wall-colours", name: "Yellow", tab: "YELLOWS", swatch: ["#f2c230"], blurb: "Cheerful yellows from soft butter to rich turmeric gold." },
  { slug: "green-wall-colours", name: "Green", tab: "GREENS", swatch: ["#4f8a4a"], blurb: "Fresh, natural greens that bring the outdoors inside." },
  { slug: "purple-wall-colours", name: "Purple", tab: "PURPLES", swatch: ["#7a4e8c"], blurb: "Calm lavenders to rich plums for personal, expressive rooms." },
  { slug: "pink-wall-colours", name: "Pink", tab: "PINKS", swatch: ["#e58fae"], blurb: "Soft blush and rose pinks that feel gentle and warm." },
  { slug: "white-wall-colours", name: "Whites", tab: "WHITES", swatch: ["#ffffff"], blurb: "Clean, crisp whites that make any room feel larger and brighter." },
  { slug: "off-white-wall-colours", name: "Off Whites", tab: "OFF WHITES", swatch: ["#efe6d4"], blurb: "Soft, warm off whites that feel cosy and pair well with wood." },
];

/** Light, mid or dark, from the colour's perceived brightness. */
export function toneOf(hex: string): Tone {
  const n = parseInt(hex.slice(1), 16);
  const y = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return y > 0.72 ? "Light" : y > 0.42 ? "Mid" : "Dark";
}

/** True when white text is easier to read than dark text on this colour. */
export const isDark = (hex: string) => toneOf(hex) === "Dark";

/** Every catalogue URL lives under this path. */
export const CATALOGUE = "/colour-catalogue";
export const familyHref = (f: Pick<Family, "slug">) => `${CATALOGUE}/${f.slug}`;
/** Id of a shade in URLs and on the page, e.g. "air-breeze-9436" */
export const shadeId = (s: Pick<Shade, "name" | "code">) =>
  `${s.name}-${s.code}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
/** Link straight to one shade: the family page opens its preview on arrival. */
export const shadeHref = (s: Pick<Shade, "name" | "code" | "family">) => `${CATALOGUE}/${s.family}#${shadeId(s)}`;

export const getFamily = (slug: string) => FAMILIES.find((f) => f.slug === slug);
