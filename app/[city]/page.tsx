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
import { RATES } from "@/lib/pricing";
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
  return pageMeta(
    `Wall Painting Services in ${c.name} | Home Painters | Brikon Home Painting`,
    `Professional wall painting services in ${c.name}: interior & exterior painting, waterproofing and wood polish. Free site visit, itemised per sq ft quote and full cleanup.`,
    `/${c.slug}`
  );
}

const SERVICES = [
  { name: "Interior Painting", text: "Bedrooms, living rooms and kitchens in washable, low-odour paints.", href: "/services/brikon-paints-painting-service/interior-paints-and-textures", img: "/services/interior-painting.webp" },
  { name: "Exterior Painting", text: "Weatherproof paints and textures that stand up to sun and rain.", href: "/services/brikon-paints-painting-service/exterior-paints-and-textures", img: "/services/exterior-painting.webp" },
  { name: "Waterproofing", text: "Terrace, roof, bathroom and wall seepage fixed at the source.", href: "/services/waterproofing-solutions", img: "/services/waterproofing-services.webp" },
  { name: "Wood Finishing", text: "PU, melamine and polish for doors, furniture and kitchens.", href: "/services/wood-solutions", img: "/services/wood-solutions.webp" },
];

const PROMISES = ["Free site visit & wall check", "Itemised per sq ft quote", "Trained, supervised painters", "Furniture covered, full cleanup"];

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
                Wall Painting Services in <span className="text-[#f2b046]">{c.name}</span>
              </h1>
              <p className="mt-4 max-w-[56ch] text-[clamp(17px,1.5vw,20px)] text-white/90 [text-shadow:0_1px_8px_rgb(0_0_0/.6)]">{c.tagline}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {PROMISES.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[16px] font-medium text-white [text-shadow:0_1px_6px_rgb(0_0_0/.6)]">
                    <Tick light /> {p}
                  </li>
                ))}
              </ul>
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
              <div className="rounded-2xl bg-navy p-6 text-white">
                <h2 className="text-[22px] font-semibold">Painting cost in {c.name}</h2>
                <p className="mt-2 text-[15px] text-white/80">Repaint rates per sq ft of paintable area, paint and labour included:</p>
                <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
                  {Object.entries(RATES).map(([tier, rate]) => (
                    <div key={tier} className="rounded-xl bg-white/10 px-2 py-3">
                      <dt className="text-[13px] text-white/75">{tier}</dt>
                      <dd className="text-[22px] font-bold">₹{rate}</dd>
                    </div>
                  ))}
                </dl>
                <Link href="/resources/tools/paint-quotation" className="mt-5 inline-flex min-h-[46px] items-center rounded-full bg-white px-6 text-[15px] font-semibold text-navy no-underline hover:bg-sky">
                  Calculate your cost →
                </Link>
                <p className="mt-3 text-[13px] text-white/70">
                  Read more: <Link href="/blogs/wall-paint-price-per-sq-ft" className="text-white underline">wall painting cost per sq ft</Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <FAQ items={c.faqs} title={`Painting services in ${c.name}: FAQs`} openFirst />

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
