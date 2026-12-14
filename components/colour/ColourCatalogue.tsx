import fs from "node:fs";
import path from "node:path";
import { ALL_SHADES, type Family } from "@/lib/colours";
import { wrap } from "@/lib/ui";
import CatalogueHero from "./CatalogueHero";
import FamilyTabs from "./FamilyTabs";
import ColourBrowser from "./ColourBrowser";

/**
 * Room photos for the shade preview. Put a photo in public/colour-rooms named after the
 * shade code, e.g. "bk-2109.webp" for BK 2109, and it is used automatically.
 * Read when the page is built, so add photos before building.
 */
function roomImages(): Record<string, string> {
  const dir = path.join(process.cwd(), "public", "colour-rooms");
  try {
    return Object.fromEntries(
      fs
        .readdirSync(dir)
        .filter((f) => /\.(webp|jpe?g|png|avif)$/i.test(f))
        .map((f) => [f.replace(/\.[^.]+$/, "").toLowerCase(), `/colour-rooms/${f}`])
    );
  } catch {
    return {};
  }
}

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
          shades={family ? family.shades : ALL_SHADES}
          title={family ? `${family.name} shades` : "All shades"}
          roomImages={roomImages()}
        />
      </section>
    </>
  );
}
