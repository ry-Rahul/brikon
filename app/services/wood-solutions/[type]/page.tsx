import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import { LeadFormCard } from "@/components/LeadForm";
import WoodListing from "@/components/wood/WoodListing";
import WoodGuides from "@/components/wood/WoodGuides";
import WoodGuideContent, { WOOD_TYPE_FAQS } from "@/components/wood/WoodGuideContent";
import FAQ from "@/components/FAQ";
import { WOOD_BASE, WOOD_TYPES, getWoodType, woodTypeHref } from "@/components/wood/finishes";
import { SITE_URL, pageMeta } from "@/lib/site";
import { wrap } from "@/lib/ui";
import hero from "@/public/wood/listing-hero.webp";

type Props = { params: Promise<{ type: string }> };

// One page per card on the wood solutions page (Furniture, Kitchen & Bar, ...); any other address is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return WOOD_TYPES.map((t) => ({ type: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getWoodType((await params).type);
  return t ? pageMeta(t.title, t.description, woodTypeHref(t.slug)) : {};
}

export default async function WoodTypePage({ params }: Props) {
  const t = getWoodType((await params).type);
  if (!t) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: t.h1,
        serviceType: "Wood polishing and finishing",
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: ["Noida", "Greater Noida", "Ghaziabad", "Delhi"].map((name) => ({ "@type": "City", name })),
        url: `${SITE_URL}${woodTypeHref(t.slug)}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Wood Solutions", item: `${SITE_URL}${WOOD_BASE}` },
          { "@type": "ListItem", position: 3, name: t.name, item: `${SITE_URL}${woodTypeHref(t.slug)}` },
        ],
      },
    ],
  };

  const crumb = "text-inherit no-underline hover:underline";

  return (
    <>
      <Header />
      <LeadPopup />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main>
        {/* Hero: room photo with the heading, and the lead form on the right (below the photo on phones) */}
        <section className="relative bg-[#2a150c] text-white">
          <div className="absolute inset-0 max-lg:static max-lg:aspect-[1440/600]">
            <Image src={hero} alt="Living room with dark polished wood wall panelling, a brown leather sofa and a wooden coffee table" priority placeholder="blur" sizes="100vw" className="size-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent max-lg:hidden" />
          </div>
          <div className={`${wrap} relative grid grid-cols-[minmax(0,1fr)] gap-8 py-8 lg:min-h-[620px] lg:grid-cols-[minmax(0,1fr)_480px] lg:items-center lg:py-14`}>
            <div className="lg:self-end lg:pb-10">
              <nav aria-label="Breadcrumb" className="mb-4 text-[14px] text-white/80">
                <Link href="/" className={crumb}>Home</Link> / <Link href={WOOD_BASE} className={crumb}>Wood Solutions</Link> /{" "}
                <span aria-current="page">{t.name}</span>
              </nav>
              <h1 className="max-w-[16ch] text-[clamp(32px,3.6vw,52px)] font-semibold leading-[1.1] tracking-tight [text-shadow:0_2px_16px_rgb(0_0_0/.4)]">
                {t.h1}
              </h1>
              <p className="mt-4 max-w-[52ch] text-[clamp(16px,1.3vw,18px)] leading-relaxed text-white/90">{t.intro}</p>
            </div>
            <div>
              <p className="mb-3 text-[20px] font-semibold lg:sr-only">Connect with our experts for wood finish advice</p>
              <LeadFormCard idPrefix="wt" className="w-full" />
            </div>
          </div>
        </section>

        {/* Filters + products */}
        <section aria-labelledby="wt-products-title" className="bg-[#f5f5f5] py-[clamp(32px,5vw,64px)]">
          <div className={wrap}>
            <h2 id="wt-products-title" className="mb-6 text-[clamp(26px,2.6vw,36px)] font-semibold text-ink">
              {t.range ? `${t.name} clear wood finishes` : `Wood finishes for ${t.name.toLowerCase()}`}
            </h2>
            <WoodListing category={t.category} range={t.range} />
          </div>
        </section>

        {/* Expert advice form */}
        <section aria-labelledby="wt-form-title" className="bg-white py-[clamp(48px,6vw,88px)]">
          <div className={wrap}>
            <div className="grid items-center gap-8 rounded-[24px] border border-line p-[clamp(20px,4vw,64px)] lg:grid-cols-[1fr_480px] lg:gap-16">
              <div>
                <h2 id="wt-form-title" className="font-display text-[clamp(38px,5vw,72px)] leading-[1.02] font-extrabold tracking-tight text-[#8a4b2a]">
                  Get Expert
                  <br />
                  Advice
                </h2>
                <p className="mt-5 max-w-[34ch] text-[clamp(17px,1.6vw,22px)] leading-snug text-mute">
                  Say goodbye to wood polishing hassles with our trained team and expert supervision.
                </p>
              </div>
              <LeadFormCard idPrefix="wte" className="w-full" />
            </div>
          </div>
        </section>

        {/* Tools & inspiration */}
        <h2 className="bg-white pb-8 text-center font-display text-[clamp(28px,3.4vw,48px)] font-bold tracking-tight text-[#5a3320]">
          Tools for you &amp; Inspirations for your home
        </h2>
        <WoodGuides />

        {/* Long-form guide + FAQs (with FAQ structured data for Google) */}
        <WoodGuideContent />
        <FAQ items={WOOD_TYPE_FAQS} title="FAQs for Wood Paint & Polish" openFirst initial={5} />
      </main>
      <Footer />
    </>
  );
}
