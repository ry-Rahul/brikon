import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import FAQ, { type FaqItem } from "@/components/FAQ";
import { LeadFormCard } from "@/components/LeadForm";
import ShadeDetail from "@/components/shadecard/ShadeDetail";
import { CATALOGUE } from "@/lib/colours";
import { PHONE } from "@/lib/data";
import { findShade, palette, type ShadeCardPageBrand } from "@/lib/shade-cards/brands";
import { wrap } from "@/lib/ui";

const SHADE_FAQS: FaqItem[] = [
  {
    q: "How do I pick paint colours for my home interiors?",
    a: "Start with our shade cards and shortlist the colours you like, family by family. If you would like expert help, book a free colour consultation: our colour consultants suggest shades for each room based on your taste, the light your home gets and your furniture.",
  },
  {
    q: "How do I select colour combinations for my home?",
    a: "Each shade page shows a palette of similar shades from the same colour family, which makes it easy to pair a lighter and a deeper tone. For complete room-by-room combinations, our colour consultants can suggest options during a free colour consultation.",
  },
  {
    q: "I have selected a colour. What now?",
    a: "Book a free site visit. Our team checks your walls, confirms the shade with you and gives you a clear quote. You can also get an instant estimate first with our painting cost calculator.",
  },
  {
    q: "How can I be sure of the colours I see online?",
    a: "Screens show colours differently, so there will always be small variations. Once you have a shortlist, look at the shades on a physical shade card, or paint a small test patch on your wall before you decide.",
  },
  {
    q: "How can I test a colour choice before painting the whole house?",
    a: "Paint a small patch (about 1 ft × 1 ft) on the wall you plan to colour and look at it in morning, afternoon and evening light, next to your furniture and furnishings. It is an easy, safe way to be sure before you commit to painting.",
  },
];

/** Page title and description for one shade's page. */
export function shadeDetailMetadata(brand: ShadeCardPageBrand, slug: string): Metadata {
  const found = findShade(brand, slug);
  if (!found) return {};
  const { shade, family } = found;
  return {
    title: `${shade.name} (${shade.code}) | ${brand.name} Shade | Brikon Home Painting`,
    description: `See ${brand.name} ${shade.name} (colour code ${shade.code}, ${shade.hex}) on the walls of a living room, compare similar ${family.name.toLowerCase()} shades and book a free colour consultation.`,
    // Kept out of Google until each shade page has something unique (e.g. real room photos).
    // Visitors still see the page, and Google still follows its links to the rest of the site.
    robots: { index: false, follow: true },
  };
}

/** One shade's page: the shade on a room's walls with its palette, then tools, the lead form and FAQs. */
export default function ShadeDetailPage({ brand, slug }: { brand: ShadeCardPageBrand; slug: string }) {
  const found = findShade(brand, slug);
  if (!found) notFound();
  const { shade, family } = found;
  const brandHref = `/colour-catalogue/${brand.slug}`;
  const crumb = "text-inherit no-underline hover:text-ink";

  return (
    <>
      <Header />
      <LeadPopup />
      <main className="bg-cream-2">
        <section className={`${wrap} pb-14 pt-8 lg:pb-20`}>
          <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-mute">
            <Link href="/" className={crumb}>Home</Link>
            <span className="mx-1.5">/</span>
            <Link href={CATALOGUE} className={crumb}>Colour catalogue</Link>
            <span className="mx-1.5">/</span>
            <Link href={brandHref} className={crumb}>{brand.name} shade card</Link>
            <span className="mx-1.5">/</span>
            <Link href={`${brandHref}#${family.slug}`} className={crumb}>{family.name}</Link>
          </nav>
          <ShadeDetail brand={brand.name} brandSlug={brand.slug} familyName={family.name} palette={palette(family, shade)} initial={shade} />
        </section>

        {/* Tools */}
        <section className={`${wrap} grid gap-5 pb-14 md:grid-cols-2`}>
          {/* The banner image carries its own title, text and button: the whole image is the link */}
          <Link
            href="/resources/tools/paint-quotation"
            aria-label="Painting Quotation Calculator: get a tailored painting estimate in minutes"
            className="relative block aspect-[2992/816] overflow-hidden rounded-2xl shadow-[0_18px_40px_rgb(15_20_28/.08)] md:aspect-auto md:min-h-[220px] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_rgb(15_20_28/.16)] motion-reduce:hover:translate-y-0"
          >
            {/* Fills the card; trimmed from the left so the title and "Calculate now" on the right stay whole */}
            <Image src="/misc/paint-quotation-calculator-banner.webp" alt="Painting Quotation Calculator banner: get a painting cost estimate in minutes, with a Calculate now button" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-right" />
          </Link>
          <Link href={brandHref} className="group relative isolate flex min-h-[220px] flex-col justify-center overflow-hidden rounded-2xl p-7 text-white no-underline">
            {/* Stripes of every colour family in this brand */}
            <div aria-hidden className="absolute inset-0 -z-10 flex saturate-[1.35] transition duration-500 group-hover:scale-105">
              {brand.families.map((f) => (
                <span key={f.slug} className="flex-1" style={{ background: f.hex }} />
              ))}
            </div>
            {/* Dark only behind the text, so the colours on the right stay bright */}
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
            <h3 className="text-[clamp(20px,1.9vw,26px)] font-semibold leading-tight">Explore the {brand.name} shade card</h3>
            <p className="mt-2 max-w-[36ch] text-[15px] text-white/90">
              Browse every shade across {brand.families.length} colour families and find the one that fits your room.
            </p>
            <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border-2 border-white px-5 py-2 text-[15px] font-semibold">
              See all shades <span aria-hidden>→</span>
            </span>
          </Link>
        </section>

        {/* Lead form */}
        <section className="relative isolate overflow-hidden bg-navy py-14 text-white lg:py-20">
          <Image src="/misc/shade-card-fan.webp" alt="Fan deck of paint colour swatches" fill sizes="100vw" className="-z-10 object-cover object-center" />
          {/* Darkens the photo so the white text on the left reads clearly */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/75 to-navy/40" />
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_460px]`}>
            <div>
              <h2 className="text-[clamp(26px,3vw,38px)] font-semibold">Let us help you</h2>
              <p className="mt-3 max-w-[52ch] text-[17px] text-white/85">
                Love {shade.name}? Our experts will help you pair it with the right shades and paint it beautifully. Fill in the form for a free site visit
                and colour consultation.
              </p>
              <ul className="mt-6 grid gap-3 text-[16px]">
                {["Free site visit and colour consultation", "Clear, upfront quote before work starts", "Trained painters and a tidy finish"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="grid size-7 flex-none place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/30">
                      <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
                        <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-white/80">
                Or call us on{" "}
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="font-semibold text-white no-underline hover:text-sky">
                  {PHONE}
                </a>
              </p>
            </div>
            <LeadFormCard idPrefix="sd" />
          </div>
        </section>

        <FAQ items={SHADE_FAQS} title="FAQs" openFirst />
      </main>
      <Footer />
    </>
  );
}
