import type { Metadata } from "next";
import ServePage from "@/components/serve/ServePage";
import { HOSPITALS_PATH, HOSPITAL_GROUPS } from "@/lib/hospitals";
import { pageMeta } from "@/lib/site";
import { listIndexable } from "@/lib/indexing";

export const metadata: Metadata = pageMeta(
  "Hospital Painting Services in Noida & Greater Noida | Brikon",
  "Interior and exterior painting and waterproofing for hospitals and clinics in Noida and Greater Noida, with low-odour interior paints. Book a free site visit.",
  HOSPITALS_PATH,
  { index: listIndexable(HOSPITALS_PATH) }
);

export default function HospitalsPage() {
  return (
    <ServePage
      crumb="Noida hospitals"
      title="Hospital painting in Noida"
      intro="Interior and exterior painting and waterproofing for hospitals and clinics across Noida and Greater Noida, with low-odour paints for indoor areas. We visit the site, check the walls, and give you a written quote."
      bg="/services/noida-hospitals-bg.webp"
      bgAlt="Clean, bright hospital lobby with a reception desk and waiting area"
      jumps={[{ id: "private", label: "Private hospitals" }, { id: "government", label: "Government hospitals" }]}
      groups={HOSPITAL_GROUPS}
      cta="Need your hospital or clinic painted?"
    />
  );
}
