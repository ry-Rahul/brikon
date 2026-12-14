// Brikon colour catalogue data. Everything in the colour menu and the
// /colour-catalogue pages reads from here: add a family or a shade once and it shows up everywhere.

export type Temp = "Warm" | "Cool" | "Neutral";
export type Tone = "Light" | "Mid" | "Dark";
export const ROOMS = ["Living Room", "Bedroom", "Kitchen", "Kids Room", "Bathroom", "Exterior"] as const;
export type Room = (typeof ROOMS)[number];
export const TEMPS: Temp[] = ["Warm", "Cool", "Neutral"];
export const TONES: Tone[] = ["Light", "Mid", "Dark"];

export type Shade = {
  code: string; // e.g. "BK 2104"
  name: string;
  hex: string;
  temp: Temp;
  tone: Tone;
  rooms: Room[];
  family: string; // family slug
};

export type Family = {
  slug: string; // URL part: /colour-catalogue/<slug>
  name: string; // "Blue"
  tab: string; // label on the swatch tabs, e.g. "BLUES"
  /** Colours for the round tab swatch (1 = solid, 2 = split) and the hero stripes. */
  swatch: string[];
  blurb: string;
  shades: Shade[];
};

// Rooms are written as letters to keep the table short:
// L Living Room, B Bedroom, K Kitchen, C Kids Room, T Bathroom, E Exterior
const ROOM_KEY: Record<string, Room> = { L: "Living Room", B: "Bedroom", K: "Kitchen", C: "Kids Room", T: "Bathroom", E: "Exterior" };

type Row = [name: string, hex: string, temp: Temp, rooms: string];

/** Light, mid or dark, from the colour's perceived brightness. */
export function toneOf(hex: string): Tone {
  const n = parseInt(hex.slice(1), 16);
  const y = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return y > 0.72 ? "Light" : y > 0.42 ? "Mid" : "Dark";
}

/** True when white text is easier to read than dark text on this colour. */
export const isDark = (hex: string) => toneOf(hex) === "Dark";

function build(slug: string, base: number, rows: Row[]): Shade[] {
  return rows.map(([name, hex, temp, rooms], i) => ({
    code: `BK ${base + i + 1}`,
    name,
    hex,
    temp,
    tone: toneOf(hex),
    rooms: [...rooms].map((r) => ROOM_KEY[r]),
    family: slug,
  }));
}

function family(slug: string, name: string, tab: string, swatch: string[], blurb: string, base: number, rows: Row[]): Family {
  return { slug, name, tab, swatch, blurb, shades: build(slug, base, rows) };
}

export const FAMILIES: Family[] = [
  family("grey-wall-colours", "Grey", "GREYS", ["#8f9499"], "Calm, modern greys that sit well with wood, metal and bold accents.", 1100, [
    ["Morning Mist", "#e4e5e3", "Neutral", "LBTK"],
    ["Pebble Path", "#cfd0cc", "Neutral", "LBKE"],
    ["Silver Lining", "#c3c7ca", "Cool", "LBT"],
    ["Cloud Drift", "#b9bcbd", "Cool", "BCT"],
    ["Feather Grey", "#a9aaa5", "Warm", "LBK"],
    ["Harbour Stone", "#9aa1a6", "Cool", "LE"],
    ["Urban Concrete", "#8c8d89", "Neutral", "LKE"],
    ["Ash Willow", "#7f8580", "Neutral", "LB"],
    ["Slate Story", "#6b737a", "Cool", "LBE"],
    ["Smoked Quartz", "#5e5b58", "Warm", "LB"],
    ["Graphite Hour", "#4b4f53", "Cool", "LE"],
    ["Charcoal Ember", "#3a3a3a", "Neutral", "LE"],
    ["Storm Front", "#55606a", "Cool", "BE"],
    ["Elephant Walk", "#837b72", "Warm", "LKE"],
  ]),
  family("blue-wall-colours", "Blue", "BLUES", ["#2f6fb3"], "From airy sky tints to deep navy, blues bring a cool, restful feel.", 2100, [
    ["Ice Breeze", "#e3eef5", "Cool", "BTC"],
    ["Baby Sky", "#cde3f2", "Cool", "BCT"],
    ["Paper Boat", "#b7d3e8", "Cool", "BC"],
    ["Coastal Haze", "#a4c3d6", "Cool", "LBT"],
    ["Dusky Lagoon", "#8fb2c9", "Cool", "LB"],
    ["Cornflower Field", "#7c9fd6", "Cool", "BC"],
    ["Monsoon Blue", "#6a8cae", "Cool", "LBE"],
    ["Denim Days", "#5579a3", "Cool", "LC"],
    ["Peacock Feather", "#2e7d8c", "Cool", "LB"],
    ["Royal Lapis", "#2f5d9e", "Cool", "LB"],
    ["Ocean Floor", "#24507a", "Cool", "LBE"],
    ["Indigo Night", "#283c6b", "Cool", "LB"],
    ["Midnight Harbour", "#1e2f4f", "Cool", "LE"],
    ["Teal Tide", "#3f8f93", "Cool", "KTC"],
    ["Powder Blue Sari", "#aac4e0", "Cool", "BC"],
    ["Steel River", "#7489a0", "Neutral", "LKE"],
  ]),
  family("brown-wall-colours", "Brown", "BROWNS", ["#8a5a3b"], "Earthy browns and beiges that make rooms feel warm and grounded.", 3100, [
    ["Almond Milk", "#ecdfcc", "Warm", "LBK"],
    ["Sand Dune", "#dcc6a6", "Warm", "LBE"],
    ["Biscuit Tin", "#cfb08a", "Warm", "LKC"],
    ["Camel Trail", "#bd9a6c", "Warm", "LE"],
    ["Clay Pot", "#b07d5a", "Warm", "LKE"],
    ["Cinnamon Stick", "#9c6a44", "Warm", "LB"],
    ["Teak Wood", "#8a5a3b", "Warm", "LE"],
    ["Cocoa Bean", "#6e4630", "Warm", "LB"],
    ["Walnut Shell", "#5a3c2c", "Warm", "LE"],
    ["Mocha Mood", "#7b6150", "Neutral", "LB"],
    ["Mushroom Cap", "#a79583", "Neutral", "LBK"],
    ["Driftwood", "#b9a894", "Neutral", "LBE"],
    ["Toffee Swirl", "#a8743f", "Warm", "KC"],
    ["Dark Chocolate", "#3f2a20", "Warm", "LE"],
  ]),
  family("red-wall-colours", "Red", "REDS", ["#c4362f"], "Bold, confident reds from soft coral to deep maroon.", 4100, [
    ["Salmon Sunset", "#e9a08a", "Warm", "BC"],
    ["Coral Reef", "#ec8c73", "Warm", "LC"],
    ["Rosewood Blush", "#d98479", "Warm", "BL"],
    ["Sindoor Red", "#c4362f", "Warm", "L"],
    ["Chilli Pepper", "#a92e2b", "Warm", "LK"],
    ["Brick Kiln", "#9c4a36", "Warm", "LE"],
    ["Pomegranate", "#8e2333", "Warm", "LB"],
    ["Cherry Lacquer", "#b3343f", "Warm", "LK"],
    ["Maroon Velvet", "#6b2430", "Warm", "LB"],
    ["Red Earth", "#8a3b2e", "Warm", "LE"],
  ]),
  family("orange-wall-colours", "Orange", "ORANGES", ["#ee8a2a"], "Warm, sunny oranges that make a space feel welcoming and lively.", 4200, [
    ["Peach Blossom", "#f6d3bf", "Warm", "BCL"],
    ["Apricot Glow", "#f3b98f", "Warm", "LKC"],
    ["Saffron Mist", "#f5c08a", "Warm", "LKB"],
    ["Marigold Garland", "#ee8a2a", "Warm", "LKE"],
    ["Tangerine Twist", "#e7742f", "Warm", "KC"],
    ["Paprika", "#cf5a36", "Warm", "KE"],
    ["Terracotta Tile", "#c66b4a", "Warm", "LKE"],
    ["Rust Lantern", "#b0552c", "Warm", "LE"],
    ["Burnt Amber", "#9a4f22", "Warm", "LE"],
    ["Papaya Smoothie", "#f2a065", "Warm", "KC"],
  ]),
  family("yellow-wall-colours", "Yellow", "YELLOWS", ["#f2c230"], "Cheerful yellows from soft butter to rich turmeric gold.", 5100, [
    ["Butter Cream", "#f7ecc4", "Warm", "KBC"],
    ["Lemon Sorbet", "#f6e38a", "Warm", "KC"],
    ["Banana Leaf Light", "#f3e3a2", "Warm", "BK"],
    ["Sunflower Field", "#f5d04a", "Warm", "KCE"],
    ["Haldi Gold", "#f2c230", "Warm", "LKE"],
    ["Mango Lassi", "#f1b84a", "Warm", "KC"],
    ["Honey Jar", "#dfa53a", "Warm", "LK"],
    ["Mustard Seed", "#c99a2e", "Warm", "LE"],
    ["Ochre Fort", "#b5862a", "Warm", "LE"],
    ["Golden Wheat", "#e2c57a", "Warm", "LBE"],
  ]),
  family("green-wall-colours", "Green", "GREENS", ["#4f8a4a"], "Fresh, natural greens that bring the outdoors inside.", 5200, [
    ["Pistachio Ice", "#d6e3b5", "Cool", "BKC"],
    ["Mint Leaf", "#b6dcc3", "Cool", "BTC"],
    ["Lime Zest", "#c5d94d", "Warm", "KC"],
    ["Sage Garden", "#a4b89a", "Neutral", "LBK"],
    ["Eucalyptus", "#8fb3a1", "Cool", "BT"],
    ["Fern Valley", "#6a9a5b", "Cool", "LC"],
    ["Olive Grove", "#7f8a4a", "Warm", "LE"],
    ["Tulsi Green", "#4f8a4a", "Cool", "LKE"],
    ["Jade Temple", "#3f8a6e", "Cool", "LB"],
    ["Forest Canopy", "#2f5a3e", "Cool", "LE"],
    ["Bottle Green", "#23473a", "Cool", "LB"],
  ]),
  family("purple-wall-colours", "Purple", "PURPLES", ["#7a4e8c"], "Calm lavenders to rich plums for personal, expressive rooms.", 6100, [
    ["Lavender Field", "#cbbbe0", "Cool", "BCT"],
    ["Lilac Dream", "#b39ccf", "Cool", "BC"],
    ["Mauve Mist", "#b7a0ae", "Neutral", "LB"],
    ["Wisteria", "#9a83bd", "Cool", "BL"],
    ["Violet Hour", "#8a6fb0", "Cool", "BC"],
    ["Orchid Bloom", "#a35d97", "Warm", "BL"],
    ["Royal Amethyst", "#7a4e8c", "Cool", "LB"],
    ["Grape Vine", "#5f3f7a", "Cool", "LB"],
    ["Plum Wine", "#5e2f51", "Warm", "LB"],
    ["Aubergine", "#47293f", "Warm", "L"],
  ]),
  family("pink-wall-colours", "Pink", "PINKS", ["#e58fae"], "Soft blush and rose pinks that feel gentle and warm.", 6200, [
    ["Rose Petal", "#f6d6dc", "Warm", "BC"],
    ["Ballet Slipper", "#f4dcd6", "Warm", "BT"],
    ["Candy Floss", "#f3bccb", "Warm", "CB"],
    ["Blush Hour", "#e8b4b0", "Warm", "BL"],
    ["Bubblegum", "#e58fae", "Warm", "C"],
    ["Dusty Rose", "#c98d93", "Warm", "LB"],
    ["Lotus Pink", "#d86f93", "Warm", "BC"],
    ["Gulabi Kurta", "#d4577f", "Warm", "BC"],
    ["Raspberry Ripple", "#b0425f", "Warm", "LB"],
    ["Old Rose", "#a8727a", "Neutral", "LB"],
  ]),
  family("white-wall-colours", "Whites", "WHITES", ["#ffffff"], "Clean, crisp whites that make any room feel larger and brighter.", 7100, [
    ["Pure Brilliance", "#fbfbf8", "Neutral", "LBKTCE"],
    ["Coconut Flesh", "#f4f1e6", "Neutral", "LBT"],
    ["Chalk Dust", "#ecebe5", "Neutral", "LKT"],
    ["Polar Frost", "#eef2f2", "Cool", "BT"],
    ["Moonlight", "#e6e9ea", "Cool", "BTE"],
    ["Pearl Drop", "#e9e7df", "Neutral", "LBE"],
    ["Snowfall", "#f7f8f6", "Cool", "BTK"],
    ["Milk Glass", "#f1f2ee", "Neutral", "LKT"],
  ]),
  family("off-white-wall-colours", "Off Whites", "OFF WHITES", ["#efe6d4"], "Soft, warm off whites that feel cosy and pair well with wood.", 7200, [
    ["Fresh Linen", "#f6f3ea", "Warm", "LBK"],
    ["Ivory Tusk", "#f3ecd9", "Warm", "LBE"],
    ["Rice Paper", "#efe9dc", "Warm", "LBK"],
    ["Seashell", "#f2e8df", "Warm", "BT"],
    ["Cotton Candy White", "#f5eef0", "Warm", "BC"],
    ["Vanilla Bean", "#efe6d4", "Warm", "LK"],
    ["Cream Soda", "#f3e7cc", "Warm", "LKE"],
    ["Parchment", "#e8dfcc", "Warm", "LE"],
    ["Almond Silk", "#eadcc4", "Warm", "LB"],
  ]),
];

export const ALL_SHADES: Shade[] = FAMILIES.flatMap((f) => f.shades);

/** Every catalogue URL lives under this path. */
export const CATALOGUE = "/colour-catalogue";
export const familyHref = (f: Family) => `${CATALOGUE}/${f.slug}`;
/** Link straight to one shade: the catalogue page opens it on arrival. */
export const shadeHref = (s: Shade) => `${CATALOGUE}/${s.family}#${shadeId(s)}`;
export const shadeId = (s: Shade) => s.code.toLowerCase().replace(/\s/g, "-");

export const getFamily = (slug: string) => FAMILIES.find((f) => f.slug === slug);
