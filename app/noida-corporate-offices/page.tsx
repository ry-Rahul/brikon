import type { Metadata } from "next";
import ServePage from "@/components/serve/ServePage";
import { OFFICES_PATH, OFFICE_GROUPS } from "@/lib/offices";
import { pageMeta } from "@/lib/site";
import { listIndexable } from "@/lib/indexing";

export const metadata: Metadata = pageMeta(
  "Office Painting Services in Noida | Corporate & IT Parks | Brikon",
  "Interior and exterior painting for corporate offices, IT parks and business towers in Noida. See the major office buildings in our service area and book a free site visit.",
  OFFICES_PATH,
  { index: listIndexable(OFFICES_PATH) }
);

export default function OfficesPage() {
  return (
    <ServePage
      crumb="Noida corporate offices"
      title="Corporate office painting in Noida"
      intro="Interior and exterior painting, textures, wood polish and waterproofing for offices, IT parks and business towers across Noida. We visit the site, measure the work, and give you a written quote."
      bg="/services/noida-offices-bg.webp"
      bgAlt="Bright open-plan office floor with desks and large windows"
      jumps={[{ id: "expressway", label: "Noida Expressway" }, { id: "sector-62", label: "Sector 62 IT hub" }]}
      groups={OFFICE_GROUPS}
      cta="Need your office painted?"
    />
  );
}
