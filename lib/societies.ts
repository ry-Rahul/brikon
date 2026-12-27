// Housing societies listed on /noida-societies ("We Serve > Societies" in the header), each with its own page
// at /noida-societies/<slug>.
//
// A selection of well-known, already occupied societies in the areas Brikon covers, NOT a client list.
// Set `served: true` only on a society Brikon has really worked in: it then gets a "Served by Brikon" badge.
//
// Facts (developer, land, towers, homes, year) come from public property listings (Housing.com, Square Yards,
// NoBroker, Ghar.tv, developer pages and news reports, checked Dec 2026). Those sources often disagree a little, so
// every figure is written as approximate ("about", ranges). Leave a fact out rather than guess.
import type { Facility, FacilityGroup } from "@/lib/facilities";

export const SOCIETIES_PATH = "/noida-societies";

export type Society = Facility & {
  slug: string;
  developer?: string;
  /** Land area, e.g. "About 25 acres" */
  area?: string;
  towers?: string;
  homes?: string;
  /** Flat types, e.g. "2, 3 and 4 BHK" */
  flats?: string;
  /** When people moved in, e.g. "Around 2016" */
  ready?: string;
  /** What the society is close to */
  near?: string;
  /** A short description of the society */
  about: string;
  /** What painting work there usually involves */
  paint: string;
  // Optional details, each shown only when filled in. Add only real information (from the society, its
  // residents or a Brikon job there), never estimates you can't stand behind.
  /** Flat sizes, e.g. ["2 BHK: about 1,050 sq ft super area", "3 BHK: about 1,450 sq ft"] */
  flatSizes?: string[];
  /** Estimated repaint cost for a typical flat here, e.g. "About ₹55,000 to ₹75,000 for a 2 BHK interior repaint" */
  repaintCost?: string;
  /** The society's rules for painting work, e.g. ["Work allowed 9 am to 6 pm, Monday to Saturday"] */
  workRules?: string[];
  /** Real photos from a Brikon job in this society (files in public/), with honest alt text */
  photos?: { src: string; alt: string; caption?: string }[];
};

/** The city page a society's area belongs to, from the end of its address */
export function societyCity(s: Pick<Society, "address">): { name: string; href: string } {
  return /Greater Noida/i.test(s.address)
    ? { name: "Greater Noida", href: "/wall-painting-services-greater-noida" }
    : { name: "Noida", href: "/wall-painting-services-noida" };
}

export type SocietyGroup = Omit<FacilityGroup, "items"> & { items: Society[] };

export const societyHref = (slug: string) => `${SOCIETIES_PATH}/${slug}`;

function society(s: Omit<Society, "href">): Society {
  return { ...s, href: societyHref(s.slug) };
}

export const SOCIETY_GROUPS: SocietyGroup[] = [
  {
    id: "central-noida",
    title: "Central Noida societies",
    text: "Established societies around Sectors 21 to 61.",
    items: [
      society({
        slug: "ats-greens-sector-50",
        name: "ATS Greens",
        img: "society-garden",
        type: "Apartment society",
        address: "Sector 50, Noida",
        developer: "ATS Group",
        area: "About 3 to 4 acres per phase",
        homes: "About 200 per phase",
        flats: "3 and 4 BHK",
        near: "Sector 50 market and the Aqua Line metro",
        about:
          "ATS Greens is one of the older ATS societies in Noida, built in phases (ATS Greens I and II) in Sector 50. It is a low-density, green society with large 3 and 4 BHK flats, and most homes have been lived in for well over a decade.",
        paint:
          "Flats here are now due for their second or third full repaint. We usually see old distemper or emulsion that needs scraping and fresh putty, hairline cracks on ceilings, and damp patches near bathrooms and balconies.",
      }),
      society({
        slug: "mahagun-maestro",
        name: "Mahagun Maestro",
        img: "society-towers",
        type: "Apartment society",
        address: "Sector 50, Noida",
        developer: "Mahagun Group",
        area: "About 7 acres",
        towers: "About 5",
        homes: "About 190",
        flats: "2, 3 and 4 BHK",
        near: "Sector 50 market and the Aqua Line metro",
        about:
          "Mahagun Maestro is a ready-to-move society in Sector 50 with a small number of spacious flats on a large plot, so it has plenty of open green space. It sits in one of central Noida's most settled residential sectors.",
        paint:
          "Big living rooms and high walls suit premium emulsions and accent or texture walls. In older flats we often fix ceiling cracks and repaint balconies and grills that have faded in the sun.",
      }),
      society({
        slug: "purvanchal-silver-estate",
        name: "Purvanchal Silver Estate",
        img: "society-living",
        type: "Apartment society",
        address: "Sector 50, Noida",
        developer: "Purvanchal Projects",
        area: "About 4.5 to 5 acres",
        homes: "About 106",
        flats: "3 and 4 BHK",
        ready: "Around 2008",
        near: "Sector 50 market and the Aqua Line metro",
        about:
          "Purvanchal Silver Estate is a premium, low-density society in Sector 50 with only about a hundred large flats, from roughly 1,550 to 2,800 sq ft. Residents have been living here since around 2008.",
        paint:
          "Large flats with many rooms are best done in one planned job, room by room, so you can keep living at home. After 15 years, check for seepage near bathroom walls and window frames before painting.",
      }),
      society({
        slug: "kendriya-vihar-sector-51",
        name: "Kendriya Vihar",
        img: "society-lowrise",
        type: "Cooperative housing",
        address: "Sector 51, Noida",
        area: "About 5 acres",
        homes: "About 250",
        flats: "1, 2 and 3 BHK",
        near: "Sector 51 and 52 metro stations",
        about:
          "Kendriya Vihar in Sector 51 is a mature cooperative housing society of low-rise blocks, with a close-knit, long-settled community. It is one of the established addresses in central Noida.",
        paint:
          "Older low-rise blocks often have weathered exteriors, damp walls on ground and top floors, and old oil paint on doors and grills. We can repaint single flats or work with the society on blocks and common areas.",
      }),
      society({
        slug: "prateek-fedora",
        name: "Prateek Fedora",
        img: "society-facade",
        type: "Apartment society",
        address: "Sector 61, Noida",
        developer: "Prateek Group",
        area: "About 3 acres",
        towers: "3",
        homes: "About 250",
        flats: "2, 3 and 4 BHK",
        ready: "Around 2012",
        near: "Sector 61 and Golf Course Road",
        about:
          "Prateek Fedora is a compact society of three 15-floor towers in Block D, Sector 61, close to Sector 62's offices and the Blue Line metro. It was launched in 2009 and handed over around 2012.",
        paint:
          "Flats here are about 14 years old, which is when the original builder paint has usually faded and chipped. A fresh coat of washable emulsion with putty touch-ups is the most common job here.",
      }),
      society({
        slug: "jal-vayu-vihar",
        name: "Jal Vayu Vihar",
        img: "society-gate",
        type: "Defence housing",
        address: "Sectors 21 and 25, Noida",
        developer: "Air Force Naval Housing Board (AFNHB)",
        homes: "About 2,000",
        ready: "1980s to 1990s",
        near: "Sector 18 market and Noida Stadium",
        about:
          "Jal Vayu Vihar was built by the Air Force Naval Housing Board for serving and retired Air Force and Navy personnel, and was one of the first such colonies in Noida. Flats were allotted from the 1980s onwards, and it is now one of the city's best-known, greenest old neighbourhoods.",
        paint:
          "Many flats here are 30 to 40 years old. Walls often need old paint scraped off, cracks filled and damp treated before new paint goes on. We also do waterproofing on terraces and outer walls, and polish for old wooden doors.",
      }),
    ],
  },
  {
    id: "sectors-75-121",
    title: "Sectors 75 to 79 and 121",
    text: "High-rise societies along the Aqua Line metro and nearby sectors.",
    items: [
      society({
        slug: "mahagun-moderne",
        name: "Mahagun Moderne",
        img: "society-clubhouse",
        type: "High-rise society",
        address: "Sector 78, Noida",
        developer: "Mahagun Group",
        area: "About 25 acres",
        towers: "About 20",
        homes: "About 2,200 to 2,700",
        flats: "2, 3 and 4 BHK",
        ready: "Around 2016",
        near: "Sector 76 and Sector 101 metro stations",
        about:
          "Mahagun Moderne is a large 25-acre township in Sector 78 with high-rise towers of up to about 30 floors, a big clubhouse and wide green areas. It also has a separate low-rise section.",
        paint:
          "A busy society with set work hours and lift rules: we book the service lift, protect floors and clean up daily. Popular jobs are full-flat repaints, kids' rooms and balcony walls that face the sun.",
      }),
      society({
        slug: "the-hyde-park",
        name: "The Hyde Park",
        img: "society-dusk",
        type: "High-rise society",
        address: "Sector 78, Noida",
        developer: "Nimbus Group and IITL",
        area: "About 15 acres",
        towers: "About 23",
        homes: "About 2,000",
        flats: "1, 2, 3 and 4 BHK",
        near: "Sector 76 metro station and Sector 50",
        about:
          "The Hyde Park is a high-rise society of about 23 towers on roughly 15 acres in Sector 78, next to Sector 50. Flats range from compact 1 BHK homes of about 525 sq ft to 4 BHK homes of about 2,380 sq ft.",
        paint:
          "With every size of flat here, we quote per flat after a free visit. Many owners repaint before renting out or moving in, so we can finish a 2 BHK in a few days.",
      }),
      society({
        slug: "jm-orchid",
        name: "JM Orchid",
        img: "society-lobby",
        type: "High-rise society",
        address: "Sector 76, Noida",
        developer: "JM Housing",
        area: "About 5 acres",
        towers: "9",
        homes: "About 680",
        flats: "2 and 3 BHK",
        ready: "Around 2013",
        near: "Sector 76 metro station",
        about:
          "JM Orchid is a society of nine 14-floor towers in Sector 76, a short walk from the Sector 76 Aqua Line metro station. It was delivered around the end of 2013.",
        paint:
          "Most flats are 2 and 3 BHK of about 1,150 to 1,750 sq ft. Common jobs are a full repaint after a tenant moves out, damp spots near bathrooms, and a fresh look for the living room.",
      }),
      society({
        slug: "ivy-county",
        name: "ABA Ivy County",
        img: "society-facade",
        type: "High-rise society",
        address: "Sector 75, Noida",
        developer: "County Group",
        area: "About 5 acres",
        towers: "About 5",
        homes: "About 550",
        flats: "3 and 4 BHK",
        near: "Sector 76 metro station",
        about:
          "Ivy County is one of the newer premium societies in Sector 75, with larger 3 and 4 BHK homes of about 1,650 to 2,500 sq ft. Families have been moving in over the last couple of years.",
        paint:
          "Newer flats usually need help soon after moving in: changing builder paint to your own colours, adding texture or accent walls, and wood polish for doors and wardrobes.",
      }),
      society({
        slug: "gaur-sportswood",
        name: "Gaur Sportswood",
        img: "society-garden",
        type: "High-rise society",
        address: "Sector 79, Noida",
        developer: "Gaursons",
        area: "About 10 acres",
        towers: "About 11",
        homes: "About 800",
        flats: "2, 3 and 4 BHK",
        ready: "Around 2022",
        near: "Sector 79 sports complex and the Aqua Line metro",
        about:
          "Gaur Sportswood is a sports-themed Gaursons society in Sector 79 with towers of about 27 floors and around 70% open area. People started moving in around 2022.",
        paint:
          "In flats this new, the builder's paint is usually plain. Owners often choose new colours, accent and texture walls, and good coverage for the first monsoon's damp spots.",
      }),
      society({
        slug: "aba-cleo-county",
        name: "ABA Cleo County",
        img: "society-towers",
        type: "High-rise society",
        address: "Sector 121, Noida",
        developer: "ABA Corp (County Group)",
        area: "About 25 acres",
        towers: "About 24",
        homes: "About 2,300 to 3,000",
        flats: "2, 3, 4 BHK and penthouses",
        ready: "Around 2018",
        near: "Sector 121 and the Noida-Greater Noida link road",
        about:
          "Cleo County is a large 25-acre society in Sector 121 with about 24 high-rise towers and a big central green. It is one of the best-known addresses on this side of Noida.",
        paint:
          "Flats here are about eight years old, the usual age for a first full repaint. Families most often ask for washable paint for kids' rooms, damp-proofing on balcony walls, and a fresh coat before festivals.",
      }),
    ],
  },
  {
    id: "expressway",
    title: "Noida Expressway societies",
    text: "Premium societies from Sector 93A to Sector 150.",
    items: [
      society({
        slug: "ats-greens-village",
        name: "ATS Greens Village",
        img: "society-garden",
        type: "Apartment society",
        address: "Sector 93A, Noida",
        developer: "ATS Group",
        area: "About 17 to 18 acres",
        towers: "About 25",
        homes: "About 730 to 750",
        flats: "3 and 4 BHK",
        near: "Noida Expressway and Sector 93 market",
        about:
          "ATS Greens Village is a large, leafy society at the start of the Noida Expressway, with about 25 towers on 17 to 18 acres. Most homes are big 3 and 4 BHK flats of about 1,300 to 2,800 sq ft.",
        paint:
          "Big flats with lots of green around them get damp and fungus on outer and balcony walls after the monsoon. We treat damp first, then repaint with anti-fungal paint where it is needed.",
      }),
      society({
        slug: "eldeco-utopia",
        name: "Eldeco Utopia",
        img: "society-gate",
        type: "Apartment society",
        address: "Sector 93A, Noida",
        developer: "Eldeco Group",
        area: "About 18 acres",
        homes: "About 945",
        flats: "2, 3 and 4 BHK",
        ready: "Around 2012",
        near: "Noida Expressway and Sector 93 market",
        about:
          "Eldeco Utopia is an Eldeco Group society in Sector 93A on the Noida Expressway, with about 945 homes on roughly 18 acres. Flats are large, from about 1,300 to over 3,000 sq ft.",
        paint:
          "These flats are about 14 years old, so they usually need putty repairs, crack filling and full repaints. Large homes like these suit texture walls, wallpaper and wood polish.",
      }),
      society({
        slug: "grand-omaxe",
        name: "Grand Omaxe",
        img: "society-dusk",
        type: "High-rise society",
        address: "Sector 93B, Noida",
        developer: "Omaxe",
        area: "About 25 acres",
        towers: "About 22",
        homes: "About 1,320",
        flats: "2 and 3 BHK",
        ready: "Around 2008",
        near: "Noida Expressway, next to a large reserve forest",
        about:
          "Grand Omaxe is a 25-acre Omaxe society in Sector 93B with 22 towers of about 10 floors. Omaxe says it sits next to a 325-acre reserve forest, which keeps the society green and quiet.",
        paint:
          "Many flats here are nearly 20 years old and on their third or fourth repaint, and the trees around keep walls damp. Old layers of paint often need scraping, and walls may need damp treatment and fresh primer first.",
      }),
      society({
        slug: "lotus-boulevard",
        name: "Lotus Boulevard",
        img: "society-towers",
        type: "High-rise society",
        address: "Sector 100, Noida",
        developer: "3C Company",
        area: "About 40 acres",
        towers: "About 29 to 31",
        homes: "About 3,100",
        flats: "2 and 3 BHK",
        near: "Noida Expressway and Sector 100 market",
        about:
          "Lotus Boulevard by 3C is one of the largest societies on the Noida Expressway: about 3,100 homes in roughly 30 towers of up to 30 floors on a 40-acre campus.",
        paint:
          "In a society this large, we plan around fixed work hours, entry passes for painters and the service lift. Common jobs here are repainting flats before moving in or renting out, and treating balcony damp.",
      }),
      society({
        slug: "parx-laureate",
        name: "Parx Laureate",
        img: "society-living",
        type: "Luxury society",
        address: "Sector 108, Noida",
        developer: "Laureate Buildwell",
        area: "About 11 acres",
        towers: "About 9",
        homes: "About 560 to 750",
        flats: "3, 4 and 5 BHK",
        ready: "Around 2021",
        near: "Noida Expressway and Sector 108",
        about:
          "Parx Laureate is a luxury society on the Noida Expressway in Sector 108, with large 3, 4 and 5 BHK homes in about nine towers on roughly 11 acres.",
        paint:
          "Luxury flats call for premium finishes: low-sheen paint, designer textures, metallic accent walls and good wood polish. We also take care with expensive floors and fittings while we work.",
      }),
      society({
        slug: "paras-tierea",
        name: "Paras Tierea",
        img: "society-facade",
        type: "High-rise society",
        address: "Sector 137, Noida",
        developer: "Paras Buildtech",
        area: "About 30 acres",
        towers: "About 28",
        homes: "About 3,500 to 4,000",
        flats: "1, 2 and 3 BHK",
        ready: "Around 2016",
        near: "Sector 137 metro station",
        about:
          "Paras Tierea is a large society of about 28 towers of roughly 27 floors on 30 acres in Sector 137, beside the Sector 137 Aqua Line metro station. It has thousands of homes, many of them compact 1 and 2 BHK flats.",
        paint:
          "Many flats here are rented out, so we often repaint between tenants and can finish quickly. We also fix damp walls and repaint grills and railings.",
      }),
      society({
        slug: "gulshan-vivante",
        name: "Gulshan Vivante",
        img: "society-lobby",
        type: "High-rise society",
        address: "Sector 137, Noida",
        developer: "Gulshan Homz",
        area: "About 6 to 6.5 acres",
        towers: "About 11",
        homes: "About 780",
        flats: "2, 3 and 4 BHK",
        ready: "Around 2015 to 2016",
        near: "Sector 137 metro station",
        about:
          "Gulshan Vivante is a Gulshan Homz society in Sector 137 with about 11 towers of 23 floors on around 6 acres. Families have lived here since about 2015.",
        paint:
          "These flats are about ten years old, when most families do their first full repaint. That usually means crack filling, putty, primer and two coats of washable paint.",
      }),
      society({
        slug: "ats-pristine",
        name: "ATS Pristine",
        img: "society-dusk",
        type: "Luxury society",
        address: "Sector 150, Noida",
        developer: "ATS Group",
        area: "About 18 acres",
        homes: "About 1,000",
        flats: "3 and 4 BHK",
        near: "Sector 150 sports city and the Sector 148 metro station",
        about:
          "ATS Pristine is a luxury ATS society in green Sector 150 on the Noida Expressway, with large 3 and 4 BHK homes of about 1,750 to 3,200 sq ft.",
        paint:
          "Owners here usually want a premium finish: textures, designer walls and wood polish. Large glass walls and balconies also need paint that stands up to the sun.",
      }),
      society({
        slug: "tata-eureka-park",
        name: "Tata Eureka Park",
        img: "society-clubhouse",
        type: "High-rise society",
        address: "Sector 150, Noida",
        developer: "Tata Housing (Tata Value Homes)",
        area: "About 20 acres",
        towers: "About 20",
        homes: "About 2,500 across both phases",
        flats: "2 and 3 BHK",
        ready: "From around 2025",
        near: "Sector 150 sports city and the Sector 148 metro station",
        about:
          "Tata Eureka Park is a Tata Housing society in Sector 150 with about 20 towers of 28 floors on roughly 20 acres, built in two phases. Families have been moving in since around 2025.",
        paint:
          "Most flats here have just been handed over. Owners usually ask us to change builder colours, add accent and texture walls, fix small cracks and paint balcony walls.",
      }),
    ],
  },
  {
    id: "greater-noida",
    title: "Greater Noida societies",
    text: "Large societies in Greater Noida and Noida Extension.",
    items: [
      society({
        slug: "gaur-city-2-14th-avenue",
        name: "Gaur City 2, 14th Avenue",
        img: "society-towers",
        type: "High-rise society",
        address: "Sector 16C, Greater Noida West",
        developer: "Gaursons",
        area: "About 16 acres",
        towers: "About 19 to 21",
        homes: "About 4,700 to 5,000",
        flats: "1, 2 and 3 BHK",
        near: "Gaur Chowk and Gaur City 2",
        about:
          "14th Avenue is one of the biggest blocks in Gaursons' Gaur City 2 township in Greater Noida West, with about 20 towers of 30 floors and close to 5,000 compact homes.",
        paint:
          "With so many flats, we keep prices clear and fixed per flat. Common jobs are budget-friendly repaints, damp fixes and quick repaints between tenants.",
      }),
      society({
        slug: "ace-aspire",
        name: "Ace Aspire",
        img: "society-clubhouse",
        type: "High-rise society",
        address: "Techzone 4, Greater Noida West",
        developer: "Ace Group",
        area: "About 7 acres",
        towers: "9",
        homes: "About 990",
        flats: "2, 2.5 and 3 BHK",
        near: "Techzone 4 and Gaur Chowk",
        about:
          "Ace Aspire is a gated society of nine towers on about 7 acres in Techzone 4, Greater Noida West, with around 70% of the land kept open.",
        paint:
          "Popular jobs here are first full repaints, accent walls in the living room, kids' rooms, and damp treatment on outer walls.",
      }),
      society({
        slug: "aba-cherry-county",
        name: "ABA Cherry County",
        img: "society-facade",
        type: "High-rise society",
        address: "Techzone 4, Greater Noida West",
        developer: "ABA Corp (County Group)",
        area: "About 12 acres",
        towers: "13",
        homes: "About 1,750",
        flats: "2, 3 and 4 BHK",
        ready: "Around 2016",
        near: "Techzone 4 and Gaur Chowk",
        about:
          "Cherry County is a 13-tower society on about 12 acres in Techzone 4, and was among the first in Greater Noida West to get its full completion certificate. People have lived here since around 2016.",
        paint:
          "These flats are about ten years old, so most need a full repaint with crack and putty repairs. Seepage near bathrooms and on balcony walls is also common and best fixed before painting.",
      }),
      society({
        slug: "purvanchal-royal-city",
        name: "Purvanchal Royal City",
        img: "society-dusk",
        type: "Apartment society",
        address: "Sector Chi 5, Greater Noida",
        developer: "Purvanchal Projects",
        area: "About 22 acres",
        towers: "About 17",
        homes: "About 2,500",
        flats: "2, 3 and 4 BHK",
        ready: "From around 2019",
        near: "Pari Chowk and Knowledge Park",
        about:
          "Purvanchal Royal City is a 22-acre township in Sector Chi 5, Greater Noida, built in two phases with about 17 towers of 23 floors.",
        paint:
          "Typical jobs here are repainting whole flats, adding textures to the living room, and fixing damp on outer and balcony walls before the monsoon.",
      }),
      society({
        slug: "ats-greens-paradiso",
        name: "ATS Greens Paradiso",
        img: "society-garden",
        type: "Apartment society",
        address: "Sector Chi 4, Greater Noida",
        developer: "ATS Group",
        area: "About 32 acres",
        towers: "About 24",
        homes: "About 1,030",
        flats: "3 and 4 BHK",
        near: "Pari Chowk and the Noida-Greater Noida Expressway",
        about:
          "ATS Greens Paradiso is a 32-acre ATS township in Sector Chi 4 with about 24 towers of 13 floors and plenty of open green space. Flats are large, from about 1,600 to 2,800 sq ft.",
        paint:
          "Large flats with green views suit soft, natural colours and washable paint. All the trees and lawns also mean damp and fungus on outer walls, which we treat before painting.",
      }),
      society({
        slug: "omaxe-nri-city",
        name: "Omaxe NRI City",
        img: "society-gate",
        type: "Township",
        address: "Sector Omega 2, Greater Noida",
        developer: "Omaxe",
        area: "About 85 acres",
        flats: "Apartments, villas and plots",
        ready: "Around 2007",
        near: "Pari Chowk and Knowledge Park",
        about:
          "Omaxe NRI City is an 85-acre Omaxe township in Sector Omega 2, Greater Noida, with apartments, villas and residential plots. It was launched in 2003 and residents have lived here since around 2007.",
        paint:
          "Villas and independent floors need exterior painting and waterproofing as well as interiors. We handle the whole house: walls, terrace waterproofing, gates and grills, and wood polish.",
      }),
    ],
  },
];

export const SOCIETIES: Society[] = SOCIETY_GROUPS.flatMap((g) => g.items);

export function getSociety(slug: string) {
  return SOCIETIES.find((s) => s.slug === slug);
}

/** The listing group a society is in, e.g. for "Other societies nearby" */
export function societyGroup(slug: string) {
  return SOCIETY_GROUPS.find((g) => g.items.some((s) => s.slug === slug));
}
