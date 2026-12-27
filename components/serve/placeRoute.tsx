import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlaceDetailPage, { type PlaceKind } from "@/components/serve/PlaceDetailPage";
import type { Place, PlaceGroup } from "@/lib/facilities";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

/** Quick-facts rows for a place: where it is, its size or capacity, then its own extra facts */
function factsOf(p: Place): [string, string | undefined][] {
  return [
    ["Location", p.address],
    ["Size", p.size],
    ["Rooms", p.rooms ? `About ${p.rooms}` : undefined],
    ["Beds", p.beds],
    ["Temperature", p.temp],
    ...(p.facts ?? []),
  ];
}

/**
 * Everything a /<category>/[slug] route needs for one "We Serve" category. A route file uses it like:
 *   const r = placeRoute(HOTEL_KIND, HOTEL_GROUPS, "Hotel");
 *   export const dynamicParams = false;
 *   export const generateStaticParams = r.generateStaticParams; ...
 */
export function placeRoute(kind: PlaceKind, groups: PlaceGroup[], what: string) {
  const all = groups.flatMap((g) => g.items);
  const find = async (params: Props["params"]) => {
    const { slug } = await params;
    return all.find((p) => p.slug === slug);
  };

  return {
    generateStaticParams: () => all.map((p) => ({ slug: p.slug })),

    generateMetadata: async ({ params }: Props): Promise<Metadata> => {
      const p = await find(params);
      if (!p) return {};
      return pageMeta(
        `${p.name}, ${p.address} | ${what} Painting by Brikon`,
        `${p.about.split(". ")[0].replace(/\.$/, "")}. Brikon paints, waterproofs and polishes ${what.toLowerCase()}s like ${p.name}: free site visit and written quote.`,
        p.href,
        // Directory pages stay out of Google until Brikon has worked there (see lib/indexing.ts)
        { index: p.index === true }
      );
    },

    Page: async ({ params }: Props) => {
      const p = await find(params);
      if (!p) notFound();
      const group = groups.find((g) => g.items.includes(p));
      const others = (group?.items ?? []).filter((o) => o !== p);
      return <PlaceDetailPage kind={kind} place={{ ...p, facts: factsOf(p) }} others={others} />;
    },
  };
}
