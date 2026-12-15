// Shared by the painting service pages.

/** One article block. In paragraphs, write [link text](/path) to make a link. */
export type ServiceBlock = { heading: string; paras: string[]; types?: { name: string; text: string }[] };

// The three painting plans (same for interior and exterior)
export const PLANS = [
  {
    name: "Classic",
    tint: "bg-[#e8eefb]",
    title: "text-[#4a5f93]",
    text: "text-ink",
    items: ["Supervised painting", "Trained painters", "Colour consultation", "Masking and covering", "Regular site updates on WhatsApp"],
  },
  {
    name: "Gold",
    tint: "bg-[#fdf5e6]",
    title: "text-[#b57f1f]",
    text: "text-[#8a5f12]",
    items: ["Supervised painting", "Trained painters", "Colour consultation", "Masking and covering", "Mechanised sanding", "Regular site updates on WhatsApp"],
  },
  {
    name: "Platinum",
    tint: "bg-[#fbece6]",
    title: "text-[#d2552a]",
    text: "text-[#b4461f]",
    items: [
      "Supervised painting",
      "Trained painters",
      "Colour consultation",
      "Masking and covering",
      "Spray painting",
      "Mechanised sanding",
      "Post-painting professional cleaning",
      "Regular site updates on WhatsApp",
    ],
    warranty: "1-year service warranty",
  },
];
