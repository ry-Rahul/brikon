import { FACILITY_KIND } from "@/components/serve/kinds";
import { placeRoute } from "@/components/serve/placeRoute";
import { FACILITY_GROUPS } from "@/lib/facilities";

// One page per place in lib/facilities.ts, built ahead of time; other slugs show the 404 page
const r = placeRoute(FACILITY_KIND, FACILITY_GROUPS, "Warehouse");
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
