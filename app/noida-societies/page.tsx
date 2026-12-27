import type { Metadata } from "next";
import ServePage from "@/components/serve/ServePage";
import { SOCIETIES_PATH, SOCIETY_GROUPS } from "@/lib/societies";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Society & Apartment Painting in Noida & Greater Noida | Brikon",
  "Flat painting, society exterior painting and waterproofing in Noida and Greater Noida. See the well-known societies in our service area and book a free site visit.",
  SOCIETIES_PATH
);

export default function SocietiesPage() {
  return (
    <ServePage
      crumb="Noida societies"
      title="Society & flat painting in Noida"
      intro="Painting for single flats and whole societies across Noida and Greater Noida: interiors, exteriors, common areas and waterproofing. We follow your society's working hours and entry rules, and give you a written quote."
      bg="/services/noida-societies-bg.webp"
      bgAlt="High-rise residential society tower with landscaped lawns"
      jumps={[{ id: "expressway", label: "Noida Expressway" }, { id: "greater-noida", label: "Greater Noida" }]}
      groups={SOCIETY_GROUPS}
      cta="Need your flat or society painted?"
    />
  );
}
