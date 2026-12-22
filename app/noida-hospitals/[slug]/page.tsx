import { HOSPITAL_KIND } from "@/components/serve/kinds";
import { placeRoute } from "@/components/serve/placeRoute";
import { HOSPITAL_GROUPS } from "@/lib/hospitals";

// One page per place in lib/hospitals.ts, built ahead of time; other slugs show the 404 page
const r = placeRoute(HOSPITAL_KIND, HOSPITAL_GROUPS, "Hospital");
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
