import ShadeCardPage, { shadeCardMetadata } from "@/components/shadecard/ShadeCardPage";
import { BRANDS } from "@/lib/shade-cards/brands";

// Settings (photo, colours, PDF link, download banners) are in lib/shade-cards/brands.ts
const brand = BRANDS["shadeCard-asianPaints"];

export const metadata = shadeCardMetadata(brand);

export default function AsianPaintsShadeCardPage() {
  return <ShadeCardPage brand={brand} />;
}
