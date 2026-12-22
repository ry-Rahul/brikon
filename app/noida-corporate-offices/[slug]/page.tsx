import { OFFICE_KIND } from "@/components/serve/kinds";
import { placeRoute } from "@/components/serve/placeRoute";
import { OFFICE_GROUPS } from "@/lib/offices";

// One page per place in lib/offices.ts, built ahead of time; other slugs show the 404 page
const r = placeRoute(OFFICE_KIND, OFFICE_GROUPS, "Office");
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
