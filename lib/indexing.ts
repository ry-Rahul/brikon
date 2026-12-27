// Which "We Serve" pages Google may show in search results.
//
// Hotels, hospitals, offices and warehouses are directories of well-known places, not Brikon projects, so they
// carry <meta name="robots" content="noindex, follow"> and are left out of the sitemap. They stay live and
// crawlable (never block them in robots.txt: Google has to crawl a page to see its noindex).
//
// To put a page back in Google once Brikon has done real work there:
// - a single place page: add `index: true` to that place in lib/hotels.ts, lib/hospitals.ts, lib/offices.ts
//   or lib/facilities.ts (it is then indexable and listed in the sitemap automatically);
// - a whole list page (e.g. /noida-hotels): set it to true below.
// Society pages (/noida-societies) are always indexable.
import { FACILITIES_PATH } from "@/lib/facilities";
import { HOSPITALS_PATH } from "@/lib/hospitals";
import { HOTELS_PATH } from "@/lib/hotels";
import { OFFICES_PATH } from "@/lib/offices";

export const LIST_PAGE_INDEX: Record<string, boolean> = {
  [HOTELS_PATH]: false,
  [HOSPITALS_PATH]: false,
  [OFFICES_PATH]: false,
  [FACILITIES_PATH]: false,
};

/** Whether a "We Serve" list page is indexable (unknown paths default to indexable) */
export const listIndexable = (path: string) => LIST_PAGE_INDEX[path] ?? true;
