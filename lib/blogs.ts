// Blog posts. Add a post by adding an object to BLOGS: it gets its own page at /blogs/<slug>
// and appears on /blogs automatically. In paragraphs, write [link text](/path) to make a link
// and **text** for bold.
import type { FaqItem } from "@/components/FAQ";

export const BLOG_CATEGORIES = ["DIY", "Decor", "Colour Ideas", "Painting Problems", "Waterproofing", "Wood Finishes"] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogImage = { src: string; alt: string };

export type BlogSection = {
  /** Heading shown in the article and in the table of contents */
  heading: string;
  /** Shown beside the heading and first paragraph */
  image?: BlogImage;
  paras: string[];
  list?: string[];
  /** Numbered sub-points: "1. Solid Wood", "2. Plywood"… */
  items?: { title: string; paras: string[] }[];
};

export type Blog = {
  slug: string; // URL: /blogs/<slug>
  title: string;
  /** One or two lines for the blog card and search results */
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  author: string;
  date: string; // YYYY-MM-DD
  cover: BlogImage;
  intro: string;
  sections: BlogSection[];
  faqs: FaqItem[];
};

export const BLOGS: Blog[] = [
  {
    slug: "how-to-choose-wall-colours-for-every-room",
    title: "How to Choose Wall Colours for Every Room: A Simple Guide",
    excerpt: "Light, room size, furniture and mood: a room-by-room guide to picking wall colours you will love for years.",
    category: "Colour Ideas",
    tags: ["Wall colours", "Colour combinations"],
    author: "Brikon Team",
    date: "2026-12-10",
    cover: { src: "/misc/colorbg720p.webp", alt: "Hands holding an open colour shade card fan" },
    intro:
      "Choosing a wall colour feels simple until you are standing in front of a shade card with hundreds of options. The good news: a few practical rules make the decision much easier. This guide walks you through how light, room size and furniture affect colour, and which shades work best in each room of an Indian home.",
    sections: [
      {
        heading: "Start With the Light in the Room",
        image: { src: "/rooms/living-room.webp", alt: "Living room with warm terracotta walls in soft daylight" },
        paras: [
          "The same shade can look completely different in two rooms. North-facing rooms get cool, even light all day, so warm colours like creams, peaches and soft terracottas stop them from feeling cold.",
          "South- and east-facing rooms get strong, warm sunlight. Here cooler shades such as soft greys, sage greens and pale blues keep the room feeling fresh. Always look at a sample on your wall in the morning, afternoon and evening before you decide.",
        ],
      },
      {
        heading: "Room-by-Room Colour Ideas",
        paras: ["Here is a quick starting point for the main rooms in your home:"],
        items: [
          { title: "Living Room", paras: ["Warm neutrals, beiges and muted earthy tones create a welcoming space that works with most furniture. Add one feature wall in a deeper shade for character."] },
          { title: "Bedroom", paras: ["Choose calm, restful colours: soft blues, lavenders, dusty pinks and greens. Avoid very bright shades on the wall behind the bed."] },
          { title: "Kitchen", paras: ["Light, cheerful colours like butter yellow, mint or warm white make kitchens feel clean and bright. Pick a washable finish that is easy to wipe."] },
          { title: "Kids' Room", paras: ["Kids love colour, but a bright shade on every wall can feel overwhelming. Use one playful accent wall and keep the rest light."] },
        ],
      },
      {
        heading: "Use the 60-30-10 Rule",
        image: { src: "/misc/shade-card-fan.webp", alt: "Colour shade card fan on a table" },
        paras: [
          "Designers often use a simple split: about 60% of the room in a main colour (usually the walls), 30% in a secondary colour (furniture, curtains) and 10% in an accent (cushions, art, a feature wall).",
          "It keeps a room balanced and stops strong colours from taking over. Browse our [shade cards](/colour-catalogue/shadeCard-asianPaints) to shortlist a main shade and two companions from the same family.",
        ],
      },
      {
        heading: "Test Before You Commit",
        paras: [
          "Screens show colours differently, so always test a shade on the real wall. Paint a patch about 1 ft × 1 ft, look at it at different times of day and next to your furniture.",
          "If you would like expert help, our colour consultants visit with real shade cards as part of the free site visit, and you can [try any colour on a room wall](/colour-catalogue) on our website first.",
        ],
      },
    ],
    faqs: [
      { q: "Which wall colour makes a small room look bigger?", a: "Light, cool shades such as off-whites, pale greys and soft blues reflect more light and make small rooms feel larger. Painting the ceiling a shade lighter helps too." },
      { q: "How many colours should I use in one room?", a: "Two or three is usually enough: one main wall colour, one secondary colour and one accent. The 60-30-10 rule is an easy guide." },
      { q: "Are dark colours a good idea for bedrooms?", a: "They can be. Deep blues and greens feel cosy, especially on the wall behind the bed. Balance them with light furnishings and good lighting." },
    ],
  },
  {
    slug: "signs-your-home-needs-repainting",
    title: "7 Signs Your Home Needs Repainting (and What Causes Them)",
    excerpt: "Peeling, patches, cracks and fading are more than looks: here is what each sign means and how to fix it properly.",
    category: "Painting Problems",
    tags: ["Peeling paint", "Wall cracks"],
    author: "Brikon Team",
    date: "2026-12-04",
    cover: { src: "/misc/wip1.jpeg", alt: "Brikon expert checking a damp patch on a wall with a moisture meter" },
    intro:
      "Paint does more than make walls look good: it protects them from moisture, dust and daily wear. When the paint starts to fail, it is usually telling you something about the wall underneath. Here are the most common signs it is time to repaint, what causes them, and how a professional fixes them so they do not come back.",
    sections: [
      {
        heading: "Common Signs to Look For",
        image: { src: "/services/before-after.webp", alt: "A room with peeling walls before painting, and freshly painted after" },
        paras: ["Walk around your home in daylight and check for these signs:"],
        items: [
          { title: "Peeling or Flaking Paint", paras: ["Usually caused by moisture behind the paint or by painting over a dusty, unprimed surface. Scraping and repainting without fixing the cause will not last."] },
          { title: "Damp Patches and Efflorescence", paras: ["Dark patches or white, powdery salt deposits mean water is getting into the wall. The leak or seepage must be treated before painting."] },
          { title: "Hairline Cracks", paras: ["Small cracks appear as plaster shrinks or the building settles. They should be filled with a crack filler and primed before the new coat."] },
          { title: "Fading and Chalking", paras: ["Sun exposure breaks down paint over time, especially on exteriors. If your hand turns white when you rub the wall, the paint has chalked."] },
          { title: "Fungus and Algae", paras: ["Black or green spots in bathrooms, kitchens and on exterior walls point to dampness. They need an anti-fungal wash before repainting."] },
          { title: "Stains That Won't Wash Off", paras: ["Old, non-washable paint holds on to stains. A washable emulsion makes everyday cleaning much easier."] },
          { title: "It Has Been 5+ Years", paras: ["Most interior paints look tired after 5–7 years and exteriors after 4–6, depending on the weather and the paint used."] },
        ],
      },
      {
        heading: "Why Surface Preparation Matters",
        paras: [
          "Most paint problems come back because the wall was not prepared properly. A good repaint starts with checking for dampness, scraping loose paint, filling cracks, sanding and applying primer.",
          "At Brikon, every job starts with a free site inspection where we check your walls with a moisture meter and tell you exactly what preparation they need. You can also get a quick estimate with our [painting cost calculator](/resources/tools/paint-quotation).",
        ],
      },
    ],
    faqs: [
      { q: "How often should I repaint my home?", a: "Interiors every 5–7 years and exteriors every 4–6 years is a good rule, sooner if you see peeling, damp patches or fading." },
      { q: "Can I paint over peeling paint?", a: "No. The loose paint must be scraped off, the cause (usually moisture) fixed, and the surface primed, otherwise the new paint will peel too." },
      { q: "Do hairline cracks mean my wall is weak?", a: "Usually not. Most hairline cracks come from plaster shrinkage. Wide or growing cracks should be checked by an expert." },
    ],
  },
  {
    slug: "terrace-waterproofing-before-monsoon",
    title: "Terrace Waterproofing: Why You Should Do It Before the Monsoon",
    excerpt: "A small leak on the terrace becomes a big repair inside. Here is how terrace waterproofing works and when to do it.",
    category: "Waterproofing",
    tags: ["Terrace waterproofing", "Monsoon care"],
    author: "Brikon Team",
    date: "2026-11-26",
    cover: { src: "/services/waterProofingServices.webp", alt: "Modern home exterior in the rain at dusk" },
    intro:
      "Your terrace takes the full force of sun and rain every day. Over time, tiny cracks let water in, and by the time you see a damp patch on the ceiling below, the damage has already spread. Waterproofing the terrace before the monsoon is one of the best investments you can make in your home.",
    sections: [
      {
        heading: "How Water Gets In",
        image: { src: "/misc/wip1.jpeg", alt: "Expert checking a wall for dampness" },
        paras: [
          "Concrete and plaster are porous. Heat in summer makes them expand and crack; rain then seeps through these cracks, around drain outlets and at the joints where the terrace meets the parapet walls.",
          "The water travels through the slab and shows up as damp patches, peeling paint and even fungus on the ceilings and walls below.",
        ],
      },
      {
        heading: "The Waterproofing Process",
        paras: ["A lasting terrace waterproofing job follows these steps:"],
        items: [
          { title: "Inspection", paras: ["We check the slab, drains and joints, and use a moisture meter to find where water is getting in."] },
          { title: "Surface Preparation", paras: ["The surface is cleaned, loose material removed and cracks opened up and filled."] },
          { title: "Primer and Coating", paras: ["A primer is applied, followed by a flexible waterproof coating that bridges hairline cracks and reflects heat."] },
          { title: "Joints and Drains", paras: ["Extra layers go on the corners, parapet joints and around drain outlets, where most leaks start."] },
        ],
      },
      {
        heading: "When Is the Best Time?",
        paras: [
          "The ideal time is the dry season, from late winter to early summer, so the surface is completely dry and the coating can cure properly before the rains.",
          "See our [waterproofing solutions](/services/waterproofing-solutions) for terraces, bathrooms and walls, or book a free inspection.",
        ],
      },
    ],
    faqs: [
      { q: "How long does terrace waterproofing last?", a: "A good system lasts several years, depending on the product, the surface preparation and the weather. Regular checks before each monsoon help it last longer." },
      { q: "Can waterproofing be done during the monsoon?", a: "It is best avoided. The surface must be completely dry for the coating to bond and cure properly." },
      { q: "Will waterproofing also reduce heat?", a: "Many terrace coatings are white and heat-reflective, which can help keep the rooms below a little cooler in summer." },
    ],
  },
  {
    slug: "pu-vs-melamine-wood-finish",
    title: "PU vs Melamine Wood Finish: Which Is Right for Your Furniture?",
    excerpt: "Both protect and beautify wood, but they differ in durability, look and cost. Here is how to choose.",
    category: "Wood Finishes",
    tags: ["Wood polish", "PU finish"],
    author: "Brikon Team",
    date: "2026-11-18",
    cover: { src: "/services/woodSolutions.webp", alt: "Wooden wall panels and a carved wooden sculpture in a modern room" },
    intro:
      "Wood finishes protect your furniture, doors and panelling from scratches, stains and moisture while bringing out the grain. The two most popular choices in Indian homes are PU and melamine. Here is how they compare and where each works best.",
    sections: [
      {
        heading: "What Is a PU Finish?",
        paras: [
          "PU (polyurethane) forms a tough, flexible film over the wood. It resists scratches, heat, water and stains, and stays clear for years without yellowing.",
          "It is available in high gloss, satin and matt, and in interior and exterior grades. PU is ideal for dining tables, kitchen shutters, main doors and anything that gets heavy use.",
        ],
      },
      {
        heading: "What Is a Melamine Finish?",
        paras: [
          "Melamine gives a smooth, satin finish that brings out the natural grain beautifully and dries fast. It costs less than PU but is less resistant to heat, water and scratches.",
          "It is a good value choice for wardrobes, bed frames, panelling and furniture that is not handled heavily.",
        ],
      },
      {
        heading: "Quick Comparison",
        paras: [],
        list: [
          "**Durability:** PU is tougher and more water- and heat-resistant.",
          "**Look:** Both enhance the grain; PU offers a deeper, glass-like gloss.",
          "**Cost:** Melamine is more budget-friendly.",
          "**Outdoors:** Only exterior-grade PU should be used on main doors and outdoor wood.",
        ],
      },
      {
        heading: "Getting a Lasting Finish",
        paras: [
          "Whichever you choose, the result depends on preparation: sanding, filling, staining and sanding between coats. Our [wood solutions](/services/wood-solutions) team handles the whole process, with furniture and floors covered and the site cleaned afterwards.",
        ],
      },
    ],
    faqs: [
      { q: "Which is better for a kitchen: PU or melamine?", a: "PU, because it resists heat, water and stains much better." },
      { q: "Can PU be applied over an old melamine finish?", a: "Yes, after the old finish is sanded and prepared properly. Our team checks the surface first." },
      { q: "How long does a PU finish last?", a: "With normal care, a good PU finish keeps its look for many years indoors. Outdoor wood should be checked every year." },
    ],
  },
  {
    slug: "how-to-prepare-your-home-for-painting",
    title: "How to Prepare Your Home for Painting: A Checklist",
    excerpt: "A little preparation makes painting faster, cleaner and stress-free. Here is what to do before the painters arrive.",
    category: "DIY",
    tags: ["Home painting", "Checklist"],
    author: "Brikon Team",
    date: "2026-11-08",
    cover: { src: "/misc/wip3.jpeg", alt: "Painter preparing a wall while furniture is covered with plastic sheets" },
    intro:
      "Whether you are painting one room or the whole house, a little planning before the painters arrive makes the job faster, cleaner and less disruptive. Use this checklist to get your home ready.",
    sections: [
      {
        heading: "Before the Painters Arrive",
        image: { src: "/misc/wip2.jpeg", alt: "Furniture covered with plastic sheets before painting" },
        paras: ["A few simple steps help the work start on time:"],
        list: [
          "Pack away valuables, photo frames, décor and fragile items.",
          "Clear wardrobes and shelves on the walls being painted.",
          "Decide your colours in advance, or book a colour consultation.",
          "Plan where the family will stay if bedrooms are being painted.",
          "Keep pets away from the work area.",
        ],
      },
      {
        heading: "What the Painting Team Should Handle",
        paras: [
          "A professional team should take care of moving heavy furniture to the centre of the room, covering floors and furniture, masking switches, windows and fittings, and checking the walls for damp and cracks before painting.",
          "At Brikon, all of this is included, along with cleanup after the job. See [how we transform homes](/#process).",
        ],
      },
      {
        heading: "After the Painting",
        image: { src: "/misc/wip5.jpeg", alt: "Brikon supervisor walking a family through their freshly painted room" },
        paras: [
          "Keep windows open for ventilation, avoid hanging frames for a couple of days while the paint cures, and do a walkthrough with the supervisor to point out any touch-ups.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to empty the room completely?", a: "No. Remove small items and valuables; the painting team moves and covers large furniture." },
      { q: "Can I stay at home during painting?", a: "Yes, especially with low-odour paints. Keep rooms ventilated and stay out of the room being painted." },
      { q: "How soon can I hang frames again?", a: "Wait at least 2–3 days so the paint has time to cure." },
    ],
  },
  {
    slug: "exterior-paint-guide-for-indian-weather",
    title: "Exterior Paint Guide: Protecting Your Home From Sun and Rain",
    excerpt: "Indian weather is tough on exteriors. Here is how to choose paint that stays bright through summers and monsoons.",
    category: "Decor",
    tags: ["Exterior paint", "Weatherproofing"],
    author: "Brikon Team",
    date: "2026-10-30",
    cover: { src: "/services/exteriorPainting.webp", alt: "Freshly painted white two-storey house exterior" },
    intro:
      "The outside of your home faces strong sun, heavy rain, dust and pollution all year. The right exterior paint keeps it looking fresh and protects the walls underneath. Here is what to look for.",
    sections: [
      {
        heading: "What Makes a Good Exterior Paint",
        image: { src: "/services/exteriorBeforeAfter.webp", alt: "House exterior before and after repainting" },
        paras: ["Look for these properties when choosing an exterior paint:"],
        items: [
          { title: "UV Resistance", paras: ["Keeps colours from fading in strong sunlight."] },
          { title: "Water Resistance", paras: ["Stops rain from soaking into the walls and causing damp patches inside."] },
          { title: "Anti-Algal and Anti-Fungal", paras: ["Prevents the black and green growth common after the monsoon."] },
          { title: "Crack Bridging", paras: ["Flexible coats cover hairline cracks so water cannot get in."] },
        ],
      },
      {
        heading: "Choosing Exterior Colours",
        paras: [
          "Lighter shades reflect heat and hide dust well; deeper shades look rich but may fade faster in strong sun. A popular approach is a light main colour with a deeper shade for trims, pillars or a feature section.",
          "Explore our [exterior painting service](/services/brikon-paints-painting-service/exterior-paints-and-textures) or try colours from our shade cards.",
        ],
      },
    ],
    faqs: [
      { q: "When is the best time to paint the exterior?", a: "October to March is ideal in most of India: dry weather lets the paint cure properly." },
      { q: "How many coats does an exterior need?", a: "Usually a primer and two finish coats, depending on the paint and the wall's condition." },
    ],
  },
];

export const getBlog = (slug: string) => BLOGS.find((b) => b.slug === slug);

/** "2026-12-04" -> "04 DEC 2026" */
export const blogDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).toUpperCase();

/** Id of a section heading, for the table of contents */
export const sectionId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
