import type { FaqItem } from "@/components/FAQ";

// City pages: /wall-painting-services-<city>. Add a city by adding an object here; it gets its own page,
// a place in the sitemap and links from the other city pages. Keep each city's text genuinely local:
// Google ignores pages that only swap the city name. In paragraphs, [text](/path) makes a link and **text** bold.
export type City = {
  slug: string; // URL part, e.g. "wall-painting-services-noida"
  name: string;
  /** Short line under the main heading */
  tagline: string;
  intro: string[];
  /** Localities we cover, shown as chips */
  areas: string[];
  /** Homes and painting needs typical for this city */
  local: { heading: string; paras: string[]; points: [label: string, text: string][] };
  faqs: FaqItem[];
};

export const CITIES: City[] = [
  {
    slug: "wall-painting-services-noida",
    name: "Noida",
    tagline: "Interior & exterior painting, waterproofing and wood polish across every sector of Noida.",
    intro: [
      "Brikon Home Paintingainting is based in **Sector 51, Noida**, so our experts can usually visit your home within a day or two of your call. From apartments in high-rise societies to independent houses and builder floors, our trained painters handle the whole job: site inspection, colour advice, surface repair, painting and a full cleanup.",
      "You get a free site visit and a written, itemised quote per sq ft before any work starts, so there are no surprises.",
    ],
    areas: ["Sector 18", "Sector 50", "Sector 51", "Sector 62", "Sector 75", "Sector 76", "Sector 78", "Sector 93", "Sector 100", "Sector 128", "Sector 137", "Sector 143", "Sector 150", "Noida Expressway"],
    local: {
      heading: "Painting homes in Noida: what we take care of",
      paras: [
        "Most Noida homes are flats in gated societies, and painting them well means working around society rules as much as walls. We plan the job so it is quick, tidy and hassle-free for you and your neighbours.",
      ],
      points: [
        ["Society permissions", "We follow your RWA's working hours, lift and entry rules, and can share team details in advance for the gate pass."],
        ["Dust and pollution", "Construction dust and traffic along the expressways dull walls fast, so we recommend washable, stain-resistant paints for living areas."],
        ["Summer heat on top floors", "Top-floor flats get very hot; [terrace waterproofing](/services/waterproofing-solutions) with a heat-reflective coat keeps them cooler and stops seepage."],
        ["Repaint before you move", "Moving into a resale or rented flat? We can repaint the whole home in a few days, often while it is still empty."],
      ],
    },
    faqs: [
      { q: "How quickly can you start painting in Noida?", a: "Our base is in Sector 51, so the free site visit is usually within 1 to 2 days, and painting can start as soon as you approve the quote." },
      { q: "What does wall painting cost per sq ft in Noida?", a: "A repaint costs roughly ₹14 to ₹28 per sq ft of paintable area including paint and labour, depending on the paint quality. Use our [cost calculator](/resources/tools/paint-quotation) for an estimate." },
      { q: "Do you handle society permissions in Noida?", a: "Yes. We work within your society's timings and rules and share our team's details for gate passes in advance." },
      { q: "How long does it take to paint a 2 BHK flat in Noida?", a: "A typical 2 BHK repaint takes 4 to 6 working days, depending on wall repairs and whether the flat is furnished." },
    ],
  },
  {
    slug: "wall-painting-services-greater-noida",
    name: "Greater Noida",
    tagline: "Painting for new flats, villas and plots in Greater Noida and Greater Noida West.",
    intro: [
      "Greater Noida has some of NCR's newest homes, and many families moving in want to replace the builder's basic paint with a finish that lasts. Brikon Home Paintingainting paints new and lived-in homes across Greater Noida and Greater Noida West (Noida Extension), with a free site visit and a clear per sq ft quote.",
      "Our team checks every wall before quoting, because new towers often hide early seepage and hairline cracks that should be fixed before painting.",
    ],
    areas: ["Greater Noida West", "Gaur City", "Techzone 4", "Noida Extension", "Pari Chowk", "Alpha 1 & 2", "Beta 1 & 2", "Gamma", "Delta", "Knowledge Park", "Omicron", "Zeta"],
    local: {
      heading: "Painting new homes in Greater Noida",
      paras: [
        "Builder handovers usually come with a single coat of basic distemper or emulsion. It looks fine on day one but marks easily and fades within a couple of years. Here is how we upgrade it:",
      ],
      points: [
        ["Fresh painting on new plaster", "New walls get proper putty, sanding and primer before two coats of washable emulsion, so the finish stays smooth and even."],
        ["Early seepage checks", "We test walls near bathrooms, balconies and external faces for moisture and fix it before painting."],
        ["Villas and plotted houses", "Independent homes in Alpha, Beta and Gamma need weatherproof [exterior painting](/services/brikon-paints-painting-service/exterior-paints-and-textures) and terrace waterproofing."],
        ["Wood and fittings", "We can polish or paint new doors, wardrobes and kitchen shutters in the same visit with our [wood finishing service](/services/wood-solutions)."],
      ],
    },
    faqs: [
      { q: "Do you paint new flats in Greater Noida West?", a: "Yes. We paint newly handed-over flats across Greater Noida West (Noida Extension), including putty, primer and two coats of washable paint." },
      { q: "Should I repaint a new flat before moving in?", a: "It is the best time: the flat is empty, so work is faster and cheaper, and you can replace the builder's basic paint with a longer-lasting finish." },
      { q: "Is fresh painting costlier than a repaint?", a: "Yes, by about 35%, because new plaster needs full putty, sanding and an extra primer coat. It pays off in a smoother, longer-lasting finish." },
      { q: "Do you waterproof villas and terraces in Greater Noida?", a: "Yes. We waterproof terraces, roofs and external walls for villas and plotted houses before painting." },
    ],
  },
  {
    slug: "wall-painting-services-ghaziabad",
    name: "Ghaziabad",
    tagline: "House painting, damp repair and waterproofing for flats and independent homes in Ghaziabad.",
    intro: [
      "Ghaziabad has a mix of high-rise societies, builder floors and older independent houses, and each needs a different approach. Brikon Home Paintingainting inspects your home for free, recommends the right paint for each wall, and gives you an itemised per sq ft quote.",
      "Our trained painters cover furniture and floors, repair cracks and damp patches, and clean up fully when the job is done.",
    ],
    areas: ["Indirapuram", "Vaishali", "Vasundhara", "Kaushambi", "Raj Nagar Extension", "Crossings Republik", "Raj Nagar", "Shalimar Garden", "Govindpuram", "Nyay Khand", "Shakti Khand", "Ahinsa Khand"],
    local: {
      heading: "Common painting needs in Ghaziabad homes",
      paras: [
        "Many Ghaziabad homes are 10 to 20 years old, and the walls show it: damp after the monsoon, peeling exteriors and layers of old paint. We fix the cause before we paint, so the new finish lasts.",
      ],
      points: [
        ["Damp and seepage", "Monsoon seepage through terraces and outer walls is the biggest problem we see. Read [how to fix damp walls](/blogs/how-to-fix-damp-walls), or let us trace and fix it for you."],
        ["Builder floors and houses", "Independent homes need the terrace, exterior walls and interiors done together, and we plan it as one job with one quote."],
        ["Old, layered paint", "Where old paint is flaking, we scrape it back, re-putty and prime instead of painting over it."],
        ["Exterior refresh", "Weather-resistant [exterior paints and textures](/services/brikon-paints-painting-service/exterior-paints-and-textures) protect older facades from sun, dust and rain."],
      ],
    },
    faqs: [
      { q: "Do you provide painting services in Indirapuram and Vaishali?", a: "Yes. We paint homes across Indirapuram, Vaishali, Vasundhara, Kaushambi, Raj Nagar Extension and the rest of Ghaziabad." },
      { q: "Can you fix damp walls before painting?", a: "Yes. We find the source of the damp, waterproof the area, let it dry and then repaint, so the paint does not peel again." },
      { q: "Do you paint independent houses and builder floors?", a: "Yes. We can do the interiors, exterior walls and terrace waterproofing together with a single itemised quote." },
      { q: "Is the site visit in Ghaziabad free?", a: "Yes. The site visit, wall inspection and quote are free, with no obligation to book." },
    ],
  },
  {
    slug: "wall-painting-services-delhi",
    name: "Delhi",
    tagline: "Professional home painting for flats, builder floors and houses in East Delhi and beyond.",
    intro: [
      "Brikon Home Paintingainting serves homes across East and South-East Delhi, just across the river from our Noida base, and other parts of Delhi on request. Whether it is a DDA flat, a builder floor or a family house, we handle the full painting job with a free site visit and a transparent per sq ft quote.",
      "A supervisor manages every job, so the work stays on schedule and the finish is checked before we leave.",
    ],
    areas: ["Mayur Vihar", "Patparganj", "Preet Vihar", "Laxmi Nagar", "Shakarpur", "Vasundhara Enclave", "Dilshad Garden", "Krishna Nagar", "Kalkaji", "Okhla", "Sarita Vihar", "Jasola"],
    local: {
      heading: "Painting older Delhi homes the right way",
      paras: [
        "Delhi homes are often older, with shared walls, narrow lanes and many coats of paint built up over the years. Good preparation makes all the difference:",
      ],
      points: [
        ["Shared-wall seepage", "In builder floors and row houses, damp often comes through the wall shared with the next building or from the floor above. We trace it before painting."],
        ["Narrow lanes and parking", "We plan material delivery and work timings around your lane and neighbours to keep disruption low."],
        ["Built-up paint layers", "Thick, cracking old paint is scraped back and the wall re-puttied, so the new coat sits on a sound base."],
        ["Grills, gates and wood", "Metal grills, gates and old wooden doors get rust treatment, enamel or [wood polish](/services/wood-solutions) in the same job."],
      ],
    },
    faqs: [
      { q: "Which parts of Delhi do you cover?", a: "We regularly work in East and South-East Delhi, including Mayur Vihar, Patparganj, Preet Vihar, Laxmi Nagar, Kalkaji and Sarita Vihar, and other areas on request." },
      { q: "Can you paint an occupied house in Delhi?", a: "Yes. We cover and move furniture, paint room by room, and clean each room before moving on, so you can live at home during the work." },
      { q: "Do you paint DDA flats and builder floors?", a: "Yes. We paint DDA flats, builder floors and independent houses, including exteriors and terraces." },
      { q: "How do I get a painting quote in Delhi?", a: "Book a free site visit, or try our [painting cost calculator](/resources/tools/paint-quotation) for a quick estimate first." },
    ],
  },
];

export const getCity = (slug: string) => CITIES.find((c) => c.slug === slug);
