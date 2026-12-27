// Warehouses and cold storages listed on /noida-warehouses-cold-storage ("We Serve > Warehouse & cold storage" in the
// header), each with its own page at /noida-warehouses-cold-storage/<slug>.
//
// This is a directory of facilities in the areas Brikon covers, NOT a client list.
// Set `served: true` only on a site Brikon has really worked at: it then gets a "Served by Brikon" badge.

export type Facility = {
  name: string;
  /** Illustration for this kind of site: a file name in public/facilities, without .webp. Not a photo of the actual building. */
  img: string;
  /** Short description of the kind of site */
  type: string;
  address: string;
  /** Size or capacity, if known */
  size?: string;
  /** Number of rooms, for hotels */
  rooms?: number;
  /** Number of beds, for hospitals, e.g. "400+" */
  beds?: string;
  /** Storage temperature, for cold storages */
  temp?: string;
  served?: boolean;
  /**
   * Show this place's own page in Google. Off by default for hotels, hospitals, offices and warehouses:
   * set `index: true` only after Brikon has done a real project there. See lib/indexing.ts.
   */
  index?: boolean;
  /** Its own page, if it has one: the whole card then links there */
  href?: string;
};

export type FacilityGroup = { id: string; title: string; text: string; items: Facility[] };

/**
 * A listed place with its own page (/<list path>/<slug>). The facts in `about` and `facts` come from public
 * sources (the place's own site, news reports, booking and property listings, checked Dec 2026); figures that
 * sources disagree on are written as approximate. Leave a fact out rather than guess.
 */
export type PlaceInfo = Facility & {
  /** A short description of the place */
  about: string;
  /** Extra rows for the "Quick facts" table, e.g. ["Opened", "2013"] */
  facts?: [string, string][];
  /** What painting work there usually involves; the category's default text is used when left out */
  paint?: string;
};
export type Place = PlaceInfo & { slug: string; href: string };
export type PlaceGroup = Omit<FacilityGroup, "items"> & { items: Place[] };

export const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Gives every place a slug (from its name) and the link to its own page under `base`. */
export function withPages(base: string, groups: (Omit<FacilityGroup, "items"> & { items: PlaceInfo[] })[]): PlaceGroup[] {
  const seen = new Set<string>();
  return groups.map((g) => ({
    ...g,
    items: g.items.map((p) => {
      const slug = slugify(p.name);
      if (seen.has(slug)) throw new Error(`Two places under ${base} have the slug "${slug}": rename one`);
      seen.add(slug);
      return { ...p, slug, href: `${base}/${slug}` };
    }),
  }));
}

export const FACILITIES_PATH = "/noida-warehouses-cold-storage";

export const FACILITY_GROUPS = withPages(FACILITIES_PATH, [
  {
    id: "warehouses",
    title: "Private warehouses & logistics hubs",
    text: "Fulfilment centres, express hubs and 3PL warehouses across Noida, Greater Noida and Dadri.",
    items: [
      { name: "Prozo", img: "fulfilment", type: "E-commerce fulfilment", address: "Khasra No. 310/311, NH-91, Badhpura, Dadri", size: "73,025 sq ft", about: "Prozo is a technology-led fulfilment company for e-commerce and D2C brands. Its Dadri warehouse on NH-91 has about 73,000 sq ft for storing, packing and shipping orders.", facts: [["Use", "E-commerce and D2C fulfilment"]] },
      { name: "Stockarea", img: "shared-floor", type: "Shared & dedicated 3PL", address: "Kasna, Tilpata, Surajpur, Ecotech II, Haldoni Road and Dadri", size: "2,05,000 sq ft in Greater Noida, 16,000 sq ft in Dadri", about: "Stockarea runs a network of shared and dedicated warehouses, letting businesses rent space by need. It has more than 2 lakh sq ft across Greater Noida's industrial areas and Dadri.", facts: [["Use", "Shared and dedicated warehousing"]] },
      { name: "Warehousing Express Logistics (WELPL)", img: "loading-bay", type: "B2B & e-commerce 3PL", address: "Plot 3, Haldoni Road, Greater Noida; Kulesra; Dhoom Manikpur, Dadri", size: "40,000 sq ft at Haldoni Road", about: "WELPL is a third-party logistics company that stores and ships goods for B2B and e-commerce clients, with sites on Haldoni Road, at Kulesra and near Dadri.", facts: [["Use", "B2B and e-commerce warehousing"]] },
      { name: "Godamwale", img: "warehouse-exterior", type: "3PL network", address: "Sector 63, Sector 80, Phase 2, Kasna, Ecotech I–III and Dadri", size: "1,00,000+ sq ft", about: "Godamwale is a tech-enabled warehousing network, with space in Noida's Sectors 63 and 80, Phase 2, Kasna, the Ecotech areas and Dadri.", facts: [["Use", "Warehousing and fulfilment"]] },
      { name: "Movex Warehousing", img: "bin-shelves", type: "E-commerce & B2B 3PL", address: "Sectors 62, 63, 80–85 and 151–155, Phase 2, Ecotech 11/12/16 and Dadri Road", size: "2,000 to 1,00,000+ sq ft blocks", about: "Movex offers warehouse blocks from a couple of thousand to over a lakh sq ft for e-commerce and B2B companies across Noida and Greater Noida.", facts: [["Use", "E-commerce and B2B warehousing"]] },
      { name: "Safexpress", img: "trucks", type: "Express logistics", address: "A-12, Hosiery Complex, Phase 2, Noida; Logistics Park, GT Road, Dadri", about: "Safexpress is one of India's biggest express logistics and supply-chain companies. Its Noida-area sites include the Phase 2 Hosiery Complex and a logistics park on GT Road, Dadri.", facts: [["Use", "Express logistics and supply chain"]] },
      { name: "Om Logistics", img: "industrial-parts", type: "Industrial & automotive", address: "Udyog Kendra 2, Ecotech III, Surajpur; Ecotech 12, Roza Jalalpur", about: "Om Logistics handles industrial and automotive freight, with warehouses in Greater Noida's Udyog Kendra 2, Ecotech III and Ecotech 12.", facts: [["Use", "Industrial and automotive logistics"]] },
      { name: "TCI Freight & TCI Express", img: "trucks", type: "Freight & express", address: "Plot 6, Dadri Road, Surajpur; D-32, Sector 2; Block H, Sector 63", about: "TCI Freight and TCI Express are part of Transport Corporation of India, one of the country's oldest logistics groups, with depots in Surajpur and Noida's Sectors 2 and 63.", facts: [["Group", "Transport Corporation of India"]] },
      { name: "Holisol Logistics", img: "bin-shelves", type: "Retail 3PL & packaging", address: "Ecotech III, Greater Noida", about: "Holisol is a retail and consumer-goods 3PL that also designs packaging, with a warehouse in Ecotech III, Greater Noida.", facts: [["Use", "Retail 3PL and packaging"]] },
      { name: "Blue Dart Express", img: "fulfilment", type: "Express hub", address: "Phase 2 / Sector 81; Plot A-4, Lohia Road, Sector 63", size: "12,000 sq ft Phase 2 hub", about: "Blue Dart, part of the DHL group, is India's leading express courier. Its Noida hubs in Phase 2 / Sector 81 and Sector 63 sort parcels for the city.", facts: [["Group", "DHL"]] },
      { name: "Lozy", img: "shared-floor", type: "On-demand 3PL", address: "Sectors 62, 63 and 81, Greater Noida and the ICD Dadri corridor", about: "Lozy offers on-demand warehousing, so businesses pay only for the space they use, at sites in Noida's Sectors 62, 63 and 81, Greater Noida and the ICD Dadri corridor.", facts: [["Use", "On-demand warehousing"]] },
    ],
  },
  {
    id: "bonded",
    title: "Public, bonded & container depots",
    text: "Government warehouses, container freight stations and cargo terminals.",
    items: [
      { name: "CWC Central Warehouse, Noida", img: "godown", type: "Public warehouse", address: "Plot C-1A, Block B, Sector 68, opp. Transport Nagar, Noida", size: "16,410 MT", about: "This is a Central Warehousing Corporation warehouse opposite Transport Nagar in Sector 68. The CWC is a Government of India enterprise that stores food grains, goods and imports.", facts: [["Run by", "Central Warehousing Corporation"]] },
      { name: "CWC Noida SEZ Warehouse & Yard", img: "loading-bay", type: "Bonded warehouse", address: "Plot 68, NSEZ, Noida-Dadri Road, Phase 2, Noida", size: "2,667 MT covered", about: "This Central Warehousing Corporation site inside the Noida Special Economic Zone stores goods for export units under customs bond.", facts: [["Run by", "Central Warehousing Corporation"]] },
      { name: "CWC Central Warehouse, Surajpur", img: "warehouse-exterior", type: "Public warehouse", address: "Plot A/2-3, UPSIDC Industrial Area, Surajpur, Greater Noida", about: "A Central Warehousing Corporation warehouse in the UPSIDC industrial area at Surajpur, Greater Noida.", facts: [["Run by", "Central Warehousing Corporation"]] },
      { name: "CWC Central Warehouse, Greater Noida", img: "shared-floor", type: "Public warehouse", address: "Plot 2C, Udyog Kendra, Greater Noida", size: "13,200 MT covered", about: "A Central Warehousing Corporation warehouse at Udyog Kendra, Greater Noida, with about 13,200 tonnes of covered storage.", facts: [["Run by", "Central Warehousing Corporation"]] },
      { name: "CWC Central Warehouse, Kasna", img: "godown", type: "Public warehouse", address: "Kasna Industrial Area, Greater Noida", about: "A Central Warehousing Corporation warehouse in the Kasna industrial area of Greater Noida.", facts: [["Run by", "Central Warehousing Corporation"]] },
      { name: "CWC Central Warehouse, Dadri", img: "loading-bay", type: "Public warehouse", address: "Dadri-Greater Noida Road, Dadri", size: "About 14,000 MT", about: "A Central Warehousing Corporation warehouse on the Dadri–Greater Noida road, with about 14,000 tonnes of storage.", facts: [["Run by", "Central Warehousing Corporation"]] },
      { name: "CONCOR ICD Dadri", img: "container-yard", type: "Rail container terminal", address: "Tilpata Road, Greater Noida", size: "110 hectares", about: "ICD Dadri is Container Corporation of India's large inland container depot on Tilpata Road, spread over about 110 hectares. It links North India's factories to the sea ports by rail, and several container freight stations sit around it.", facts: [["Run by", "Container Corporation of India (CONCOR)"]] },
      { name: "Star Track Terminals", img: "trucks", type: "Container freight station", address: "ICD Dadri, Tilpata Road, Greater Noida", size: "7,200 sq m warehouse", about: "Star Track Terminals is a container freight station at ICD Dadri, where import and export cargo is stored, checked and cleared through customs.", facts: [["Location", "ICD Dadri"]] },
      { name: "CMA CGM Logistics Park Dadri", img: "container-yard", type: "Container freight station", address: "ICD Dadri, Tilpata Road, Greater Noida", size: "38,500 sq m plot", about: "The CMA CGM group, one of the world's largest shipping lines, runs this container freight station and logistics park at ICD Dadri.", facts: [["Group", "CMA CGM"], ["Location", "ICD Dadri"]] },
      { name: "Allcargo Logistics Park", img: "shared-floor", type: "Container freight station", address: "ICD Dadri, Tilpata Road, Greater Noida", size: "11 acres", about: "Allcargo runs an 11-acre container freight station and logistics park at ICD Dadri for import and export cargo.", facts: [["Group", "Allcargo Logistics"], ["Location", "ICD Dadri"]] },
      { name: "Albatross CFS & Trident Terminals", img: "container-yard", type: "Container freight station", address: "ICD Dadri, Tilpata Road, Greater Noida", about: "Container freight stations at ICD Dadri that store and clear import and export containers.", facts: [["Location", "ICD Dadri"]] },
      { name: "UPSWC CFS", img: "godown", type: "State freight station", address: "ICD Dadri, Tilpata, Greater Noida", about: "A container freight station at ICD Dadri run by the Uttar Pradesh State Warehousing Corporation.", facts: [["Run by", "UP State Warehousing Corporation"]] },
      { name: "Noida Special Economic Zone", img: "warehouse-exterior", type: "Export & duty-free units", address: "Noida-Dadri Road, Phase 2, Noida", about: "Noida SEZ began in 1985 as the Noida Export Processing Zone and is one of India's oldest export zones. Its factories, mainly in gems, jewellery, electronics and garments, make goods for export.", facts: [["Started", "1985"], ["Run by", "Government of India (Ministry of Commerce)"]] },
      { name: "AISATS Multi-Modal Cargo Hub", img: "air-cargo", type: "Air cargo", address: "Noida International Airport, Jewar", size: "22,000 sq m", about: "AISATS, a joint venture of Air India and SATS, runs the cargo terminal at the new Noida International Airport in Jewar, with about 22,000 sq m of cargo space.", facts: [["Run by", "AISATS"], ["Location", "Noida International Airport, Jewar"]] },
    ],
  },
  {
    id: "cold-storage",
    title: "Cold storages",
    text: "Chilled, frozen and multi-temperature facilities in Greater Noida, Dadri and nearby Delhi and Ghaziabad.",
    items: [
      { name: "Mr. Kool Cold Storage", img: "frozen-racks", type: "Multi-temperature", address: "Dadri / Greater Noida corridor", size: "6,000 pallets, 14 chambers", temp: "−25°C to +25°C", about: "Mr. Kool runs a multi-temperature cold store with about 6,000 pallets in 14 chambers, from deep-frozen at −25°C to cool storage at +25°C.", facts: [["Use", "Frozen, chilled and ambient storage"]] },
      { name: "Shree Ganesh Frozen Foods", img: "food-plant", type: "Frozen storage", address: "D-17, Block A, UPSIDC Site B, Surajpur, Greater Noida", temp: "Down to −20°C", about: "A frozen-storage unit in the UPSIDC industrial area at Surajpur, Greater Noida, keeping goods down to about −20°C.", facts: [["Use", "Frozen storage"]] },
      { name: "N.F.C. Banana Cold Store & Sector 88 Mandi", img: "produce", type: "Fruit & vegetable storage", address: "Phase 2 Mandi, Sector 88, Noida", temp: "Chilled / ripening", about: "Cold stores and ripening chambers at the Phase 2 fruit and vegetable mandi in Sector 88, where produce is kept fresh before it goes to shops.", facts: [["Use", "Fruit and vegetable storage"]] },
      { name: "Jubilant FoodWorks Commissary", img: "food-plant", type: "Food plant (captive use)", address: "Plot B-5, Ecotech I Extension, Greater Noida", size: "1,50,000 sq ft", temp: "−23°C to +2°C", about: "Jubilant FoodWorks, which runs Domino's in India, makes and stores food for its restaurants at this plant of about 1.5 lakh sq ft in Ecotech I Extension. It is for the company's own use only.", facts: [["Company", "Jubilant FoodWorks"]] },
      { name: "Arihant Cold Storage", img: "produce", type: "Multi-commodity", address: "Y-38, Okhla Industrial Area Phase 2, New Delhi", temp: "Chilled & frozen", about: "A chilled and frozen cold store in Okhla Industrial Area Phase 2, just across the Delhi border from Noida.", facts: [["Use", "Chilled and frozen storage"]] },
      { name: "Ajanta Cold Storage & General Mills", img: "frozen-racks", type: "Multi-purpose", address: "C-234 & 235, Bulandshahr Road Industrial Area, Ghaziabad", temp: "Multi-purpose & frozen", about: "A cold store and general storage business on the Bulandshahr Road industrial area in Ghaziabad.", facts: [["Use", "Multi-purpose and frozen storage"]] },
      { name: "Dev Bhumi Cold Chain", img: "produce", type: "Fresh produce", address: "Sahibabad Industrial Area Site 4, Ghaziabad; Azadpur, Delhi", temp: "Controlled atmosphere", about: "Dev Bhumi Cold Chain stores fresh fruit in controlled-atmosphere chambers, with sites in Sahibabad and at Delhi's Azadpur mandi.", facts: [["Use", "Controlled-atmosphere fruit storage"]] },
      { name: "Jolly Ice, Hindustan Ice & Green Environment", img: "frozen-racks", type: "Commodity cold stores", address: "Lawrence Road Industrial Area and Vishwas Nagar, Shahdara, Delhi", temp: "Chilled", about: "Older commodity cold stores in Lawrence Road Industrial Area and Vishwas Nagar, Delhi, used for food and farm produce.", facts: [["Use", "Commodity cold storage"]] },
    ],
  },
  {
    id: "self-storage",
    title: "Self-storage & small units",
    text: "Household, document and small-business storage in the city.",
    items: [
      { name: "SafeStorage", img: "self-storage", type: "Self-storage & archive", address: "Phase 2 Industrial Area, Sector 57, Noida", size: "30,000+ sq ft", about: "SafeStorage offers self-storage for household goods and document archives from a facility of 30,000+ sq ft in Noida's Phase 2 industrial area.", facts: [["Use", "Self-storage and archives"]] },
      { name: "Store My Goods", img: "bin-shelves", type: "Self-storage", address: "A-23, A Block, Sector 83, Noida", about: "Store My Goods offers pick-up-and-store self-storage for homes and small businesses, from a facility in Sector 83, Noida.", facts: [["Use", "Self-storage"]] },
      { name: "StoreMore Storage Solutions", img: "self-storage", type: "Business & self-storage", address: "Sectors 1, 2, 4, 5 and 63, and Phase 2, Noida", about: "StoreMore offers business and personal storage from sites in Noida's Sectors 1, 2, 4, 5 and 63, and Phase 2.", facts: [["Use", "Business and self-storage"]] },
      { name: "BOXnMOVE", img: "loading-bay", type: "Managed storage", address: "Sector 63, Phase 2, Ecotech III, Greater Noida and Dadri", about: "BOXnMOVE offers managed storage and moving services, with space in Sector 63, Phase 2, Ecotech III and Dadri.", facts: [["Use", "Managed storage"]] },
    ],
  },
]);
