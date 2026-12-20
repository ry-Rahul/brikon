import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import { ColourCatalogue } from "@/components/colour";
import { CATALOGUE, FAMILIES, getFamily } from "@/lib/colours";
import { pageMeta } from "@/lib/site";
import { shadesOf } from "@/lib/colour-shades";

type Props = { params: Promise<{ family: string }> };

// One page per colour family, built ahead of time; other slugs show the 404 page
export const dynamicParams = false;
export function generateStaticParams() {
  return FAMILIES.map((f) => ({ family: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = getFamily((await params).family);
  if (!f) return {};
  return pageMeta(
    `${f.name} Wall Paint Colours | Brikon Home Paintingainting`,
    `${f.blurb} Explore ${shadesOf(f.slug).length} ${f.name.toLowerCase()} shades by room, tone and temperature.`,
    `${CATALOGUE}/${f.slug}`
  );
}

export default async function FamilyPage({ params }: Props) {
  const family = getFamily((await params).family);
  if (!family) notFound();
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <ColourCatalogue family={family} />
      </main>
      <Footer />
    </>
  );
}
