import ShadeCardPage, { shadeCardMetadata } from "@/components/shadecard/ShadeCardPage";
import { BRANDS } from "@/lib/shade-cards/brands";

// Settings (photo, colours, PDF link, download banners) are in lib/shade-cards/brands.ts
const brand = BRANDS["shadeCard-nipponPaints"];

export const metadata = shadeCardMetadata(brand);

export default function NipponPaintsShadeCardPage() {
  return <ShadeCardPage brand={brand} />;
}
