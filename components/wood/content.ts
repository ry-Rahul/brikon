import type { FaqItem } from "@/components/FAQ";

// Text for the Wood Solutions page. Each block can mix any of these parts.
export type WoodBlock = {
  heading: string;
  paras?: string[];
  /** Small cards: a title and a line of text */
  cards?: { name: string; text: string }[];
  /** Titled bullet lists, shown side by side */
  groups?: { name: string; items: string[] }[];
  /** Bullets that start with a bold label */
  points?: [label: string, text: string][];
  /** Numbered steps with a bold label */
  steps?: [label: string, text: string][];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
};

export const WOOD_CONTENT: WoodBlock[] = [
  {
    heading: "What Are Wood Finishes and How Do They Work?",
    paras: [
      "Wood finishes are protective and decorative coatings applied to wooden surfaces to improve their look, durability and resistance to daily wear. A good finish either soaks into the wood or forms a layer over it, sealing it against moisture, stains, sunlight and scratches while bringing out its natural grain. Whether you choose a polish, wood paint or a specialised coating, the right finish keeps your woodwork beautiful and makes it last longer.",
    ],
    cards: [
      { name: "Interior Wood Finishes", text: "Bring out the elegance of indoor furniture, doors and panelling. They focus on looks, a smooth feel and resistance to stains, spills and regular handling." },
      { name: "Exterior Wood Finishes", text: "Protect wood exposed to harsh weather. They offer UV resistance, moisture protection and anti-fungal properties to keep wood strong and its colour fresh outdoors." },
    ],
  },
  {
    heading: "Benefits of Using Wood Finishes",
    groups: [
      {
        name: "Interior wood finish benefits",
        items: [
          "Brings out the natural grain and richness of wood",
          "Protects against scratches, stains and daily wear",
          "Makes furniture and décor last longer",
          "Comes in a wide range of sheen levels and shades",
          "Makes surfaces easier to clean and maintain",
        ],
      },
      {
        name: "Exterior wood finish benefits",
        items: [
          "Shields wood from sun, rain and temperature changes",
          "Prevents cracking, warping and fading",
          "Protects against fungus, termites and moisture",
          "Keeps wood structurally strong for years",
          "Adds curb appeal with long-lasting colour",
        ],
      },
    ],
  },
  {
    heading: "Factors to Consider When Choosing a Wood Finish",
    points: [
      ["Location", "Choose an interior or exterior finish based on how exposed the wood is."],
      ["Wood type", "Different woods absorb finishes differently."],
      ["Desired look", "Natural, tinted, matt or glossy."],
      ["Durability needs", "High-use surfaces like tables and kitchen shutters need tougher coatings."],
      ["Maintenance", "Some finishes need recoating from time to time."],
      ["Weather exposure", "Outdoor wood needs UV and water protection."],
    ],
  },
  {
    heading: "Types of Wood Finish Effects",
    cards: [
      { name: "Clear Undercoat Finish", text: "A base layer that prepares the surface, improves grip and makes the final finish last longer, while keeping the wood's natural tone." },
      { name: "Coloured Finish", text: "Adds rich shades while letting the grain show through. Ideal when you want both colour and character." },
      { name: "Special Effect Finish", text: "Creates distinctive looks such as antique, brushed or textured effects for statement pieces." },
      { name: "Clear Finish", text: "A transparent coat that protects the wood while showing off its original beauty." },
    ],
  },
  {
    heading: "Types of Clear Wood Finish",
    cards: [
      { name: "Italian Luxury", text: "Premium finish with exceptional clarity, smoothness and long-lasting protection." },
      { name: "Italian Water-Based", text: "Low-odour, eco-friendly option that dries fast and stays crystal clear." },
      { name: "Classic", text: "Reliable, durable finish for everyday furniture and doors at home." },
      { name: "Designer", text: "A refined finish made for contemporary interiors." },
    ],
  },
  {
    heading: "Types of Coloured Wood Finish",
    cards: [
      { name: "Italian Luxury", text: "Deep, rich tones with superior durability for luxurious spaces." },
      { name: "Italian Water-Based", text: "Modern coloured finish that is quick to apply and kinder to the environment." },
      { name: "Classic", text: "Versatile shades that suit traditional and everyday décor." },
      { name: "Designer", text: "Stylish colours that lift modern furniture and wooden accents." },
    ],
  },
  {
    heading: "Where to Use Wood Finishes",
    groups: [
      { name: "Interior applications", items: ["Furniture", "Doors and windows", "Flooring", "Décor elements"] },
      { name: "Exterior applications", items: ["Gates", "Outdoor furniture", "Main door", "Garden benches"] },
    ],
  },
  {
    heading: "Comparing Interior vs Exterior Wood Finishes",
    table: {
      head: ["Feature", "Interior Wood Finish", "Exterior Wood Finish"],
      rows: [
        ["Purpose", "Decorative + protective", "Heavy-duty protection"],
        ["Exposure", "Low environmental stress", "Sun, rain, humidity"],
        ["UV resistance", "Minimal", "High"],
        ["Moisture protection", "Moderate", "Strong"],
        ["Maintenance cycle", "Longer intervals", "Needs periodic inspection"],
        ["Ideal use", "Furniture, flooring, décor", "Gates, doors, outdoor seating"],
      ],
    },
  },
  {
    heading: "How We Apply Wood Finishes, Step by Step",
    steps: [
      ["Surface preparation", "We clean and sand the wood to remove dust and imperfections."],
      ["Primer or undercoat", "Makes the finish absorb evenly and grip better."],
      ["Sanding between coats", "Smooths raised grain for a refined finish."],
      ["Finish or polish", "Applied with a brush, roller or spray gun."],
      ["Drying time", "We wait the recommended time between coats."],
      ["Final coat", "Adds durability and the sheen you chose."],
      ["Curing", "The surface is left to cure fully before regular use."],
    ],
  },
  {
    heading: "Maintenance & Care Tips",
    groups: [
      { name: "After care", items: ["Avoid dragging sharp or heavy objects across finished surfaces.", "Protect surfaces from standing water."] },
      { name: "Re-coat time", items: ["Indoor wood may need recoating every few years, depending on use.", "Check outdoor wood once a year for wear."] },
      { name: "Cleaning", items: ["Use a soft cloth or a mild cleaning solution.", "Avoid abrasive cleaners that can damage the finish."] },
    ],
  },
  {
    heading: "How Can Brikon Home Paintingainting Help With Interior & Exterior Wood Finishes?",
    paras: [
      "Brikon brings together good-looking finishes and long-lasting protection. From premium polishes for furniture to tough exterior coatings for main doors and gates, our trained team recommends the right product for your wood, prepares the surface properly and applies it neatly, with furniture and floors covered and the site cleaned afterwards. Expert advice and a wide choice of shades mean every wooden surface gets the right care and character.",
    ],
  },
  {
    heading: "Range of Wood Finishes",
    cards: [
      { name: "High Gloss", text: "A rich, mirror-like surface that shows off the grain dramatically." },
      { name: "Gloss", text: "Adds shine with strong resistance to wear and stains." },
      { name: "Satin", text: "A soft sheen that balances elegance and subtlety, ideal for modern homes." },
      { name: "Matt", text: "A natural, understated look perfect for contemporary interiors." },
    ],
  },
  {
    heading: "Wood Finishes We Apply",
    list: [
      "PU-based finishes for superior durability",
      "Melamine finishes for smooth, elegant surfaces",
      "Water-based wood coatings for eco-conscious homes",
      "Exterior wood protection for long-term weather resistance",
      "Wood stains and polishes for a decorative touch",
    ],
  },
  {
    heading: "See Your Finish Before You Decide",
    paras: [
      "Not sure which shade or sheen to pick? During the free site visit, our expert shows you finish samples and shades on real wood, so you can see how each option will look on your furniture, doors and décor before any work starts.",
    ],
  },
];

export const WOOD_FAQS: FaqItem[] = [
  { q: "What should I consider when choosing an interior wood finish?", a: "Look at appearance, durability, drying time, odour and whether the finish suits your type of furniture." },
  { q: "How do I choose a wood finish for my interiors?", a: "Match the finish to your décor style, how much the surface is used and the sheen you like, while making sure it protects against daily wear." },
  { q: "What is the best finish for interior woodwork?", a: "**PU** and **melamine** finishes are popular for their smooth look, durability and resistance to stains." },
  { q: "Why are interior wood finishes important?", a: "They make wood look better while protecting it from scratches, moisture and everyday use." },
  { q: "How do I care for wood finishes?", a: "Clean gently with a soft cloth, avoid too much moisture and have the surfaces checked from time to time so they last longer." },
  { q: "Which wood finish is best for exterior use?", a: "Exterior PU or weather-resistant coatings work best, as they protect against UV rays, moisture and fungus." },
  { q: "Can interior wood finishes be used on exterior surfaces?", a: "No. Interior finishes don't have the weather resistance needed outdoors." },
  { q: "Do exterior wood finishes protect against UV damage?", a: "Yes. Exterior finishes contain UV blockers that prevent fading and discolouration." },
  { q: "Can exterior wood finishes prevent fungus and termite attacks?", a: "Many exterior systems include protection that helps resist fungal growth and pest damage." },
];
