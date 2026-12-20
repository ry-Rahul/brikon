// Blog posts. Add a post by adding an object to BLOGS: it gets its own page at /blogs/<slug>
// and appears on /blogs automatically. In paragraphs, write [link text](/path) to make a link
// and **text** for bold.
import type { FaqItem } from "@/components/FAQ";

export const BLOG_CATEGORIES = ["Paint Guides", "DIY", "Decor", "Colour Ideas", "Painting Problems", "Waterproofing", "Wood Finishes"] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogImage = { src: string; alt: string };

export type BlogSection = {
  /** Heading shown in the article and in the table of contents */
  heading: string;
  /** Shown beside the heading and first paragraph */
  image?: BlogImage;
  /** A colour chip shown under the heading, for colour guides */
  swatch?: { hex: string; label: string };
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
    slug: "calming-wall-colours-for-home",
    title: "7 Calming Wall Colours for a Peaceful, Relaxing Home",
    excerpt: "Soft greens, airy blues, warm neutrals and gentle pastels: the calming wall colours that make a home feel restful, and how to use them in every room.",
    category: "Colour Ideas",
    tags: ["Calming colours", "Bedroom colours", "Wall colour ideas"],
    author: "Brikon Team",
    date: "2026-12-18",
    cover: { src: "/colour-rooms/bk-5202.webp", alt: "Living room with soft mint green walls, a cream sofa and an arched doorway" },
    intro:
      "Your walls are the biggest surface in any room, so their colour quietly sets the mood every time you walk in. Bright, saturated shades bring energy, while soft, muted ones help you slow down and switch off. If you want your home to feel like a place to unwind, these seven calming wall colours are a great place to start, along with tips on where to use them and what to pair them with.",
    sections: [
      {
        heading: "How wall colours affect the way a room feels",
        paras: [
          "Colour does not change a room's size or temperature, but it does change how we experience it. Three things decide whether a colour feels calm or lively:",
        ],
        items: [
          { title: "Saturation", paras: ["Muted, greyed-down colours feel calmer than pure, bright ones. A dusty sage is more restful than a lime green, even though both are greens."] },
          { title: "Lightness", paras: ["Light shades reflect more light and make rooms feel open and airy. Very dark shades feel cosy and enclosing, which can be calming too, but in smaller doses."] },
          { title: "Undertone", paras: ["Cool colours (blues, greens, lavenders) feel fresh and quiet. Warm colours (beiges, peaches, blushes) feel soft and welcoming. Both can be calming when they are gentle enough."] },
        ],
      },
      {
        heading: "Sage green",
        swatch: { hex: "#b9c9ad", label: "Soft sage" },
        image: { src: "/colour-rooms/bk-5204.webp", alt: "Living room painted in soft sage green" },
        paras: [
          "Green is the colour of leaves and open spaces, so it naturally feels fresh and restful. A greyed **sage green** is one of the most calming wall colours you can choose: it is soft enough to fade into the background but still has character.",
          "It works beautifully with natural wood, cane, linen and indoor plants, and it suits both modern and traditional homes. Explore more shades in our [green wall colours](/colour-catalogue/green-wall-colours).",
        ],
        list: ["Best for: bedrooms, living rooms, study rooms", "Pair with: warm whites, oak or teak wood, terracotta pots"],
      },
      {
        heading: "Airy powder blue",
        swatch: { hex: "#c9dcea", label: "Powder blue" },
        image: { src: "/colour-rooms/bk-2103.webp", alt: "Living room painted in light powder blue" },
        paras: [
          "Pale blue feels like a clear sky or calm water. It is cool and quiet, which makes it a favourite for rooms where you want to rest or focus. Light blues also make small rooms feel larger and are a good choice for hot, sunny rooms because they feel visually cooler.",
          "Keep it soft and slightly grey for the calmest effect; bright aqua and turquoise are more energetic. See more in our [blue wall colours](/colour-catalogue/blue-wall-colours).",
        ],
        list: ["Best for: bedrooms, bathrooms, kids' rooms", "Pair with: crisp white trims, light wood, navy or rust accents"],
      },
      {
        heading: "Soft dove grey",
        swatch: { hex: "#d5d8d8", label: "Dove grey" },
        image: { src: "/colour-rooms/bk-1104.webp", alt: "Living room painted in light dove grey" },
        paras: [
          "A light, warm-leaning grey is the ultimate calm neutral. It is less stark than pure white, hides marks better, and lets furniture, art and plants stand out. Greys with a slight warm or green undertone feel cosier than icy blue-greys.",
          "Warm yellow lighting in the evening gives grey walls a soft glow. Browse our [grey wall colours](/colour-catalogue/grey-wall-colours) for options.",
        ],
        list: ["Best for: living rooms, home offices, hallways", "Pair with: dark wood, brass, mustard or emerald cushions"],
      },
      {
        heading: "Warm beige and sand",
        swatch: { hex: "#eadcc2", label: "Warm sand" },
        image: { src: "/colour-rooms/bk-3102.webp", alt: "Living room painted in warm beige" },
        paras: [
          "Earthy beiges and sandy neutrals bring warmth without being loud. They feel grounded and welcoming, which is why they are so popular for living and dining rooms. At night, under warm lights, they create a cosy, relaxed mood.",
          "Choose a beige with a gentle pink or peach undertone for a softer look, or a greige for a more modern feel. Find more in our [brown and beige wall colours](/colour-catalogue/brown-wall-colours).",
        ],
        list: ["Best for: living rooms, dining rooms, bedrooms", "Pair with: cream fabrics, cane, olive green and deep brown"],
      },
      {
        heading: "Gentle lavender",
        swatch: { hex: "#d6cde3", label: "Pale lavender" },
        image: { src: "/colour-rooms/bk-6103.webp", alt: "Living room painted in soft lavender" },
        paras: [
          "Lavender sits between calming blue and warm pink, so it feels peaceful yet soft. A pale, greyed lavender is lovely in bedrooms and quiet corners like a reading nook or prayer room.",
          "Avoid strong purples if calm is the goal; keep the shade light and dusty. Explore our [purple wall colours](/colour-catalogue/purple-wall-colours).",
        ],
        list: ["Best for: bedrooms, girls' rooms, meditation spaces", "Pair with: white, silver-grey, sage green and soft gold"],
      },
      {
        heading: "Soft blush pink",
        swatch: { hex: "#f1ddd5", label: "Blush" },
        image: { src: "/colour-rooms/bk-6202.webp", alt: "Living room painted in very soft blush pink" },
        paras: [
          "Pink is full of energy when it is bright, but a pale, slightly earthy blush is warm, gentle and surprisingly versatile. It is not just a colour for girls' rooms: blush walls look elegant in living rooms and bedrooms when paired with natural materials.",
          "Look for a pink with a hint of beige so it reads as a soft neutral. See more in our [pink wall colours](/colour-catalogue/pink-wall-colours).",
        ],
        list: ["Best for: bedrooms, living rooms, dressing areas", "Pair with: beige, terracotta, olive green and brass"],
      },
      {
        heading: "Warm off-white",
        swatch: { hex: "#f4eee2", label: "Warm white" },
        image: { src: "/colour-rooms/bk-7202.webp", alt: "Living room painted in warm off-white" },
        paras: [
          "Sometimes the calmest choice is the simplest. A warm off-white makes rooms feel bright, open and uncluttered, and it never goes out of style. Unlike a stark brilliant white, a creamy off-white feels soft and lived-in.",
          "It is also the easiest colour to pair with anything, so you can change your décor around it for years. Browse our [off-white wall colours](/colour-catalogue/off-white-wall-colours).",
        ],
        list: ["Best for: any room, especially small or dark ones", "Pair with: wood, rattan, linen and any accent colour"],
      },
      {
        heading: "Which calming colour suits which room",
        paras: ["Use this as a quick guide when planning your home:"],
        list: [
          "**Bedroom:** sage green, powder blue, lavender or blush, for rest and better sleep",
          "**Living room:** warm beige, dove grey or sage, which feel welcoming and easy to decorate around",
          "**Kids' room:** powder blue, soft green or pale peach, calm but still cheerful",
          "**Study or home office:** sage green or dove grey, which help you focus without distraction",
          "**Bathroom:** powder blue, sea green or warm white, for a fresh, spa-like feel",
          "**Small or dark rooms:** warm off-white or a very light blue to bounce light around",
        ],
      },
      {
        heading: "Tips to make calming colours work",
        paras: ["A calming colour can still feel off if it is used the wrong way. Keep these tips in mind:"],
        items: [
          { title: "Test before you commit", paras: ["Paint a large sample patch on two walls and look at it in the morning, afternoon and under evening lights. Colours shift a lot with light."] },
          { title: "Choose a soft finish", paras: ["A matt or low-sheen finish feels calmer than gloss because it does not create glare. For finishes and paint types, read our guide to the [best paint for interior walls](/blogs/best-paint-for-interior-walls)."] },
          { title: "Keep the palette small", paras: ["Use one main wall colour, one supporting shade and one accent. Too many colours in one room feels busy, however soft each one is."] },
          { title: "Use warm lighting at night", paras: ["Warm white bulbs (around 2700K to 3000K) make most calming colours look soft and cosy in the evening."] },
          { title: "Do not forget the ceiling", paras: ["A ceiling one or two shades lighter than the walls, or a warm white, keeps the room feeling open and restful."] },
        ],
      },
      {
        heading: "Get help choosing your colours",
        paras: [
          "Not sure which shade will work in your light? Browse the full [Brikon colour catalogue](/colour-catalogue) for ideas, then [book a free site visit](/services/brikon-paints-painting-service/interior-paints-and-textures). Our expert can bring shade cards, test colours on your walls and give you an itemised quote. You can also estimate your budget with the [painting cost calculator](/resources/tools/paint-quotation).",
        ],
      },
    ],
    faqs: [
      { q: "What is the most calming colour for a bedroom?", a: "Soft, muted shades work best: sage green, powder blue, pale lavender and warm greige are all popular choices. Keep them light and slightly greyed rather than bright." },
      { q: "Which shade of green is most calming?", a: "Greyed, muted greens like sage, eucalyptus and soft mint are the most restful. Bright lime and emerald greens are more energetic." },
      { q: "Are dark colours ever calming?", a: "Yes. Deep navy, forest green or charcoal can feel cosy and enclosing, especially in bedrooms and dens. Use them on one wall or in larger rooms with good light so the space does not feel cramped." },
      { q: "Which colours feel calming at night?", a: "Warm neutrals like beige, taupe and warm grey look soft and cosy under warm evening lighting. Pair them with dimmable, warm white bulbs for the best effect." },
    ],
  },
  {
    slug: "white-tile-adhesive-for-white-floors-and-walls",
    title: "White Tile Adhesive: Why White Floors & Walls Need It",
    excerpt: "Grey adhesive can dull white marble and light tiles from below. Here is why white tile adhesive keeps white floors and walls bright, and how to use it well.",
    category: "Decor",
    tags: ["White tile adhesive", "Marble flooring", "Tiling"],
    author: "Brikon Team",
    date: "2026-12-18",
    cover: { src: "/waterproof/waterproffingImg.jpg", alt: "Cutaway view of a two-storey home showing a tiled bathroom, living room and kitchen" },
    intro:
      "White marble, light vitrified tiles and translucent stone make a home look clean, calm and open. But the material under the tile matters as much as the tile itself. Ordinary grey adhesive can show through light stone, leave dark lines at the joints and make a brand-new white floor look a shade duller. This guide explains why white floors and walls look best with a white tile adhesive, and what to check before your tiling work starts.",
    sections: [
      {
        heading: "Why white floors and walls are so popular",
        paras: ["White and light-coloured stone and tiles stay in demand because they work in almost any home:"],
        items: [
          { title: "Rooms look bigger", paras: ["Light, continuous surfaces make small rooms, passages and bathrooms feel more open. With fewer visual breaks, the eye reads the space as larger than it is."] },
          { title: "More natural light", paras: ["Polished white marble and glossy tiles reflect daylight and lamp light around the room, so spaces feel brighter and you need fewer lights during the day."] },
          { title: "A timeless look", paras: ["White never really goes out of style. It suits modern, classic and minimal interiors, and it lets you change wall colours and furniture later without redoing the floor."] },
          { title: "A seamless finish", paras: ["Well-laid white marble or large tiles with thin joints can look like one continuous surface, which gives a premium, polished feel."] },
        ],
      },
      {
        heading: "The problem with grey adhesive under white surfaces",
        paras: [
          "Most standard tile adhesives and traditional cement-sand mortar are grey, because they are made with ordinary grey cement. Under dark or opaque tiles this does not matter. Under white and light materials it often does.",
          "**Natural stone like white marble is slightly translucent and porous.** A grey bed underneath can show through as a dull, patchy or greyish tint, especially in thinner slabs and under strong light. Moisture from a wet cement bed can also carry stains up into the stone.",
          "**With light tiles, the problem shows at the edges.** Grey adhesive squeezes into the joints and around the tile edges, so the grout lines look darker and uneven even when you use white grout.",
          "The result is a white floor that never looks quite as white as the sample in the showroom.",
        ],
      },
      {
        heading: "What white tile adhesive is",
        paras: [
          "White tile adhesive is a ready-mix, cement-based adhesive made with **white cement** instead of grey cement, plus polymers that improve grip and flexibility. You mix it with water on site and apply it in a thin, even bed with a notched trowel.",
          "Because the bed underneath is white, it does not darken translucent stone or light tiles, and any adhesive that reaches the joints blends in with white or light grout.",
        ],
      },
      {
        heading: "Benefits of using white tile adhesive",
        paras: ["Apart from keeping the colour true, a good polymer-modified white adhesive has practical advantages over the old sand-cement method:"],
        list: [
          "Keeps white marble, onyx and light tiles bright, with no grey shadow from below",
          "Cleaner, even-looking joints with white or light-coloured grout",
          "Strong bond for heavy, large-format and low-porosity tiles like vitrified and porcelain",
          "Thin-bed application, so floors are not raised much and walls carry less weight",
          "Less water in the bed, which lowers the risk of staining and efflorescence on stone",
          "Ready to mix and apply, with more consistent results than site-made mortar",
          "Works on floors and walls, indoors and in wet areas like bathrooms and kitchens",
        ],
      },
      {
        heading: "Where to use white tile adhesive",
        paras: ["Use a white adhesive wherever the finished surface is white, light or translucent:"],
        list: [
          "White marble floors and staircases, including Makrana and Italian marble",
          "White or light vitrified and porcelain tiles in living rooms and bedrooms",
          "Glass mosaic and translucent tiles in bathrooms and feature walls",
          "Bathroom and kitchen walls with white or pastel tiles",
          "Onyx and other backlit or light-coloured natural stone",
        ],
      },
      {
        heading: "Tips for a long-lasting white tiled finish",
        paras: ["The adhesive is only one part of a good tiling job. These steps keep white surfaces looking new for longer:"],
        items: [
          { title: "Fix damp before you tile", paras: ["Moisture rising through a floor or seeping through a wall can stain light stone and loosen tiles. In bathrooms, terraces and ground floors, get [waterproofing](/services/waterproofing-solutions) done before the tiles go down."] },
          { title: "Prepare the surface", paras: ["The base should be clean, level and free of dust, oil and loose plaster. An uneven base leads to hollow spots and cracked tiles."] },
          { title: "Choose the right grade of adhesive", paras: ["Large-format tiles, vitrified tiles, wall cladding and heavy stone need a higher-grade, polymer-modified adhesive. Check the pack for the tile type and size it is rated for."] },
          { title: "Get full coverage", paras: ["Apply adhesive to both the floor and the back of large tiles or slabs so there are no gaps underneath. Hollow areas sound dull when tapped and are the first to crack."] },
          { title: "Clean joints and use matching grout", paras: ["Wipe away extra adhesive from the joints before it sets, then fill them with a white or colour-matched grout. Epoxy grout resists stains best in kitchens and bathrooms."] },
          { title: "Seal natural stone", paras: ["Marble is porous. A stone sealer after laying and polishing helps it resist tea, oil and water stains."] },
        ],
      },
    ],
    faqs: [
      { q: "Can I use grey tile adhesive for white tiles?", a: "For fully opaque, glazed tiles it can work, but grey adhesive often shows at the edges and darkens the joints. For white marble, translucent stone, glass mosaic and light tiles, a white adhesive gives a much cleaner finish." },
      { q: "Is white tile adhesive stronger than cement mortar?", a: "A polymer-modified white adhesive bonds better than traditional sand-cement mortar, especially with low-porosity vitrified and porcelain tiles, which do not grip well on plain cement." },
      { q: "Can white tile adhesive be used in bathrooms?", a: "Yes. Cement-based polymer adhesives are suitable for wet areas, but the floor and walls should be waterproofed first. Adhesive alone is not a waterproofing layer." },
      { q: "Why does my white marble look yellow or grey after laying?", a: "This is usually caused by a grey or wet cement bed showing through the stone, or by moisture carrying stains up from below. Using white adhesive, fixing damp first and sealing the marble helps prevent it." },
    ],
  },
  {
    slug: "wall-paint-price-per-sq-ft",
    title: "Wall Painting Cost per Sq Ft in 2026: Rates, Examples & How to Save",
    excerpt: "What wall painting really costs per sq ft in Noida & NCR, how to work out your paintable area, and worked examples for 1, 2 and 3 BHK homes.",
    category: "Paint Guides",
    tags: ["Wall paint price", "Painting cost", "Per sq ft rate"],
    author: "Brikon Team",
    date: "2026-12-15",
    cover: { src: "/misc/ppp3.jpeg", alt: "Brikon expert explaining an itemised painting quotation to a homeowner" },
    intro:
      "\"How much will it cost to paint my house?\" is the first question almost every homeowner asks. The honest answer depends on how much wall you have, the paint you choose and the condition of the walls. This guide explains how painting is priced per square foot, gives you the rates we use, and walks through real examples so you can estimate your own budget before you call anyone.",
    sections: [
      {
        heading: "How painting is priced: per sq ft of paintable area",
        paras: [
          "Painters quote per square foot of **paintable area**, not the carpet area of your home. Paintable area is the total surface of the walls and ceilings that get painted, so it is always much larger than the floor area.",
          "A quick rule of thumb: for interiors, paintable area is roughly **3 to 3.5 times the carpet area** (walls plus ceilings, minus doors and windows). For exteriors it is about **2 to 2.5 times** the plot or built-up area, depending on how many floors the building has.",
        ],
        list: [
          "1 BHK (about 550 sq ft carpet): roughly 1,900 sq ft of paintable area",
          "2 BHK (about 1,000 sq ft carpet): roughly 3,500 sq ft of paintable area",
          "3 BHK (about 1,400 sq ft carpet): roughly 4,900 sq ft of paintable area",
        ],
      },
      {
        heading: "Wall painting rates per sq ft",
        paras: [
          "These are the labour plus material rates Brikon uses for a **repaint** (walls in reasonable condition). They include surface cleaning, minor crack filling, one coat of primer where needed and two coats of paint.",
          "For **fresh painting** on new plaster, add about 35%, because new walls need putty, sanding and an extra primer coat.",
        ],
        items: [
          { title: "Economy: about ₹14 per sq ft", paras: ["Good-quality emulsion with a smooth matt finish. Ideal for rental homes, quick refreshes and ceilings."] },
          { title: "Premium: about ₹20 per sq ft", paras: ["Washable, low-odour emulsion with a soft sheen. The best value for most bedrooms and living rooms."] },
          { title: "Luxury: about ₹28 per sq ft", paras: ["Top-end, stain-resistant paint with a rich finish that lasts longer. Ideal for living rooms, kids' rooms and high-traffic walls."] },
        ],
      },
      {
        heading: "Worked examples",
        paras: [
          "Here is what a full interior repaint usually costs at each level, using the paintable areas above:",
        ],
        list: [
          "1 BHK: about ₹27,000 (Economy), ₹38,000 (Premium) or ₹53,000 (Luxury)",
          "2 BHK: about ₹49,000 (Economy), ₹70,000 (Premium) or ₹98,000 (Luxury)",
          "3 BHK: about ₹69,000 (Economy), ₹98,000 (Premium) or ₹1,37,000 (Luxury)",
          "For your exact home, use our [painting cost calculator](/resources/tools/paint-quotation): it takes under a minute.",
        ],
      },
      {
        heading: "What changes the price",
        paras: ["Two homes of the same size can have quite different quotes. These are the main reasons:"],
        items: [
          { title: "Wall condition", paras: ["Cracks, peeling paint and damp patches need repair before painting. Damp walls may need [waterproofing](/services/waterproofing-solutions) first, or the new paint will fail again."] },
          { title: "Putty and primer", paras: ["Full-wall putty gives a glass-smooth finish but adds labour and material. Repaints on sound walls often need only touch-up putty."] },
          { title: "Colour change", paras: ["Going from a dark colour to a light one usually needs an extra coat."] },
          { title: "Textures, wood and metal", paras: ["Feature-wall textures, [wood polish](/services/wood-solutions) and grill or gate enamel are priced separately."] },
          { title: "Furniture and access", paras: ["Fully furnished homes take longer to mask and protect. High ceilings and double-height walls need scaffolding."] },
        ],
      },
      {
        heading: "How to save money without cutting corners",
        paras: ["A cheaper quote is not always cheaper over time. These tips keep the cost down and the finish good:"],
        list: [
          "Use Premium paint in living areas and Economy on ceilings and store rooms",
          "Fix leaks and damp before painting so you do not pay to repaint in a year",
          "Repaint every 5 to 7 years, before walls start peeling, to avoid full putty work",
          "Ask for an itemised written quote so you can compare like with like",
          "Paint in the dry months (October to March in NCR) when walls dry faster",
        ],
      },
    ],
    faqs: [
      { q: "What is the painting cost per sq ft in Noida?", a: "For a repaint with good-quality emulsion, expect roughly ₹14 to ₹28 per sq ft of paintable area, including labour and material. Fresh painting on new plaster costs about 35% more because of putty and primer." },
      { q: "How do I calculate the paintable area of my home?", a: "Multiply your carpet area by about 3 to 3.5 for interiors (walls and ceilings). A 1,000 sq ft 2 BHK has around 3,500 sq ft of paintable area." },
      { q: "How much does it cost to paint a 2 BHK flat?", a: "A full interior repaint of a typical 2 BHK costs about ₹49,000 to ₹98,000 depending on the paint you choose and the condition of the walls." },
      { q: "Is the site visit and quote free?", a: "Yes. Brikon's expert visits, checks your walls for damp and cracks, and gives you a written, itemised quote at no cost." },
    ],
  },
  {
    slug: "best-paint-for-interior-walls",
    title: "Best Paint for Interior Walls: Types, Finishes & Room-by-Room Picks",
    excerpt: "Emulsion or distemper? Matt or satin? A clear guide to choosing the best paint for every room in your home.",
    category: "Paint Guides",
    tags: ["Interior paint", "Wall paint types", "Paint finishes"],
    author: "Brikon Team",
    date: "2026-12-14",
    cover: { src: "/services/interiorPainting.webp", alt: "Living room with a freshly painted terracotta feature wall" },
    intro:
      "Walk into any paint shop and you will be shown dozens of options. The good news is that choosing the right interior paint comes down to three simple questions: what type of paint, what finish, and which room it is for. Here is how to answer each one.",
    sections: [
      {
        heading: "Types of interior wall paint",
        paras: ["Most interior walls in Indian homes are painted with one of these:"],
        items: [
          { title: "Acrylic emulsion", paras: ["Water-based, low-odour and washable. Emulsion is the best all-round choice for living rooms, bedrooms and kids' rooms. Better grades resist stains and can be wiped clean."] },
          { title: "Distemper", paras: ["The most affordable option. It gives a flat, chalky finish but is not washable and fades sooner, so it suits store rooms, ceilings and rental flats on a tight budget."] },
          { title: "Enamel", paras: ["Oil- or water-based paint that dries hard and glossy. It is used mainly on doors, windows, grills and wood, not on whole walls."] },
          { title: "Texture and special-effect paints", paras: ["Used to create feature walls with patterns, metallic sheens or a stone-like look."] },
        ],
      },
      {
        heading: "Choosing the right finish (sheen)",
        paras: ["The finish decides how the wall looks and how easy it is to clean:"],
        list: [
          "**Matt:** no shine, hides small wall flaws well. Great for living rooms and bedrooms.",
          "**Satin / eggshell:** a soft glow and easier to wipe. Good for kids' rooms, passages and dining areas.",
          "**Gloss / semi-gloss:** shiny and very easy to clean, but it shows every bump. Best for doors, trims and kitchen walls.",
        ],
      },
      {
        heading: "Best paint for each room",
        paras: ["Use this as a quick guide:"],
        items: [
          { title: "Living room", paras: ["Premium washable emulsion in matt or soft sheen. It is the room guests see, so it is worth the better grade. A [texture feature wall](/services/brikon-paints-painting-service/interior-paints-and-textures) adds character."] },
          { title: "Bedrooms", paras: ["Low-odour emulsion in matt. Calm, soft colours help the room feel restful."] },
          { title: "Kids' rooms", paras: ["Stain-resistant, washable emulsion with a satin finish, so crayon and handprints wipe off."] },
          { title: "Kitchen", paras: ["A washable paint that resists grease and moisture, in satin or semi-gloss."] },
          { title: "Bathroom", paras: ["Anti-fungal paint over a damp-proof primer, because steam encourages mould."] },
          { title: "Ceilings", paras: ["Flat white emulsion or ceiling paint: it reflects light and hides marks."] },
        ],
      },
      {
        heading: "Don't skip primer and putty",
        paras: [
          "Even the best paint fails on a badly prepared wall. Putty fills dents and gives a smooth base; primer helps the paint stick and makes the colour even. On new walls both are essential; on repaints, damaged patches need touch-up putty and primer.",
          "If a wall has damp patches, treat the damp first. Paint cannot stop water coming through: read [how to fix damp walls](/blogs/how-to-fix-damp-walls) before you repaint.",
        ],
      },
      {
        heading: "Colour tips before you buy",
        paras: [
          "Colours look different on a big wall than on a small chip, and they change with daylight and lamps. Test a sample patch, look at it morning and evening, and browse our [wall colour catalogue](/colour-catalogue) to see shades on a wall first. Our guide on [choosing wall colours for every room](/blogs/how-to-choose-wall-colours-for-every-room) can help too.",
        ],
      },
    ],
    faqs: [
      { q: "Which paint is best for interior walls?", a: "For most rooms, a washable acrylic emulsion is the best choice: it is low-odour, durable and easy to clean. Choose a premium grade for living rooms and kids' rooms." },
      { q: "Is emulsion better than distemper?", a: "Yes, for most homes. Emulsion is washable and lasts 5 to 7 years, while distemper is cheaper but marks easily and fades in 2 to 3 years." },
      { q: "Matt or satin: which finish should I choose?", a: "Matt hides wall flaws and looks elegant in living rooms and bedrooms. Satin is easier to wipe and suits kids' rooms, passages and dining areas." },
      { q: "How many coats of paint do interior walls need?", a: "Usually one coat of primer and two coats of paint. A big colour change, especially dark to light, may need a third coat." },
    ],
  },
  {
    slug: "how-to-fix-damp-walls",
    title: "How to Fix Damp Walls: Causes, Signs and Lasting Solutions",
    excerpt: "Peeling paint, white salt marks and a musty smell? Find out what is causing the damp in your walls and how to fix it properly.",
    category: "Waterproofing",
    tags: ["Damp walls", "Wall seepage", "Waterproofing"],
    author: "Brikon Team",
    date: "2026-12-12",
    cover: { src: "/misc/wip4.jpeg", alt: "Painter applying primer to a wall after damp repair" },
    intro:
      "Damp walls are one of the most common problems in homes across Noida and NCR, especially after the monsoon. Painting over them only hides the problem for a few weeks. To fix damp for good, you need to find where the water is coming from and stop it at the source. Here is how.",
    sections: [
      {
        heading: "Signs your wall is damp",
        paras: ["Look out for these early warnings:"],
        list: [
          "Paint that bubbles, flakes or peels off in patches",
          "White, powdery salt deposits (efflorescence) on the wall",
          "Dark patches or a tide mark near the floor or ceiling",
          "Black or green spots of mould and fungus",
          "A musty smell in the room, or plaster that sounds hollow when tapped",
        ],
      },
      {
        heading: "What causes damp walls",
        paras: ["The fix depends on the cause, so identify it first:"],
        items: [
          { title: "Seepage from the terrace or roof", paras: ["Damp on top-floor ceilings and upper walls usually comes from cracks in the terrace. See our guide to [terrace waterproofing before the monsoon](/blogs/terrace-waterproofing-before-monsoon)."] },
          { title: "Rain through external walls", paras: ["Hairline cracks in exterior plaster let rain soak in, showing up as damp on the inside of outer walls after heavy rain."] },
          { title: "Plumbing leaks", paras: ["Damp next to bathrooms and kitchens, often present all year, usually means a leaking concealed pipe or failed tile joints."] },
          { title: "Rising damp", paras: ["Ground moisture rising through the wall, leaving a tide mark up to about a metre high on ground-floor walls."] },
          { title: "Condensation", paras: ["Steam from cooking and bathing settles on cold walls in poorly ventilated rooms, causing mould without any leak."] },
        ],
      },
      {
        heading: "How to fix damp walls, step by step",
        paras: ["A lasting repair follows this order:"],
        items: [
          { title: "Stop the source", paras: ["Repair the terrace, seal exterior cracks, fix the leaking pipe or improve ventilation. Nothing else will last until this is done."] },
          { title: "Let the wall dry", paras: ["Give the wall time to dry out fully: a few days for minor damp, a few weeks after a serious leak."] },
          { title: "Remove damaged layers", paras: ["Scrape off loose paint, salt and weak putty. Where plaster is crumbling, it should be cut out and re-plastered."] },
          { title: "Apply a damp-proof treatment", paras: ["Use a waterproof coating or damp-proof primer on the affected area before any putty."] },
          { title: "Re-putty, prime and paint", paras: ["Finish with putty, primer and an anti-fungal paint for a smooth, lasting finish."] },
        ],
      },
      {
        heading: "Quick fixes that don't work",
        paras: [
          "Painting straight over a damp patch, using more putty, or covering it with wallpaper or panelling only traps the moisture. The damp spreads behind the surface and the problem returns, usually worse. Always treat the cause first.",
        ],
      },
      {
        heading: "When to call a professional",
        paras: [
          "If the damp keeps coming back, covers a large area, or you cannot find the source, get the wall checked. Brikon's experts use moisture meters to trace the source and recommend the right [waterproofing solution](/services/waterproofing-solutions) before repainting, so you pay to fix it once.",
        ],
      },
    ],
    faqs: [
      { q: "Can I paint over a damp wall?", a: "No. Paint will bubble and peel within weeks. Stop the source of water, let the wall dry, apply a damp-proof treatment and then repaint." },
      { q: "How long does a wall take to dry after fixing a leak?", a: "Minor damp dries in a few days in good weather. After a serious or long-running leak, it can take two to four weeks." },
      { q: "What are the white powdery marks on my wall?", a: "That is efflorescence: salts carried out of the plaster by moisture. It is a sure sign of damp and should be brushed off and treated before painting." },
      { q: "Does Brikon fix damp walls in Noida?", a: "Yes. We inspect the wall, trace the source of the damp, waterproof the area and repaint it, across Noida, Greater Noida, Ghaziabad and Delhi." },
    ],
  },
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

/** Rough reading time in minutes, at about 220 words a minute */
export function readMinutes(b: Blog): number {
  const text = [b.intro, ...b.sections.flatMap((s) => [s.heading, ...s.paras, ...(s.list ?? []), ...(s.items ?? []).flatMap((i) => [i.title, ...i.paras])]), ...b.faqs.flatMap((f) => [f.q, f.a])].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

/** "2026-12-04" -> "04 DEC 2026" */
export const blogDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).toUpperCase();

/** Id of a section heading, for the table of contents */
export const sectionId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
