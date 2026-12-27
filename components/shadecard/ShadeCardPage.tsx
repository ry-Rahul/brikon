import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LeadFormCard } from "@/components/LeadForm";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import ShadeCardBrowser from "@/components/shadecard/ShadeCardBrowser";
import { CATALOGUE } from "@/lib/colours";
import { shadeTotal } from "@/lib/shadeCards";
import type { ShadeCardPageBrand } from "@/lib/shade-cards/brands";
import { wrap } from "@/lib/ui";


/** Page title and description for a brand's shade card page. */
export function shadeCardMetadata(brand: ShadeCardPageBrand): Metadata {
  const total = shadeTotal(brand.families).toLocaleString("en-IN");
  return {
    title: `${brand.name} Shade Card: ${total}+ Colours with Codes | Brikon Home Painting`,
    description: `Browse the ${brand.name} shade card online: ${total}+ colours with names and codes across ${brand.families.length} colour families. Search by name or code and book a free colour consultation.`,
    alternates: { canonical: `/colour-catalogue/${brand.slug}` },
  };
}

/**
 * A brand's whole shade card page: hero with the lead form, then the family row, search
 * and every shade (ShadeCardBrowser). Each /colour-catalogue/shadeCard-* route renders this with its own data.
 */
export default function ShadeCardPage({ brand }: { brand: ShadeCardPageBrand }) {
  const total = shadeTotal(brand.families);
  // A thin strip of every family's colour, used as the hero's accent
  const stripes = brand.families.map((f) => f.hex);
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <section className="relative isolate overflow-hidden bg-navy text-white">
          <Image src={brand.heroImage ?? "/misc/shade-card-fan.webp"} alt={brand.heroAlt ?? "Fan deck of paint colour swatches"} fill priority sizes="100vw" className="-z-10 object-cover object-center" />
          {/* Darkens the photo so the text on the left and the form on the right both stand out */}
          <div aria-hidden className={`absolute inset-0 -z-10 bg-gradient-to-r ${brand.heroTint ?? "from-navy/90 via-navy/65 to-navy/30"}`} />
          <div className={`${wrap} grid items-center gap-10 py-12 lg:grid-cols-[1fr_440px] lg:py-16`}>
            <div>
              <nav aria-label="Breadcrumb" className="text-[13px] text-white/75">
                <Link href="/" className="text-inherit no-underline hover:text-white">Home</Link>
                <span className="mx-1.5">/</span>
                <Link href={CATALOGUE} className="text-inherit no-underline hover:text-white">Colour catalogue</Link>
                <span className="mx-1.5">/</span>
                <span className="text-white">{brand.name} shade card</span>
              </nav>
              {/* Gold label on the default navy; white on a custom wash, where gold would blend in */}
              <p className={`mt-6 text-[12px] font-bold tracking-[.18em] ${brand.heroTint ? "text-white/90" : "text-gold"}`}>SHADE CARD</p>
              <h1 className="mt-2 text-[clamp(30px,3.6vw,48px)] font-semibold leading-tight">{brand.name} Shade Card</h1>
              <p className="mt-3 max-w-[58ch] text-white/85">
                Find the right shade for every room. Browse {total.toLocaleString("en-IN")} {brand.name} colours with their names and codes, then let
                our painters bring them to your walls.
              </p>
              <div className="mt-6 flex h-3 w-full max-w-[420px] overflow-hidden rounded-full ring-1 ring-white/30" aria-hidden>
                {stripes.map((c) => (
                  <span key={c} className="flex-1" style={{ background: c }} />
                ))}
              </div>
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                {[
                  [total.toLocaleString("en-IN"), "Shades"],
                  [String(brand.families.length), "Colour families"],
                  ["Free", "Colour consultation"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <dt className="sr-only">{l}</dt>
                    <dd className="text-[28px] font-semibold leading-none">{n}</dd>
                    <dd className="mt-1 text-[13px] text-white/70">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <LeadFormCard idPrefix="sc" />
          </div>
        </section>
        <ShadeCardBrowser brand={brand.name} brandSlug={brand.slug} families={brand.families} pdf={brand.pdf} showDownload={brand.showDownload ?? true} noShadeCard={brand.noShadeCard} />
      </main>
      <Footer />
    </>
  );
}
