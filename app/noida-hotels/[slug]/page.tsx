import { HOTEL_KIND } from "@/components/serve/kinds";
import { placeRoute } from "@/components/serve/placeRoute";
import { HOTEL_GROUPS } from "@/lib/hotels";

// One page per place in lib/hotels.ts, built ahead of time; other slugs show the 404 page
const r = placeRoute(HOTEL_KIND, HOTEL_GROUPS, "Hotel");
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
