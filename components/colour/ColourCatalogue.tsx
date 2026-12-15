import type { Family } from "@/lib/colours";
import { ALL_SHADES, shadesOf } from "@/lib/colour-shades";
import { wrap } from "@/lib/ui";
import CatalogueHero from "./CatalogueHero";
import FamilyTabs from "./FamilyTabs";
import ColourBrowser from "./ColourBrowser";

/**
 * The whole colour catalogue page body. Pass a family for one colour family,
 * or nothing for all colours:
 *
 *   <ColourCatalogue family={getFamily("blue-wall-colours")} />
 *   <ColourCatalogue />
 */
export default function ColourCatalogue({ family }: { family?: Family }) {
  return (
    <>
      <CatalogueHero family={family} />
      <div className={`${wrap} pt-6`}>
        <FamilyTabs active={family?.slug} />
      </div>
      <section className={`${wrap} py-10 sm:py-14`}>
        <ColourBrowser
          key={family?.slug ?? "all"}
          shades={family ? shadesOf(family.slug) : ALL_SHADES}
          title={family ? `${family.name} shades` : "All shades"}
        />
      </section>
    </>
  );
}
