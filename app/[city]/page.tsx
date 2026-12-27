import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import { LeadFormCard } from "@/components/LeadForm";
import { rich } from "@/components/blog/rich";
import { CITIES, getCity } from "@/lib/cities";
import ContactButtons from "@/components/ContactButtons";
import BhkEstimateTable from "@/components/pricing/BhkEstimateTable";
import RateCards from "@/components/pricing/RateCards";
import BeforeAfter from "@/components/city/BeforeAfter";
import CustomerReviews from "@/components/city/CustomerReviews";
import { PRICE_CAVEAT, RATE_NOTE } from "@/lib/pricing";
import { SITE_URL, pageMeta } from "@/lib/site";
import { wrap } from "@/lib/ui";

// City landing pages, e.g. /wall-painting-services-noida. The list and text live in lib/cities.ts.
type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCity((await params).city);
  if (!c) return {};
  return pageMeta(c.title, c.description, `/${c.slug}`);
}

const SERVICES = [
  { name: "Interior Painting", text: "Bedrooms, living rooms and kitchens in washable, low-odour paints.", href: "/services/brikon-paints-painting-service/interior-paints-and-textures", img: "/services/interior-painting.webp" },
  { name: "Exterior Painting", text: "Weatherproof paints and textures that stand up to sun and rain.", href: "/services/brikon-paints-painting-service/exterior-paints-and-textures", img: "/services/exterior-painting.webp" },
  { name: "Waterproofing", text: "Terrace, roof, bathroom and wall seepage fixed at the source.", href: "/services/waterproofing-solutions", img: "/services/waterproofing-services.webp" },
  { name: "Wood Finishing", text: "PU, melamine and polish for doors, furniture and kitchens.", href: "/services/wood-solutions", img: "/services/wood-solutions.webp" },
];

const PROMISES = ["Free site visit & wall check", "Itemised per sq ft quote", "Trained, supervised painters", "Furniture covered, full cleanup"];

// The same on every city page: what the per sq ft price covers, and what is quoted on its own
const INCLUDED = [
  "Free site visit, wall check and written, itemised quote",
  "Covering furniture, floors and fittings, and basic furniture shifting",
  "Surface cleaning and filling of minor cracks",
  "One coat of primer where needed",
  "Two coats of the paint you choose",
  "Supervisor checks and a full cleanup at handover",
];
const EXTRAS = [
  "Fresh painting on new plaster: full putty, sanding and extra primer (about 35% more)",
  "Damp treatment and [waterproofing](/services/waterproofing-solutions)",
  "[Textures and designer feature walls](/services/brikon-paints-painting-service/interior-paints-and-textures)",
  "[Wood polish](/services/wood-solutions), and enamel on doors, grills and gates",
  "[Exterior walls](/services/brikon-paints-painting-service/exterior-paints-and-textures), measured and priced on their own",
  "Scaffolding for high ceilings and double-height walls",
];
const STEPS: [string, string][] = [
  ["Book a visit", "Call, WhatsApp or fill in the form, and pick a time that suits you."],
  ["Free site visit", "Our expert checks every wall for cracks and damp, measures the area and helps with colours."],
  ["Written quote", "You get an itemised quote per sq ft and a timeline before any work starts."],
  ["Preparation", "Furniture and floors are covered, cracks are filled, and walls are puttied and primed as needed."],
  ["Painting", "Two even coats of your chosen paint, checked by a supervisor at each stage."],
  ["Cleanup and handover", "We clean up, walk through the home with you and fix any touch-ups before we finish."],
];
// Typical working days for an interior repaint of a furnished home
const TIMES: [string, string][] = [
  ["Single room", "1 to 2 days"],
  ["2 BHK", "4 to 6 days"],
  ["3 BHK", "6 to 8 days"],
  ["4 BHK", "8 to 10 days"],
];

const h2c = "text-[clamp(26px,2.8vw,38px)] font-semibold";
const body = "text-[17px] leading-relaxed text-[#3d4148]";

const Tick = ({ light = false }: { light?: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden className={`mt-0.5 flex-none ${light ? "text-[#f2b046]" : "text-brand"}`}>
    <circle cx="12" cy="12" r="11" fill="currentColor" opacity=".12" />
    <path d="M7 12.5l3.2 3.2L17 9" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default async function CityPage({ params }: Props) {
  const c = getCity((await params).city);
  if (!c) notFound();

  const others = CITIES.filter((x) => x.slug !== c.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Wall painting services in ${c.name}`,
        serviceType: "House painting",
        description: c.description,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: { "@type": "City", name: c.name },
        url: `${SITE_URL}/${c.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: `Painting services in ${c.name}`, item: `${SITE_URL}/${c.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <LeadPopup />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main>
        {/* Hero: heading and promises over a photo, with the lead form */}
        <section className="relative isolate overflow-hidden bg-[#2b2b2b] py-[clamp(32px,5vw,72px)] text-white">
          {/* Small, light file on purpose (about 25 KB): it is only a backdrop */}
          <Image src="/cities/city-hero-bg.webp" alt="Empty apartment room being prepared for painting, with a ladder and paint supplies" fill priority sizes="100vw" className="-z-10 object-cover object-[70%_50%]" />
          {/* Dark shade behind the text so it stays readable; lighter on the right where the photo shows */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/60 to-black/35 lg:from-black/75 lg:via-black/50 lg:to-black/20" />
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_480px] lg:gap-14`}>
            <div>
              <nav aria-label="Breadcrumb" className="text-[14px] text-white/80">
                <Link href="/" className="text-inherit hover:text-white">Home</Link> <span aria-hidden>/</span> Painting services in {c.name}
              </nav>
              <h1 className="mt-4 text-[clamp(34px,4.6vw,60px)] font-bold leading-[1.05] tracking-tight [text-shadow:0_2px_14px_rgb(0_0_0/.45)]">
                House Painting Services in <span className="text-[#f2b046]">{c.name}</span>
              </h1>
              <p className="mt-4 max-w-[56ch] text-[clamp(17px,1.5vw,20px)] text-white/90 [text-shadow:0_1px_8px_rgb(0_0_0/.6)]">{c.tagline}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {PROMISES.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[16px] font-medium text-white [text-shadow:0_1px_6px_rgb(0_0_0/.6)]">
                    <Tick light /> {p}
                  </li>
                ))}
              </ul>
              <ContactButtons light className="mt-8" />
            </div>
            <LeadFormCard idPrefix="ct" className="w-full" />
          </div>
        </section>

        {/* About the service in this city */}
        <section className="py-[clamp(40px,5vw,72px)]">
          <div className={`${wrap} max-w-[960px]`}>
            <h2 className="text-[clamp(26px,2.8vw,38px)] font-semibold">Trusted home painters in {c.name}</h2>
            {c.intro.map((p) => (
              <p key={p} className="mt-4 text-[17px] leading-relaxed text-[#3d4148]">{rich(p)}</p>
            ))}
          </div>
        </section>

        {/* Prices: rates, BHK estimates (same logic as the calculator), and what the price includes */}
        <section className="bg-cream-2 py-[clamp(40px,5vw,72px)]" id="prices">
          <div className={wrap}>
            <h2 className={h2c}>House painting cost in {c.name}</h2>
            <p className={`mt-3 max-w-[70ch] ${body}`}>Our rates are {RATE_NOTE}:</p>
            <div className="mt-6">
              <RateCards />
            </div>
            {c.pricing.paras.map((p) => (
              <p key={p} className={`mt-5 max-w-[80ch] ${body}`}>{rich(p)}</p>
            ))}
            <h3 className="mt-9 text-[22px] font-semibold">Estimated cost for a full interior repaint</h3>
            <div className="mt-4">
              <BhkEstimateTable />
            </div>
            {c.pricing.fresh && (
              <>
                <h3 className="mt-9 text-[22px] font-semibold">Estimated cost for fresh painting (new plaster)</h3>
                <div className="mt-4">
                  <BhkEstimateTable job="Fresh paint" />
                </div>
              </>
            )}
            <p className="mt-4 max-w-[80ch] text-[15px] text-mute">
              Walls and ceilings, paint and labour included. Paintable area is worked out as carpet area × 3.5, the same rule our calculator uses. {PRICE_CAVEAT}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/resources/tools/paint-quotation" className="inline-flex min-h-[46px] items-center rounded-full bg-navy px-6 text-[15px] font-semibold text-white no-underline hover:bg-brand">
                Calculate your exact cost →
              </Link>
              <Link href="/blogs/wall-paint-price-per-sq-ft" className="inline-flex min-h-[46px] items-center rounded-full border border-line bg-white px-6 text-[15px] font-semibold text-ink no-underline hover:border-brand hover:text-brand">
                How painting is priced
              </Link>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-line bg-white p-6">
                <h3 className="text-[22px] font-semibold">What the price includes</h3>
                <ul className="mt-4 grid gap-3">
                  {INCLUDED.map((x) => (
                    <li key={x} className="flex gap-2.5 text-[16px] leading-relaxed text-[#3d4148]"><Tick /> {x}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-white p-6">
                <h3 className="text-[22px] font-semibold">What costs extra</h3>
                <p className="mt-1 text-[15px] text-mute">Quoted separately, only if your home needs it:</p>
                <ul className="mt-4 grid gap-3">
                  {EXTRAS.map((x) => (
                    <li key={x} className="flex gap-2.5 text-[16px] leading-relaxed text-[#3d4148]">
                      <span aria-hidden className="mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-gold/20 text-[13px] font-bold text-ink">+</span>
                      <span>{rich(x)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Process and time */}
        <section className="py-[clamp(40px,5vw,72px)]">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14`}>
            <div>
              <h2 className={h2c}>How we paint your home, step by step</h2>
              <ol className="mt-7 grid gap-4 sm:grid-cols-2">
                {STEPS.map(([t, d], i) => (
                  <li key={t} className="rounded-2xl bg-cream p-5">
                    <p className="text-[13px] font-bold tabular-nums tracking-[0.14em] text-gold">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-[18px] font-semibold text-ink">{t}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{d}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6 lg:self-start">
              <h2 className="text-[24px] font-semibold">How long it takes</h2>
              <p className="mt-1 text-[15px] text-mute">Typical working days for an interior repaint:</p>
              <dl className="mt-4 divide-y divide-line">
                {TIMES.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5 text-[16px]">
                    <dt className="text-[#3d4148]">{k}</dt>
                    <dd className="font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[15px] leading-relaxed text-[#3d4148]">{c.time}</p>
              <p className="mt-3 text-[14px] text-mute">Your quote includes a timeline for your home.</p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-cream-2 py-[clamp(40px,5vw,72px)]">
          <div className={wrap}>
            <h2 className="text-[clamp(26px,2.8vw,38px)] font-semibold">Our services in {c.name}</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="group block h-full overflow-hidden rounded-2xl border border-line bg-white text-ink no-underline transition hover:shadow-lg">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={s.img} alt={`${s.name} in ${c.name}`} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-5">
                      <h3 className="text-[19px] font-semibold">{s.name}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{s.text}</p>
                      <span className="mt-3 inline-block text-[15px] font-semibold text-brand group-hover:underline">Learn more →</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Local knowledge */}
        <section className="py-[clamp(40px,5vw,72px)]">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16`}>
            <div>
              <h2 className="text-[clamp(26px,2.8vw,38px)] font-semibold">{c.local.heading}</h2>
              {c.local.paras.map((p) => (
                <p key={p} className="mt-4 text-[17px] leading-relaxed text-[#3d4148]">{rich(p)}</p>
              ))}
              <ul className="mt-6 grid gap-4">
                {c.local.points.map(([label, text]) => (
                  <li key={label} className="flex gap-3 text-[16px] leading-relaxed text-[#3d4148]">
                    <Tick />
                    <span>
                      <strong className="font-semibold text-ink">{label}:</strong> {rich(text)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid content-start gap-6">
              <div className="rounded-2xl border border-line bg-white p-6">
                <h2 className="text-[22px] font-semibold">Areas we cover in {c.name}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.areas.map((a) => (
                    <li key={a} className="rounded-full bg-sky px-3.5 py-1.5 text-[14px] font-medium text-navy">{a}</li>
                  ))}
                </ul>
                <p className="mt-4 text-[14px] text-mute">Don&apos;t see your area? Call or book a visit: we cover most of {c.name}.</p>
              </div>
            </div>
          </div>
        </section>

        <BeforeAfter items={c.beforeAfter} title={`Before and after: homes we painted in ${c.name}`} />
        <CustomerReviews items={c.reviews} title={`What customers in ${c.name} say`} />

        <FAQ items={c.faqs} title={`House painting in ${c.name}: FAQs`} openFirst />

        {/* Call to action */}
        <section className={`${wrap} pb-[clamp(40px,5vw,64px)]`}>
          <div className="flex flex-col gap-6 rounded-3xl bg-navy px-6 py-10 text-white sm:px-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-[clamp(24px,2.6vw,34px)] font-semibold">Get your home painted in {c.name}</h2>
              <p className="mt-2 max-w-[52ch] text-white/80">The site visit and quote are free, with no obligation to book.</p>
            </div>
            <ContactButtons light />
          </div>
        </section>

        {/* Other cities */}
        <section className="bg-cream pb-[clamp(40px,5vw,72px)] pt-10">
          <div className={wrap}>
            <h2 className="text-[22px] font-semibold">We also paint homes in</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/${o.slug}`} className="inline-flex rounded-full border border-line bg-white px-4 py-2 text-[15px] font-medium text-ink no-underline hover:border-brand hover:text-brand">
                    Painting services in {o.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
