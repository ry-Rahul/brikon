import type { Metadata } from "next";
import ServePage from "@/components/serve/ServePage";
import { FACILITIES_PATH, FACILITY_GROUPS } from "@/lib/facilities";
import { pageMeta } from "@/lib/site";
import { listIndexable } from "@/lib/indexing";

export const metadata: Metadata = pageMeta(
  "Warehouse & Cold Storage Painting in Noida & Greater Noida | Brikon",
  "Painting and waterproofing for warehouses and cold storages in Noida, Greater Noida and Dadri. See the industrial areas and facilities in our service area and book a free site visit.",
  FACILITIES_PATH,
  { index: listIndexable(FACILITIES_PATH) }
);

export default function FacilitiesPage() {
  return (
    <ServePage
      crumb="Warehouses & cold storage"
      title="Warehouse & cold storage painting in Noida"
      intro="Interior and exterior painting and waterproofing for industrial buildings across Noida, Greater Noida and Dadri. We visit the site, check the walls and roof, and give you a written quote."
      bg="/services/warehouse-cold-storage-bg.webp"
      bgAlt="Large warehouse interior with storage racks and a concrete floor"
      jumps={[{ id: "warehouses", label: "See warehouses" }, { id: "cold-storage", label: "See cold storages" }]}
      groups={FACILITY_GROUPS}
      cta="Need your facility painted?"
    />
  );
}
