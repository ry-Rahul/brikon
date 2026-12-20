// Sample content for Brikon Home Paintingainting. Replace names, prices, phone numbers and
// store addresses with your real business details before going live.

export const PHONE = "+91 95607 66704";

export const services = [
  { id: "interior", name: "Interior painting", text: "Living rooms, bedrooms and kitchens painted with low-odour paints, furniture covered and floors masked.", icon: "roller" },
  { id: "exterior", name: "Exterior painting", text: "Weather-proof coatings that resist sun, rain and algae, with crack filling and surface prep.", icon: "house" },
  { id: "waterproof", name: "Waterproofing", text: "Terraces, bathrooms and external walls sealed against seepage and damp patches.", icon: "drop" },
  { id: "wood", name: "Wood finishes", text: "Polish, stain and PU coats for doors, windows and furniture that bring the grain back.", icon: "wood" },
  { id: "texture", name: "Textures & stencils", text: "Feature walls with designer textures, stencils and metallic effects.", icon: "brush" },
  { id: "rental", name: "Rental repaint", text: "Quick, budget move-in and move-out repaints, finished in as little as two days.", icon: "key" },
] as const;

export type Shade = { name: string; code: string; hex: string };

export const families: { name: string; shades: Shade[] }[] = [
  {
    name: "Reds & pinks",
    shades: [
      { name: "Sindoor", code: "BK 1101", hex: "#b3202f" },
      { name: "Terracotta Kiss", code: "BK 1104", hex: "#c8603f" },
      { name: "Jaipur Pink", code: "BK 1112", hex: "#e58a9a" },
      { name: "Lotus Blush", code: "BK 1120", hex: "#f2c4c4" },
      { name: "Rosewood", code: "BK 1131", hex: "#7c2a35" },
      { name: "Gulabi Mist", code: "BK 1138", hex: "#f7dfe0" },
    ],
  },
  {
    name: "Yellows",
    shades: [
      { name: "Haldi Glow", code: "BK 2203", hex: "#f2b632" },
      { name: "Mustard Field", code: "BK 2209", hex: "#d49a1e" },
      { name: "Mango Lassi", code: "BK 2214", hex: "#f8cf7a" },
      { name: "Butter Toast", code: "BK 2221", hex: "#f6e2a8" },
      { name: "Marigold", code: "BK 2227", hex: "#f39a1d" },
      { name: "Lemon Sherbet", code: "BK 2233", hex: "#fbf0bd" },
    ],
  },
  {
    name: "Blues",
    shades: [
      { name: "Monsoon Teal", code: "BK 3302", hex: "#1f7a80" },
      { name: "Peacock Blue", code: "BK 3307", hex: "#1c5d8c" },
      { name: "Indigo Night", code: "BK 3315", hex: "#2d3466" },
      { name: "Sky at Dawn", code: "BK 3322", hex: "#a9cfe6" },
      { name: "Arabian Sea", code: "BK 3328", hex: "#4d97a8" },
      { name: "Cloud Drift", code: "BK 3336", hex: "#dbe9f1" },
    ],
  },
  {
    name: "Greens",
    shades: [
      { name: "Neem Leaf", code: "BK 4401", hex: "#5c8a3c" },
      { name: "Mint Chutney", code: "BK 4408", hex: "#9ccc9c" },
      { name: "Tea Garden", code: "BK 4415", hex: "#3d6b4a" },
      { name: "Pista", code: "BK 4419", hex: "#c5dca0" },
      { name: "Olive Grove", code: "BK 4426", hex: "#7d7d3c" },
      { name: "Sage Whisper", code: "BK 4433", hex: "#dbe5d3" },
    ],
  },
  {
    name: "Neutrals",
    shades: [
      { name: "Marble White", code: "BK 5501", hex: "#f5f2ec" },
      { name: "Sandstone", code: "BK 5507", hex: "#d9c3a0" },
      { name: "Chai Latte", code: "BK 5512", hex: "#b89474" },
      { name: "Ash Grey", code: "BK 5518", hex: "#9a9a96" },
      { name: "Coffee Bean", code: "BK 5524", hex: "#5a3e30" },
      { name: "Charcoal", code: "BK 5530", hex: "#3b3a3a" },
    ],
  },
];

export type Product = {
  name: string;
  tier: "Luxury" | "Premium" | "Economy";
  finish: string;
  points: string[];
  price: number; // ₹ per litre, sample
  color: string;
};

export const products: Record<string, Product[]> = {
  Interior: [
    { name: "Brikon Royale Silk", tier: "Luxury", finish: "Soft sheen", points: ["Washable, stain-resistant", "Low VOC, low odour", "Anti-bacterial"], price: 640, color: "#b3202f" },
    { name: "Brikon Velvet Matt", tier: "Premium", finish: "Rich matt", points: ["Smooth finish", "Good coverage", "Scrub resistant"], price: 420, color: "#1f7a80" },
    { name: "Brikon Easy Emulsion", tier: "Economy", finish: "Matt", points: ["Budget friendly", "Quick drying", "Wide shade range"], price: 230, color: "#d49a1e" },
  ],
  Exterior: [
    { name: "Brikon WeatherMax Pro", tier: "Luxury", finish: "Sheen", points: ["Heat-reflective", "Anti-algal, anti-fungal", "Dirt pick-up resistant"], price: 690, color: "#1c5d8c" },
    { name: "Brikon ShieldCoat", tier: "Premium", finish: "Smooth matt", points: ["Rain and UV resistant", "Crack bridging", "Colour fade protection"], price: 450, color: "#c8603f" },
    { name: "Brikon Ext Basic", tier: "Economy", finish: "Matt", points: ["Good adhesion", "Budget friendly", "Quick recoat"], price: 260, color: "#5c8a3c" },
  ],
  Waterproofing: [
    { name: "Brikon DampStop Roof", tier: "Luxury", finish: "Elastomeric", points: ["For terraces and roofs", "Heat-reflective white", "Bridges hairline cracks"], price: 580, color: "#2d3466" },
    { name: "Brikon SealPlus", tier: "Premium", finish: "Polymer coat", points: ["Walls and bathrooms", "Stops seepage", "Paintable surface"], price: 390, color: "#4d97a8" },
  ],
  Wood: [
    { name: "Brikon WoodGlo PU", tier: "Luxury", finish: "High gloss / matt", points: ["Scratch resistant", "Non-yellowing", "Interior & exterior"], price: 720, color: "#5a3e30" },
    { name: "Brikon Melamine", tier: "Premium", finish: "Satin", points: ["Enhances grain", "Fast drying", "Furniture and doors"], price: 410, color: "#7c2a35" },
  ],
};

export const steps = [
  { title: "Book a visit", text: "Share your details in under a minute. Our team calls you back to fix a time." },
  { title: "Free site survey", text: "An expert measures your walls, checks for damp and cracks, and gives a written quote." },
  { title: "Pick your colours", text: "Choose shades with our colour consultant, or try them on our visualiser first." },
  { title: "Painting & cleanup", text: "Trained painters cover furniture, paint on schedule and leave the home clean." },
];

export const faqs = [
  { q: "How much does it cost to paint a 2 BHK?", a: "It depends on wall condition, the paint you choose and whether it is a fresh coat or a repaint. Use the cost calculator above for a rough figure; the site survey gives you an exact written quote." },
  { q: "Is the site survey really free?", a: "Yes. Our expert visits, measures and recommends products at no charge, and there is no obligation to book." },
  { q: "How long does a typical job take?", a: "A 2 BHK interior repaint usually takes 4 to 6 days. Exterior and waterproofing jobs depend on weather and surface repairs." },
  { q: "Will you move and cover my furniture?", a: "Yes. Our painters move what can be moved, cover the rest and mask floors, switches and fittings before starting." },
  { q: "Do you use low-odour paints?", a: "Our interior range is low in VOCs, so most families can stay at home while we paint." },
];

export const stores = [
  { name: "Brikon Colour Studio, Andheri", city: "Mumbai", pin: "400053", addr: "Shop 4, Link Road, Andheri West" },
  { name: "Brikon Home Paintingainting, Karol Bagh", city: "Delhi", pin: "110005", addr: "12 Ajmal Khan Road, Karol Bagh" },
  { name: "Brikon Colour Studio, Indiranagar", city: "Bengaluru", pin: "560038", addr: "100 Feet Road, Indiranagar" },
  { name: "Brikon Home Paintingainting, Salt Lake", city: "Kolkata", pin: "700091", addr: "Sector V, Salt Lake" },
  { name: "Brikon Home Paintingainting, Kothrud", city: "Pune", pin: "411038", addr: "Paud Road, Kothrud" },
  { name: "Brikon Colour Studio, Gachibowli", city: "Hyderabad", pin: "500032", addr: "DLF Road, Gachibowli" },
];
