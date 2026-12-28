import ShadeDetailPage, { shadeDetailMetadata } from "@/components/shadecard/ShadeDetailPage";
import { BRANDS } from "@/lib/shade-cards/brands";

const brand = BRANDS["shadeCard-nerolacPaints"];
type Props = { params: Promise<{ shade: string }> };

// 7,790 noindexed shade pages: render each request instead of caching every page with ISR,
// which used up Vercel's free ISR write allowance (every page written again after each deploy).
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  return shadeDetailMetadata(brand, (await params).shade);
}

export default async function NerolacPaintsShadePage({ params }: Props) {
  return <ShadeDetailPage brand={brand} slug={(await params).shade} />;
}
