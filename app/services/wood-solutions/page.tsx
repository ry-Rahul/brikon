import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import { LeadFormCard } from "@/components/LeadForm";
import LeadButton from "@/components/LeadButton";
import FAQ from "@/components/FAQ";
import WoodHero from "@/components/wood/WoodHero";
import WoodRange from "@/components/wood/WoodRange";
import WoodTypes from "@/components/wood/WoodTypes";
import WoodContent from "@/components/wood/WoodContent";
import { WOOD_FAQS } from "@/components/wood/content";
import { wrap } from "@/lib/ui";
import cardGuide from "@/public/wood/card-guide.webp";
import cardPalette from "@/public/wood/card-palette.webp";
import bannerRange from "@/public/wood/banner-range.webp";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Wood Polish & Wood Finishing Services in Noida & NCR | Brikon Paints",
  "PU, melamine, polish and stain finishes for doors, furniture, kitchens and outdoor wood in Noida & NCR. Expert wood polishing with a free site visit.",
  "/services/wood-solutions"
);

const Arrow = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
    <path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GUIDES = [
  {
    href: "/blogs/pu-vs-melamine-wood-finish",
    img: cardGuide,
    alt: "Living room with a carved wood sculpture, wood wall art and a teak armchair",
    big: "Wood",
    small: "Finish Guide",
    text: "PU or melamine? Gloss or matt? Read our simple guide to picking the right finish for every piece of wood in your home.",
  },
  {
    href: "/colour-catalogue/brown-wall-colours",
    img: cardPalette,
    alt: "A fan of wood stain swatches from light oak to deep walnut",
    big: "Wood Tone",
    small: "Palette",
    text: "From pale oak to rich walnut and modern greens and blues, browse warm wood-friendly shades and find the tone you love.",
  },
];

const STEPS = [
  "Tell us about your wood: what it is, where it is and the look you want.",
  "Our expert visits, checks the wood and recommends the right finish with a clear quote.",
];

// Sections far down the page skip rendering work until they are scrolled near.
const lazySection = "[content-visibility:auto] [contain-intrinsic-size:auto_900px]";

export default function WoodSolutionsPage() {
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <WoodHero />
        <WoodRange />
        <WoodTypes />

        {/* Guide + palette cards */}
        <section aria-label="Wood finish guides" className={`bg-white pb-[clamp(40px,5vw,72px)] ${lazySection}`}>
          <ul className={`${wrap} grid gap-8 md:grid-cols-2`}>
            {GUIDES.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="group block text-ink no-underline">
                  <div className="relative aspect-[1070/856] overflow-hidden rounded-[20px] bg-[#2a150c]">
                    <Image src={g.img} alt={g.alt} placeholder="blur" sizes="(min-width: 768px) 50vw, 100vw" className="size-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <p className="absolute bottom-[8%] left-[6%] leading-[.95] text-white [text-shadow:0_2px_16px_rgb(0_0_0/.35)]">
                      <span className="block font-display text-[clamp(40px,6vw,88px)] font-extrabold tracking-tight">{g.big}</span>
                      <span className="block text-[clamp(34px,5vw,74px)] font-normal tracking-tight">{g.small}</span>
                    </p>
                  </div>
                  <p className="mt-5 text-[clamp(17px,1.5vw,21px)] leading-relaxed text-[#3b3f45]">{g.text}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-[16px] font-semibold text-brand group-hover:underline">
                    Explore <Arrow size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Explore range banner */}
        <section aria-labelledby="wood-explore-title" className={`grid grid-cols-[minmax(0,1fr)] bg-[#3a2417] text-white md:grid-cols-[1.25fr_1fr] ${lazySection}`}>
          <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[440px]">
            <Image src={bannerRange} alt="Kitchen with natural wood stools, counter and floor" placeholder="blur" sizes="(min-width: 768px) 56vw, 100vw" className="absolute inset-0 size-full object-cover" />
          </div>
          <div className="flex flex-col justify-center bg-gradient-to-br from-[#5a3a28] to-[#2b1a10] px-[clamp(24px,5vw,80px)] py-12">
            <h2 id="wood-explore-title" className="font-display max-w-[13ch] text-[clamp(32px,3.8vw,56px)] leading-[1.08] font-semibold tracking-tight">
              Explore Our Range of Wood Finishes
            </h2>
            <p className="mt-5 max-w-[40ch] text-[clamp(17px,1.5vw,21px)] leading-relaxed text-white/85">
              Premium wood finishing by Brikon Paints, crafted to bring out every grain and detail.
            </p>
            <a href="#wood-finishes" className="mt-8 inline-flex min-h-[52px] w-fit items-center gap-3 rounded-full border-2 border-white px-7 text-[17px] font-semibold text-white no-underline transition hover:bg-white hover:text-[#2b1a10]">
              View finishes <Arrow />
            </a>
          </div>
        </section>

        {/* How it works */}
        <section aria-labelledby="wood-how-title" className={`relative isolate overflow-hidden bg-[#2a150c] text-white ${lazySection}`}>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[url(/wood/grain-dark.webp)] bg-[length:100%_100%]" />
          <div className={`${wrap} grid items-center gap-10 py-[clamp(48px,7vw,110px)] lg:grid-cols-2`}>
            <h2 id="wood-how-title" className="font-display text-[clamp(36px,4.6vw,68px)] leading-[1.1] font-extrabold tracking-tight lg:pl-10">
              Find your perfect <span className="text-[#f1b740]">Wood Finish</span> with a few clicks.
            </h2>
            <div className="rounded-[24px] bg-[#7a4a2c]/45 p-[clamp(24px,3.5vw,48px)] backdrop-blur-sm">
              <p className="text-[clamp(24px,2.2vw,32px)] font-bold">How it works?</p>
              <ol className="relative mt-6 grid gap-7">
                <span aria-hidden className="absolute top-8 bottom-8 left-[54px] w-px bg-white/30" />
                {STEPS.map((s, n) => (
                  <li key={n} className="relative grid grid-cols-[108px_1fr] items-start gap-5">
                    <span className="rounded-full bg-[#5a3320] py-2 text-center text-[17px] font-semibold">Step {n + 1}</span>
                    <span className="pt-1 text-[clamp(16px,1.4vw,19px)] leading-snug text-white/90">{s}</span>
                  </li>
                ))}
              </ol>
              <LeadButton className="mt-8 inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-full bg-[#f1b740] px-8 text-[18px] font-semibold text-[#2a150c] transition hover:bg-[#ffc955] sm:ml-[128px] sm:w-[calc(100%-128px)]">
                Get started <Arrow />
              </LeadButton>
            </div>
          </div>
        </section>

        {/* Lead form */}
        <section aria-labelledby="wood-form-title" className={`bg-white py-[clamp(48px,6vw,88px)] ${lazySection}`}>
          <div className={`${wrap}`}>
            <div className="grid items-center gap-8 rounded-[24px] border border-line p-[clamp(20px,4vw,64px)] lg:grid-cols-[1fr_480px] lg:gap-16">
              <div>
                <h2 id="wood-form-title" className="font-display text-[clamp(38px,5vw,72px)] leading-[1.02] font-extrabold tracking-tight text-[#8a4b2a]">
                  Beautiful Wood
                  <br />
                  Finishing Service
                </h2>
                <p className="mt-5 max-w-[34ch] text-[clamp(17px,1.6vw,22px)] leading-snug text-mute">
                  Say goodbye to wood polishing hassles with our trained team and expert supervision.
                </p>
              </div>
              <LeadFormCard idPrefix="wd" className="w-full" />
            </div>
          </div>
        </section>

        <div className={lazySection}>
          <WoodContent />
        </div>
        <FAQ items={WOOD_FAQS} title="Wood Finish FAQs" openFirst initial={5} />
      </main>
      <Footer />
    </>
  );
}
