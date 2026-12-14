import ShadeDetailPage, { shadeDetailMetadata } from "@/components/shadecard/ShadeDetailPage";
import { BRANDS } from "@/lib/shade-cards/brands";

const brand = BRANDS["shadeCard-nipponPaints"];
type Props = { params: Promise<{ shade: string }> };

// Too many shades to build ahead of time: each page is built on its first visit, then kept
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props) {
  return shadeDetailMetadata(brand, (await params).shade);
}

export default async function NipponPaintsShadePage({ params }: Props) {
  return <ShadeDetailPage brand={brand} slug={(await params).shade} />;
}
