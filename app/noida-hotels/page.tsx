import type { Metadata } from "next";
import ServePage from "@/components/serve/ServePage";
import { HOTELS_PATH, HOTEL_GROUPS } from "@/lib/hotels";
import { pageMeta } from "@/lib/site";
import { listIndexable } from "@/lib/indexing";

export const metadata: Metadata = pageMeta(
  "Hotel Painting Services in Noida & Greater Noida | Brikon",
  "Painting, texture, wood polish and waterproofing for hotels in Noida and Greater Noida. See the leading hotels in our service area and book a free site visit.",
  HOTELS_PATH,
  { index: listIndexable(HOTELS_PATH) }
);

export default function HotelsPage() {
  return (
    <ServePage
      crumb="Noida hotels"
      title="Hotel painting in Noida"
      intro="Interior and exterior painting, textures, wood polish and waterproofing for hotels across Noida and Greater Noida. We visit the property, check every surface, and give you a written quote."
      bg="/services/noida-hotels-bg.webp"
      bgAlt="Hotel lobby lounge with armchairs, a marble floor and pendant lights"
      jumps={[{ id: "noida", label: "See Noida hotels" }, { id: "greater-noida", label: "See Greater Noida hotels" }]}
      groups={HOTEL_GROUPS}
      cta="Need your hotel painted?"
    />
  );
}
