// Warehouses and cold storages listed on /noida-warehouses-cold-storage ("We Serve > Warehouse & cold storage" in the header).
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
};

export type FacilityGroup = { id: string; title: string; text: string; items: Facility[] };

export const FACILITIES_PATH = "/noida-warehouses-cold-storage";

export const FACILITY_GROUPS: FacilityGroup[] = [
  {
    id: "warehouses",
    title: "Private warehouses & logistics hubs",
    text: "Fulfilment centres, express hubs and 3PL warehouses across Noida, Greater Noida and Dadri.",
    items: [
      { name: "Prozo", img: "fulfilment", type: "E-commerce fulfilment", address: "Khasra No. 310/311, NH-91, Badhpura, Dadri", size: "73,025 sq ft" },
      { name: "Stockarea", img: "shared-floor", type: "Shared & dedicated 3PL", address: "Kasna, Tilpata, Surajpur, Ecotech II, Haldoni Road and Dadri", size: "2,05,000 sq ft in Greater Noida, 16,000 sq ft in Dadri" },
      { name: "Warehousing Express Logistics (WELPL)", img: "loading-bay", type: "B2B & e-commerce 3PL", address: "Plot 3, Haldoni Road, Greater Noida; Kulesra; Dhoom Manikpur, Dadri", size: "40,000 sq ft at Haldoni Road" },
      { name: "Godamwale", img: "warehouse-exterior", type: "3PL network", address: "Sector 63, Sector 80, Phase 2, Kasna, Ecotech I–III and Dadri", size: "1,00,000+ sq ft" },
      { name: "Movex Warehousing", img: "bin-shelves", type: "E-commerce & B2B 3PL", address: "Sectors 62, 63, 80–85 and 151–155, Phase 2, Ecotech 11/12/16 and Dadri Road", size: "2,000 to 1,00,000+ sq ft blocks" },
      { name: "Safexpress", img: "trucks", type: "Express logistics", address: "A-12, Hosiery Complex, Phase 2, Noida; Logistics Park, GT Road, Dadri" },
      { name: "Om Logistics", img: "industrial-parts", type: "Industrial & automotive", address: "Udyog Kendra 2, Ecotech III, Surajpur; Ecotech 12, Roza Jalalpur" },
      { name: "TCI Freight & TCI Express", img: "trucks", type: "Freight & express", address: "Plot 6, Dadri Road, Surajpur; D-32, Sector 2; Block H, Sector 63" },
      { name: "Holisol Logistics", img: "bin-shelves", type: "Retail 3PL & packaging", address: "Ecotech III, Greater Noida" },
      { name: "Blue Dart Express", img: "fulfilment", type: "Express hub", address: "Phase 2 / Sector 81; Plot A-4, Lohia Road, Sector 63", size: "12,000 sq ft Phase 2 hub" },
      { name: "Lozy", img: "shared-floor", type: "On-demand 3PL", address: "Sectors 62, 63 and 81, Greater Noida and the ICD Dadri corridor" },
    ],
  },
  {
    id: "bonded",
    title: "Public, bonded & container depots",
    text: "Government warehouses, container freight stations and cargo terminals.",
    items: [
      { name: "CWC Central Warehouse, Noida", img: "godown", type: "Public warehouse", address: "Plot C-1A, Block B, Sector 68, opp. Transport Nagar, Noida", size: "16,410 MT" },
      { name: "CWC Noida SEZ Warehouse & Yard", img: "loading-bay", type: "Bonded warehouse", address: "Plot 68, NSEZ, Noida-Dadri Road, Phase 2, Noida", size: "2,667 MT covered" },
      { name: "CWC Central Warehouse, Surajpur", img: "warehouse-exterior", type: "Public warehouse", address: "Plot A/2-3, UPSIDC Industrial Area, Surajpur, Greater Noida" },
      { name: "CWC Central Warehouse, Greater Noida", img: "shared-floor", type: "Public warehouse", address: "Plot 2C, Udyog Kendra, Greater Noida", size: "13,200 MT covered" },
      { name: "CWC Central Warehouse, Kasna", img: "godown", type: "Public warehouse", address: "Kasna Industrial Area, Greater Noida" },
      { name: "CWC Central Warehouse, Dadri", img: "loading-bay", type: "Public warehouse", address: "Dadri-Greater Noida Road, Dadri", size: "About 14,000 MT" },
      { name: "CONCOR ICD Dadri", img: "container-yard", type: "Rail container terminal", address: "Tilpata Road, Greater Noida", size: "110 hectares" },
      { name: "Star Track Terminals", img: "trucks", type: "Container freight station", address: "ICD Dadri, Tilpata Road, Greater Noida", size: "7,200 sq m warehouse" },
      { name: "CMA CGM Logistics Park Dadri", img: "container-yard", type: "Container freight station", address: "ICD Dadri, Tilpata Road, Greater Noida", size: "38,500 sq m plot" },
      { name: "Allcargo Logistics Park", img: "shared-floor", type: "Container freight station", address: "ICD Dadri, Tilpata Road, Greater Noida", size: "11 acres" },
      { name: "Albatross CFS & Trident Terminals", img: "container-yard", type: "Container freight station", address: "ICD Dadri, Tilpata Road, Greater Noida" },
      { name: "UPSWC CFS", img: "godown", type: "State freight station", address: "ICD Dadri, Tilpata, Greater Noida" },
      { name: "Noida Special Economic Zone", img: "warehouse-exterior", type: "Export & duty-free units", address: "Noida-Dadri Road, Phase 2, Noida" },
      { name: "AISATS Multi-Modal Cargo Hub", img: "air-cargo", type: "Air cargo", address: "Noida International Airport, Jewar", size: "22,000 sq m" },
    ],
  },
  {
    id: "cold-storage",
    title: "Cold storages",
    text: "Chilled, frozen and multi-temperature facilities in Greater Noida, Dadri and nearby Delhi and Ghaziabad.",
    items: [
      { name: "Mr. Kool Cold Storage", img: "frozen-racks", type: "Multi-temperature", address: "Dadri / Greater Noida corridor", size: "6,000 pallets, 14 chambers", temp: "−25°C to +25°C" },
      { name: "Shree Ganesh Frozen Foods", img: "food-plant", type: "Frozen storage", address: "D-17, Block A, UPSIDC Site B, Surajpur, Greater Noida", temp: "Down to −20°C" },
      { name: "N.F.C. Banana Cold Store & Sector 88 Mandi", img: "produce", type: "Fruit & vegetable storage", address: "Phase 2 Mandi, Sector 88, Noida", temp: "Chilled / ripening" },
      { name: "Jubilant FoodWorks Commissary", img: "food-plant", type: "Food plant (captive use)", address: "Plot B-5, Ecotech I Extension, Greater Noida", size: "1,50,000 sq ft", temp: "−23°C to +2°C" },
      { name: "Arihant Cold Storage", img: "produce", type: "Multi-commodity", address: "Y-38, Okhla Industrial Area Phase 2, New Delhi", temp: "Chilled & frozen" },
      { name: "Ajanta Cold Storage & General Mills", img: "frozen-racks", type: "Multi-purpose", address: "C-234 & 235, Bulandshahr Road Industrial Area, Ghaziabad", temp: "Multi-purpose & frozen" },
      { name: "Dev Bhumi Cold Chain", img: "produce", type: "Fresh produce", address: "Sahibabad Industrial Area Site 4, Ghaziabad; Azadpur, Delhi", temp: "Controlled atmosphere" },
      { name: "Jolly Ice, Hindustan Ice & Green Environment", img: "frozen-racks", type: "Commodity cold stores", address: "Lawrence Road Industrial Area and Vishwas Nagar, Shahdara, Delhi", temp: "Chilled" },
    ],
  },
  {
    id: "self-storage",
    title: "Self-storage & small units",
    text: "Household, document and small-business storage in the city.",
    items: [
      { name: "SafeStorage", img: "self-storage", type: "Self-storage & archive", address: "Phase 2 Industrial Area, Sector 57, Noida", size: "30,000+ sq ft" },
      { name: "Store My Goods", img: "bin-shelves", type: "Self-storage", address: "A-23, A Block, Sector 83, Noida" },
      { name: "StoreMore Storage Solutions", img: "self-storage", type: "Business & self-storage", address: "Sectors 1, 2, 4, 5 and 63, and Phase 2, Noida" },
      { name: "BOXnMOVE", img: "loading-bay", type: "Managed storage", address: "Sector 63, Phase 2, Ecotech III, Greater Noida and Dadri" },
    ],
  },
];
