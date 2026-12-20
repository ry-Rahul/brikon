// Wood finish data shared by the wood solutions page (the "Clear / Coloured Finishes" cards)
// and the listing page each card opens (/services/wood-solutions/[slug]).
import type { StaticImageData } from "next/image";
import clearKitchen from "@/public/wood/clear-kitchen.webp";
import clearWaterBased from "@/public/wood/clear-water-based.webp";
import clearClassic from "@/public/wood/clear-classic.webp";
import clearDesigner from "@/public/wood/clear-designer.webp";
import colAccent from "@/public/wood/coloured-accent.webp";
import colKids from "@/public/wood/coloured-kids.webp";
import colKitchen from "@/public/wood/coloured-kitchen.webp";
import colDesigner from "@/public/wood/coloured-designer.webp";
import tinPolyesterGold from "@/public/wood/tin-polyester-gold.webp";
import tinEmporioPu from "@/public/wood/tin-emporio-pu.webp";
import tinPuPalette from "@/public/wood/tin-pu-palette.webp";
import tinAquadurPu from "@/public/wood/tin-aquadur-pu.webp";
import tinAquadurExterior from "@/public/wood/tin-aquadur-pu-exterior.png";
import tinAquadur2k from "@/public/wood/tin-aquadur-2k-pu.png";
import tinEpoxyInsulator from "@/public/wood/tin-epoxy-insulator.png";
import tinIngenioPu from "@/public/wood/tin-ingenio-pu.png";
import tinPuLuxuryInterior from "@/public/wood/tin-pu-luxury-interior.png";
import tinPuLuxuryExterior from "@/public/wood/tin-pu-luxury-exterior.png";
import tinRiverResin from "@/public/wood/tin-river-resin.png";

export const WOOD_BASE = "/services/wood-solutions";

export type Category = "Clear" | "Colour";
export const RANGES = ["Italian Luxury", "Italian Water Based", "Classic", "Designer"] as const;
export const SHEENS = ["Gloss", "Matt", "Satin", "High Gloss"] as const;
export const CATEGORIES: Category[] = ["Colour", "Clear"];

export type WoodType = {
  slug: string;
  name: string;
  category: Category;
  /** Clear-finish cards are ranges: their page opens with this range ticked in the filters. */
  range?: (typeof RANGES)[number];
  text: string;
  img: StaticImageData;
  alt: string;
  /** Listing page: H1, SEO title/description and a short intro unique to the page. */
  h1: string;
  title: string;
  description: string;
  intro: string;
};

export type Product = {
  name: string;
  tin: StaticImageData;
  category: Category;
  range?: (typeof RANGES)[number];
  /** Leave out when the product has no fixed sheen: it then shows only when no Finish filter is ticked. */
  sheen?: (typeof SHEENS)[number];
  text: string;
  features: string[];
  /** True when the tin photo has a white (not transparent) background: it is then shown without a drop shadow. */
  whiteBg?: boolean;
  /** MRP per litre in rupees, incl. taxes. Leave out when not known: the card then shows "Price on request". */
  mrp?: number;
};

// To add a product: put its tin photo in public/wood/ and add an entry here.
export const PRODUCTS: Product[] = [
  {
    name: "WoodTech Polyester Gold",
    tin: tinPolyesterGold,
    category: "Clear",
    range: "Italian Luxury",
    sheen: "High Gloss",
    text: "A paraffin-based clear coat with best-in-class gloss, excellent hardness and a long-lasting finish for wooden furniture.",
    features: ["Mirror-like finish", "Excellent hardness", "Long-lasting durability"],
    mrp: 1230,
  },
  {
    name: "WoodTech Emporio PU Clear",
    tin: tinEmporioPu,
    category: "Clear",
    range: "Italian Luxury",
    sheen: "Gloss",
    text: "An acrylic-based clear PU coat with excellent weather resistance, light-fastness and UV protection.",
    features: ["Weather resistance", "Light-fastness", "UV protection"],
    mrp: 2113,
  },
  // Italian Water Based range: low-smell, water-based PU clear coats
  {
    name: "WoodTech Aquadur PU Interior Matt",
    tin: tinAquadurPu,
    category: "Clear",
    range: "Italian Water Based",
    sheen: "Matt",
    text: "A low-smell, low-VOC water-based PU clear coat with a smooth matt finish and good hardness for indoor furniture.",
    features: ["Low smell", "Health safe", "Child safe"],
    mrp: 1750,
  },
  {
    name: "WoodTech Aquadur PU Interior Gloss",
    tin: tinAquadurPu,
    category: "Clear",
    range: "Italian Water Based",
    sheen: "Gloss",
    text: "The glossy version of Aquadur Interior: a low-VOC, water-based PU clear coat with a smooth, hard-wearing shine.",
    features: ["Low smell", "Health safe", "Child safe", "Water-based PU"],
    mrp: 1750,
  },
  {
    name: "WoodTech Aquadur PU Exterior Matt",
    tin: tinAquadurExterior,
    whiteBg: true,
    category: "Clear",
    range: "Italian Water Based",
    sheen: "Matt",
    text: "A low-smell, water-based PU clear coat for outdoor wood such as main doors, windows and decks, with a natural matt look.",
    features: ["Low smell", "Health safe", "Child safe", "Water-based PU"],
    mrp: 1813,
  },
  {
    name: "WoodTech Aquadur PU Exterior Gloss",
    tin: tinAquadurExterior,
    whiteBg: true,
    category: "Clear",
    range: "Italian Water Based",
    sheen: "Gloss",
    text: "A low-smell, water-based PU clear coat for outdoor wood with a smooth glossy finish and good hardness.",
    features: ["Low smell", "Health safe", "Child safe", "Water-based PU"],
    mrp: 1813,
  },
  {
    name: "WoodTech Aquadur 2K PU for Interior",
    tin: tinAquadur2k,
    whiteBg: true,
    category: "Clear",
    range: "Italian Water Based",
    text: "A two-pack, low-VOC water-based PU clear coat for interiors that gives a smooth finish with extra hardness.",
    features: ["Smooth finish", "Good hardness", "Virtually odourless"],
    mrp: 1962,
  },
  {
    name: "WoodTech Aquadur 2K PU Parquet",
    tin: tinAquadur2k,
    whiteBg: true,
    category: "Clear",
    range: "Italian Water Based",
    text: "A two-pack, low-VOC water-based PU clear coat made for wooden floors, with a smooth finish and excellent abrasion resistance.",
    features: ["Easy application", "Low VOC and odour", "Quick drying"],
    mrp: 4950,
  },
  // Classic range: everyday PU finishes and undercoat
  {
    name: "WoodTech PU Luxury Wood Finish for Interior",
    tin: tinPuLuxuryInterior,
    whiteBg: true,
    category: "Clear",
    range: "Classic",
    text: "An acrylic-based clear PU coat for indoor furniture and doors with excellent stain resistance, better hardness and long-lasting durability.",
    features: ["Solvent-based finish", "High durability", "Stain resistance"],
    mrp: 1150,
  },
  {
    name: "WoodTech PU Luxury Wood Finish for Exterior",
    tin: tinPuLuxuryExterior,
    whiteBg: true,
    category: "Clear",
    range: "Classic",
    text: "An acrylic-based clear PU coat for main doors, windows and outdoor wood with excellent weather resistance, light-fastness and UV protection.",
    features: ["High durability", "Stain resistance", "Weather resistance"],
    mrp: 1265,
  },
  {
    name: "WoodTech Ingenio PU",
    tin: tinIngenioPu,
    whiteBg: true,
    category: "Clear",
    range: "Classic",
    text: "A 2K acrylic polyurethane clear coat with excellent weather resistance, light-fastness and UV protection, for indoor and outdoor wood.",
    features: ["Quick drying", "Superior durability", "German technology"],
    mrp: 1159,
  },
  {
    name: "WoodTech Epoxy Insulator",
    tin: tinEpoxyInsulator,
    whiteBg: true,
    category: "Clear",
    range: "Classic",
    text: "A universal undercoat that seals the wood and protects the top coat from resins and impurities in wood and veneers.",
    features: ["Universal undercoat", "For all kinds of wood", "Can be used outdoors"],
    mrp: 1825,
  },
  // Designer range
  {
    name: "WoodTech River Resin",
    tin: tinRiverResin,
    whiteBg: true,
    category: "Clear",
    range: "Designer",
    sheen: "Gloss",
    text: "An epoxy-based clear coat for river tables and statement pieces, with long-lasting gloss, excellent film hardness and UV protection.",
    features: ["Highly customisable", "Smooth finish", "10+ shades"],
    mrp: 717,
  },
  {
    name: "WoodTech PU Palette",
    tin: tinPuPalette,
    category: "Colour",
    sheen: "Satin",
    text: "A coloured PU coating with a soft satin glow that stands up to sun and rain on doors, windows and furniture.",
    features: ["Wide choice of colours", "Weather resistant", "Soft satin sheen"],
  },
];

export const WOOD_TYPES: WoodType[] = [
  {
    slug: "italian-luxury-clear-finish",
    name: "Italian Luxury",
    category: "Clear",
    range: "Italian Luxury",
    text: "Premium clear finishes with exceptional clarity, a silky-smooth feel and long-lasting protection for high-end furniture.",
    img: clearKitchen,
    alt: "Kitchen island with natural wood stools and shelves",
    h1: "Italian Luxury Clear Wood Finishes in Noida",
    title: "Italian Luxury Clear Wood Finish (PU & Polyester) in Noida | Brikon Home Paintingainting",
    description: "Italian luxury clear PU and polyester wood finishes for premium furniture, tables and wardrobes in Noida & NCR. Compare finishes and book a free site visit.",
    intro: "For furniture that deserves the very best: deep clarity, a smooth feel and strong protection against scratches, heat and stains. Compare Italian luxury finishes, then book a free visit for expert advice.",
  },
  {
    slug: "italian-water-based-clear-finish",
    name: "Italian Water Based",
    category: "Clear",
    range: "Italian Water Based",
    text: "Low-odour, eco-friendly clear coats that dry fast and stay crystal clear without yellowing.",
    img: clearWaterBased,
    alt: "Garden deck with natural wood flooring, armchairs and a coffee table under string lights",
    h1: "Italian Water-Based Clear Wood Finishes in Noida",
    title: "Italian Water-Based Clear Wood Finish (Low Odour) in Noida | Brikon Home Paintingainting",
    description: "Low-odour, quick-drying Italian water-based clear PU finishes for furniture, panelling and kids' rooms in Noida & NCR. Free site visit and quote.",
    intro: "Water-based clear finishes have very little smell and dry quickly, so you can keep living in your home while the work is done. They stay clear without yellowing, which suits light woods and bedrooms.",
  },
  {
    slug: "classic-clear-finish",
    name: "Classic",
    category: "Clear",
    range: "Classic",
    text: "Reliable, durable clear finishes for everyday furniture, doors and windows at a sensible price.",
    img: clearClassic,
    alt: "Carved rosewood cabinet and display shelf with a rich clear polish",
    h1: "Classic Clear Wood Finishes in Noida",
    title: "Classic Clear Wood Polish & Melamine Finish in Noida | Brikon Home Paintingainting",
    description: "Durable, budget-friendly clear wood polish and melamine finishes for everyday furniture, doors and windows in Noida & NCR. Book a free site visit.",
    intro: "Classic clear finishes give everyday furniture, doors and windows a neat, protective coat at a sensible price. Ask our expert which one suits your wood during a free site visit.",
  },
  {
    slug: "designer-clear-finish",
    name: "Designer",
    category: "Clear",
    range: "Designer",
    text: "Refined clear finishes that bring out the grain of statement pieces in contemporary interiors.",
    img: clearDesigner,
    alt: "Round walnut and blue resin river coffee table with a glossy clear finish",
    h1: "Designer Clear Wood Finishes in Noida",
    title: "Designer Clear Wood Finishes for Modern Interiors in Noida | Brikon Home Paintingainting",
    description: "Refined designer clear wood finishes for statement furniture, carvings and modern interiors in Noida & NCR. Free site visit and quote from Brikon Home Paintingainting.",
    intro: "Designer clear finishes are made for contemporary homes and statement pieces, bringing out the character of the grain with a refined look. See samples on real wood during your free visit.",
  },
  {
    slug: "accent-furniture",
    name: "Accent Furniture",
    category: "Colour",
    text: "Rich opaque PU colours with hand-picked metallic trims for consoles, side tables and statement pieces.",
    img: colAccent,
    alt: "Slate grey console table with gold trim against a panelled wall",
    h1: "Coloured Finishes for Accent Furniture in Noida",
    title: "Coloured PU Finishes for Accent Furniture in Noida | Brikon Home Paintingainting",
    description: "Rich coloured PU finishes for consoles, side tables and statement furniture in Noida & NCR. See colour options and book a free site visit.",
    intro: "Turn a console or side table into a statement piece with a rich, hard-wearing colour. Browse coloured finishes and book a visit to see shades on real wood.",
  },
  {
    slug: "kids-furniture",
    name: "Kids' Furniture",
    category: "Colour",
    text: "Low-odour, water-based colours in soft pastel shades for cots, study tables and toy shelves.",
    img: colKids,
    alt: "Pink and yellow house-shaped shelves in a child's room",
    h1: "Kids' Furniture Wood Finishes in Noida",
    title: "Safe Coloured Finishes for Kids' Furniture in Noida | Brikon Home Paintingainting",
    description: "Low-odour coloured wood finishes in soft shades for cots, study tables and toy shelves in Noida & NCR. Free site visit and quote from Brikon Home Paintingainting.",
    intro: "Cots, study tables and toy shelves need colours that are cheerful, easy to wipe and low in smell. Browse the options and our expert will suggest the safest fit for your child's room.",
  },
  {
    slug: "kitchen-shutters",
    name: "Kitchen Shutters",
    category: "Colour",
    text: "Tough, wipe-clean PU colours for shaker-style shutters and islands that stand up to steam and grease.",
    img: colKitchen,
    alt: "Yellow shaker-style kitchen island under globe pendant lights",
    h1: "Kitchen Shutter Wood Finishes in Noida",
    title: "Coloured PU Finishes for Kitchen Shutters in Noida | Brikon Home Paintingainting",
    description: "Tough, wipe-clean coloured PU finishes for wooden kitchen shutters and islands in Noida & NCR. Book a free site visit with Brikon Home Paintingainting.",
    intro: "Kitchen shutters face steam, grease and constant cleaning. These coloured PU finishes are tough and easy to wipe. Pick a look and book a free visit for a clear quote.",
  },
  {
    slug: "designer-cabinets",
    name: "Designer Cabinets",
    category: "Colour",
    text: "Metallic and textured coloured finishes that turn sideboards and cabinets into the highlight of the room.",
    img: colDesigner,
    alt: "Gold fluted sideboard against a textured gold wall",
    h1: "Designer Cabinet Wood Finishes in Noida",
    title: "Designer & Metallic Finishes for Wooden Cabinets in Noida | Brikon Home Paintingainting",
    description: "Metallic and textured coloured finishes for sideboards and wooden cabinets in Noida & NCR. Free site visit and quote from Brikon Home Paintingainting.",
    intro: "Make a sideboard or cabinet the highlight of the room with a metallic or textured coloured finish. Browse the options and see samples on real wood during your free visit.",
  },
];

export const getWoodType = (slug: string) => WOOD_TYPES.find((t) => t.slug === slug);
export const woodTypeHref = (slug: string) => `${WOOD_BASE}/${slug}`;
