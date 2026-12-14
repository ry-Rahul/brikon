import ShadeCardPage, { shadeCardMetadata } from "@/components/shadecard/ShadeCardPage";
import { BRANDS } from "@/lib/shade-cards/brands";

// Settings (photo, colours, PDF link, download banners) are in lib/shade-cards/brands.ts
const brand = BRANDS["shadeCard-nerolacPaints"];

export const metadata = shadeCardMetadata(brand);

export default function NerolacPaintsShadeCardPage() {
  return <ShadeCardPage brand={brand} />;
}
