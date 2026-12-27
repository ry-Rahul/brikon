import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlaceDetailPage from "@/components/serve/PlaceDetailPage";
import { SOCIETY_KIND } from "@/components/serve/kinds";
import { pageMeta } from "@/lib/site";
import { getSociety, societyCity, societyGroup, SOCIETIES } from "@/lib/societies";

type Props = { params: Promise<{ slug: string }> };

// One page per society in lib/societies.ts, built ahead of time; other slugs show the 404 page
export const dynamicParams = false;
export function generateStaticParams() {
  return SOCIETIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSociety((await params).slug);
  if (!s) return {};
  return pageMeta(
    `Painting Services in ${s.name}, ${s.address} | Brikon`,
    `Flat painting, textures, waterproofing and wood polish for homes in ${s.name}, ${s.address}. Free site visit and a written quote from Brikon.`,
    s.href!
  );
}

export default async function SocietyPage({ params }: Props) {
  const s = getSociety((await params).slug);
  if (!s) notFound();
  const others = (societyGroup(s.slug)?.items ?? []).filter((o) => o.slug !== s.slug).map((o) => ({ ...o, href: o.href! }));
  return (
    <PlaceDetailPage
      kind={SOCIETY_KIND}
      place={{
        ...s,
        facts: [
          ["Developer", s.developer],
          ["Location", s.address],
          ["Land area", s.area],
          ["Towers", s.towers],
          ["Homes", s.homes],
          ["Flat types", s.flats],
          ["Lived in since", s.ready],
          ["Close to", s.near],
        ],
      }}
      others={others}
      extras={{ flatSizes: s.flatSizes, repaintCost: s.repaintCost, workRules: s.workRules, photos: s.photos, city: societyCity(s) }}
    />
  );
}
