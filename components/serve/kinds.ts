 // Text for each "We Serve" category's place pages (see PlaceDetailPage).
import type { PlaceKind, Service, Step } from "@/components/serve/PlaceDetailPage";
import { FACILITIES_PATH } from "@/lib/facilities";
import { HOSPITALS_PATH } from "@/lib/hospitals";
import { HOTELS_PATH } from "@/lib/hotels";
import { OFFICES_PATH } from "@/lib/offices";
import { SOCIETIES_PATH } from "@/lib/societies";

const INTERIOR = "/services/brikon-paints-painting-service/interior-paints-and-textures";
const EXTERIOR = "/services/brikon-paints-painting-service/exterior-paints-and-textures";
const WATERPROOFING = "/services/waterproofing-solutions";
const WOOD = "/services/wood-solutions";

const visit: Step = { title: "Free site visit", text: "We visit, check every surface for cracks, damp and wear, and help you pick colours and finishes." };
const quote: Step = { title: "Written quote", text: "You get a clear price per area, with the paint brand, number of coats and how long the job takes." };

const homeServices: Service[] = [
  { name: "Interior painting", text: "Full flats or single rooms, with putty, primer and washable paint", href: INTERIOR },
  { name: "Textures & accent walls", text: "Designer finishes for the living room, bedroom or entrance", href: INTERIOR },
  { name: "Balcony & exterior walls", text: "Weatherproof paint that stands up to sun and rain", href: EXTERIOR },
  { name: "Waterproofing", text: "Damp walls, bathroom seepage, terraces and balconies", href: WATERPROOFING },
  { name: "Wood polish", text: "Doors, wardrobes and furniture: PU, melamine and polish", href: WOOD },
];

export const SOCIETY_KIND: PlaceKind = {
  listPath: SOCIETIES_PATH,
  listLabel: "Societies",
  paintTitle: "Painting your flat here",
  paint: "",
  services: homeServices,
  steps: [
    visit,
    quote,
    { title: "Society rules sorted", text: "We follow your society's working hours, entry passes and service-lift rules." },
    { title: "Clean, careful work", text: "Floors and furniture are covered, and the flat is cleaned before we hand it back." },
  ],
  formTitle: "Get a free quote for your flat",
  ctaTitle: "Live in this society?",
  ctaText: "Tell us your tower and flat number and what needs doing. The site visit is free.",
};

export const HOTEL_KIND: PlaceKind = {
  listPath: HOTELS_PATH,
  listLabel: "Hotels",
  paintTitle: "Painting for hotels",
  paint:
    "Hotels can't close for painting, so we work floor by floor and room by room, often at night in public areas, so guests are barely disturbed. We use low-odour, washable paint in rooms and corridors, hard-wearing finishes in lobbies and banquet halls, and weatherproof coatings on the façade.",
  services: [
    { name: "Guest rooms & corridors", text: "Low-odour, washable paint, done in batches of rooms", href: INTERIOR },
    { name: "Lobbies, restaurants & banquets", text: "Textures, metallic and designer finishes", href: INTERIOR },
    { name: "Façade & exterior", text: "Weatherproof paint and textures for the building", href: EXTERIOR },
    { name: "Waterproofing", text: "Terraces, pools, bathrooms and basements", href: WATERPROOFING },
    { name: "Wood polish", text: "Doors, panelling and furniture", href: WOOD },
  ],
  steps: [
    visit,
    quote,
    { title: "Planned around guests", text: "We agree a room-by-room plan and night shifts for busy areas, so rooms keep earning." },
    { title: "Clean handover", text: "Furniture and floors are covered, and every room is cleaned and checked before it goes back into use." },
  ],
  formTitle: "Get a quote for your hotel",
  ctaTitle: "Need your hotel painted?",
  ctaText: "Tell us how many rooms and which areas need work. The site visit is free.",
};

export const OFFICE_KIND: PlaceKind = {
  listPath: OFFICES_PATH,
  listLabel: "Offices",
  paintTitle: "Painting for offices",
  paint:
    "We paint office floors, cabins, cafeterias and common areas over weekends and nights, so work goes on as normal. That means low-odour paint, careful masking around workstations and IT equipment, and brand-colour feature walls. For building owners we also do lobbies, basements, staircases and the façade.",
  services: [
    { name: "Office floors & cabins", text: "Low-odour paint, done over weekends and nights", href: INTERIOR },
    { name: "Brand & feature walls", text: "Company colours, textures and graphics", href: INTERIOR },
    { name: "Lobbies & common areas", text: "Hard-wearing finishes for busy spaces", href: INTERIOR },
    { name: "Façade & exterior", text: "Weatherproof coatings for the building", href: EXTERIOR },
    { name: "Waterproofing", text: "Terraces, basements and wet areas", href: WATERPROOFING },
  ],
  steps: [
    visit,
    quote,
    { title: "No downtime", text: "We work weekends and nights, follow building rules and protect desks and IT equipment." },
    { title: "Ready on Monday", text: "Areas are cleaned and handed back on time, with a final walk-through." },
  ],
  formTitle: "Get a quote for your office",
  ctaTitle: "Need your office painted?",
  ctaText: "Tell us the area and when you'd like it done. The site visit is free.",
};

export const HOSPITAL_KIND: PlaceKind = {
  listPath: HOSPITALS_PATH,
  listLabel: "Hospitals",
  paintTitle: "Painting for hospitals",
  paint:
    "Hospitals need paint that is safe and easy to clean: low-VOC, low-odour and washable, with anti-bacterial and anti-fungal finishes in wards, OTs and corridors. We work block by block with the hospital's infection-control team, seal off work areas, and avoid busy hours.",
  services: [
    { name: "Wards, OTs & corridors", text: "Low-VOC, washable and anti-bacterial paint", href: INTERIOR },
    { name: "Reception & waiting areas", text: "Calm colours and hard-wearing finishes", href: INTERIOR },
    { name: "Façade & exterior", text: "Weatherproof paint for the building", href: EXTERIOR },
    { name: "Waterproofing", text: "Terraces, basements, toilets and wet areas", href: WATERPROOFING },
    { name: "Wood & doors", text: "Doors, frames and furniture", href: WOOD },
  ],
  steps: [
    visit,
    quote,
    { title: "Safe for patients", text: "We seal off each area, use low-odour paint and plan the work with the infection-control team." },
    { title: "Clean handover", text: "Each area is cleaned and checked before it opens again for patients." },
  ],
  formTitle: "Get a quote for your hospital",
  ctaTitle: "Need your hospital painted?",
  ctaText: "Tell us which blocks and areas need work. The site visit is free.",
};

export const FACILITY_KIND: PlaceKind = {
  listPath: FACILITIES_PATH,
  listLabel: "Warehouses",
  paintTitle: "Painting for warehouses & cold storage",
  paint:
    "Warehouses and cold stores take hard use: forklifts, dust, damp and big temperature changes. We use industrial and anti-fungal coatings on walls and ceilings, mark floors and safety lines, paint steel structures, and waterproof roofs and outer walls, working in sections so loading and storage carry on.",
  services: [
    { name: "Industrial wall & ceiling paint", text: "Dust-resistant, washable and anti-fungal coatings" },
    { name: "Floor & safety marking", text: "Aisle lines, parking bays and safety zones" },
    { name: "Steel & structure painting", text: "Anti-rust paint for columns, racks, sheds and gates" },
    { name: "Exterior walls", text: "Weatherproof paint for the building", href: EXTERIOR },
    { name: "Roof & wall waterproofing", text: "Stops leaks that damage stock", href: WATERPROOFING },
  ],
  steps: [
    visit,
    quote,
    { title: "Work goes on", text: "We paint in sections and shifts, so loading, storage and dispatch keep running." },
    { title: "Safe and clean", text: "Stock is covered, work areas are fenced off, and the site is cleaned before handover." },
  ],
  formTitle: "Get a quote for your site",
  ctaTitle: "Need your warehouse painted?",
  ctaText: "Tell us the size of the site and what needs doing. The site visit is free.",
};
