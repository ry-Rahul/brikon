import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import { LeadFormCard } from "@/components/LeadForm";
import type { FaqItem } from "@/components/FAQ";
import PlanButton from "@/components/painting/PlanButton";
import { PLANS, type ServiceBlock } from "@/components/painting/plans";
import { SHADE_CARDS } from "@/lib/shadeCards";
import { wrap } from "@/lib/ui";

/** What changes between the painting service pages (interior, exterior, ...) */
export type PaintingService = {
  /** Hero photo on Cloudinary, e.g. "v1797313451/interiorPaints.webp". Its title text is part of the image. */
  hero: { id: string; width: number; height: number; alt: string };
  /** Hidden page heading (the visible one is in the hero photo) */
  h1: string;
  beforeAfter: { src: string; width: number; height: number; alt: string };
  /** Lead form field id prefix, unique per page */
  idPrefix: string;
  contentLabel: string;
  content: ServiceBlock[];
  faqTitle: string;
  faqs: FaqItem[];
};

const cld = (id: string, w: number) => `https://res.cloudinary.com/xy9mbaf8/image/upload/f_auto,q_auto,w_${w}/${id}`;

const totalShades = SHADE_CARDS.reduce((n, b) => n + (b.shades ?? 0), 0);

// "see [our cards](/x) now" -> ["see ", <Link>our cards</Link>, " now"]
const withLinks = (s: string): ReactNode[] =>
  s.split(/\[([^\]]+)\]\(([^)]+)\)/g).reduce<ReactNode[]>((out, part, i, all) => {
    if (i % 3 === 0) out.push(part);
    else if (i % 3 === 1)
      out.push(
        <Link key={i} href={all[i + 1]} className="font-medium text-brand underline underline-offset-2 hover:text-navy">
          {part}
        </Link>
      );
    return out;
  }, []);

const Check = ({ className = "" }: { className?: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden className={`mt-1 flex-none ${className}`}>
    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const PROMISES = [
  {
    label: "On-time Delivery",
    svg: (
      <svg viewBox="0 0 48 48" className="size-14" {...icon}>
        <circle cx="24" cy="22" r="13" className="text-brand" stroke="currentColor" />
        <path d="M24 14v8l5 4" className="text-brand" stroke="currentColor" />
        <path d="M8 40h32M14 40v-3M34 40v-3" />
      </svg>
    ),
  },
  {
    label: "Transparent Pricing",
    svg: (
      <svg viewBox="0 0 48 48" className="size-14" {...icon}>
        <path d="M12 6h20l6 6v30l-4-3-4 3-4-3-4 3-4-3-4 3V8a2 2 0 012-2z" />
        <path d="M19 15h10M19 15c5 0 5 7 0 7h-1l8 7M19 18.5h10" className="text-brand" stroke="currentColor" />
      </svg>
    ),
  },
  {
    label: "Curated Colours",
    svg: (
      <svg viewBox="0 0 48 48" className="size-14" {...icon}>
        <rect x="8" y="8" width="11" height="32" rx="2" />
        <path d="M19 14l9-5 6 10-15 18" />
        <path d="M19 30l17-12 4 7-21 15" className="text-brand" stroke="currentColor" />
        <circle cx="13.5" cy="34" r="1.6" />
      </svg>
    ),
  },
  {
    label: "Hassle-Free Experience",
    svg: (
      <svg viewBox="0 0 48 48" className="size-14" {...icon}>
        <path d="M8 22h7v18H8z" className="text-brand" stroke="currentColor" />
        <path d="M15 23l7-13c3 0 4 2 3.5 5L24 21h11a3 3 0 013 3.5l-2.5 12A3 3 0 0132.5 39H15" />
      </svg>
    ),
  },
];

/** Layout shared by the painting service pages: hero with form, before/after, plans, why Brikon, tools, articles and FAQs. */
export default function PaintingServicePage({ s }: { s: PaintingService }) {
  const widths = [800, 1200, 1600, 2400, 3264].filter((w) => w <= s.hero.width);
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        {/* Hero: the photo carries the title; the form sits over its right side on large screens */}
        <section className="relative bg-cream lg:h-[clamp(640px,41.67vw,820px)]">
          <h1 className="sr-only">{s.h1}</h1>
          {/* eslint-disable-next-line @next/next/no-img-element -- already optimised and resized by Cloudinary */}
          <img
            src={cld(s.hero.id, Math.min(1600, s.hero.width))}
            srcSet={[...widths, s.hero.width].map((w) => `${cld(s.hero.id, w)} ${w}w`).join(", ")}
            sizes="100vw"
            alt={s.hero.alt}
            width={s.hero.width}
            height={s.hero.height}
            fetchPriority="high"
            className="block h-auto w-full max-sm:aspect-[16/10] max-sm:object-cover max-sm:object-left lg:absolute lg:inset-0 lg:size-full lg:object-cover lg:object-left"
          />
          <div className={`${wrap} relative flex items-center justify-end py-6 lg:absolute lg:inset-0 lg:py-10`}>
            <LeadFormCard idPrefix={s.idPrefix} className="w-full min-w-0 lg:w-[480px] lg:flex-none" />
          </div>
        </section>

        {/* Before / after */}
        <section className={`${wrap} grid items-center gap-10 py-[clamp(48px,6vw,88px)] md:grid-cols-[minmax(0,440px)_1fr] lg:gap-16`}>
          <Image
            src={s.beforeAfter.src}
            alt={s.beforeAfter.alt}
            width={s.beforeAfter.width}
            height={s.beforeAfter.height}
            sizes="(min-width: 768px) 440px, 100vw"
            className="mx-auto w-full max-w-[440px] rounded-2xl shadow-[0_18px_40px_rgb(15_20_28/.12)]"
          />
          <div>
            <h2 className="text-[clamp(30px,3.6vw,48px)] font-bold leading-[1.1] tracking-tight text-ink">
              Your Home,
              <br />
              Beautifully Reimagined
            </h2>
            <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-[#4a4f57]">
              Starting a home painting or renovation project is exciting, but making the right choices can feel overwhelming.
            </p>
            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-[#4a4f57]">
              With the Brikon Home Painting painting service, you get a seamless, safe and expertly managed experience, from choosing colours to the final
              coat.
            </p>
            <ul className="mt-9 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {PROMISES.map((p) => (
                <li key={p.label} className="flex flex-col items-center gap-3 text-center text-ink">
                  {p.svg}
                  <span className="max-w-[11ch] text-[16px] font-semibold leading-snug">{p.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Plans */}
        <section className={`${wrap} grid gap-6 pb-[clamp(48px,6vw,88px)] lg:grid-cols-[1fr_repeat(3,minmax(0,1fr))] lg:gap-7`}>
          <div className="self-center">
            <h2 className="text-[clamp(30px,3.4vw,46px)] font-bold leading-[1.1] tracking-tight text-ink">Choose your perfect plan</h2>
            <p className="mt-4 text-[18px] leading-relaxed text-mute">Tailored painting services, designed around your home and needs.</p>
          </div>
          {PLANS.map((p) => (
            <div key={p.name} className={`flex flex-col rounded-2xl p-7 sm:p-8 ${p.tint}`}>
              <h3 className={`text-[clamp(32px,3vw,44px)] font-bold leading-none ${p.title}`}>{p.name}</h3>
              <p className="mt-6 text-[14px] text-mute">Includes:</p>
              <ul className={`mt-3 grid gap-2.5 text-[16px] ${p.text}`}>
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <Check />
                    {it}
                  </li>
                ))}
              </ul>
              {p.warranty && (
                <>
                  <p className="mt-6 text-[14px] text-mute">Warranty:</p>
                  <p className={`mt-2 flex gap-2.5 text-[16px] ${p.text}`}>
                    <Check />
                    {p.warranty}
                  </p>
                  <p className="mt-2 text-[12px] text-mute">* Applicable product warranty.</p>
                </>
              )}
              <div className="mt-8 flex flex-1 flex-col">
                <PlanButton plan={p.name} />
              </div>
            </div>
          ))}
        </section>

        {/* Why Brikon: comparison banner (scrolls sideways on phones so the text stays readable) */}
        <section className={`${wrap} pb-[clamp(48px,6vw,88px)]`}>
          <h2 className="sr-only">Reasons to opt for Brikon Home Painting</h2>
          <div className="-mx-4 overflow-x-auto px-4 pb-2 [scrollbar-width:thin] md:mx-0 md:px-0">
            <Image
              src="/services/brikon-paints-promise-banner.webp"
              alt="Reasons to opt for Brikon Home Painting: genuine branded paints, end-to-end managed, wall health checkup, material and labour cost included, furniture and electrical outlets masking, post-painting cleanup and on-time completion, compared with others"
              width={2000}
              height={783}
              sizes="(min-width: 1360px) 1360px, (min-width: 768px) 100vw, 760px"
              className="h-auto w-full min-w-[760px] rounded-2xl"
            />
          </div>
          <p className="mt-2 text-center text-[13px] text-mute md:hidden">Swipe to see more →</p>
        </section>

        {/* Tools */}
        <section className={`${wrap} grid gap-5 pb-[clamp(48px,6vw,88px)] md:grid-cols-2`}>
          {/* The banner carries its own title and "Calculate now" button: the whole image is the link */}
          <Link
            href="/resources/tools/paint-quotation"
            aria-label="Painting Quotation Calculator: find out your painting cost with a quick estimate"
            className="block overflow-hidden rounded-2xl shadow-[0_18px_40px_rgb(15_20_28/.08)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_rgb(15_20_28/.16)] motion-reduce:hover:translate-y-0"
          >
            <Image
              src="/services/painting-quotation-calculator.png"
              alt="Painting Quotation Calculator: find out your painting cost with a quick estimate"
              width={2400}
              height={2006}
              sizes="(min-width: 1360px) 670px, (min-width: 768px) 50vw, 100vw"
              className="block h-auto w-full"
            />
          </Link>
          <Link
            href="/colour-catalogue/shadeCard-asianPaints"
            className="group relative isolate flex min-h-[260px] flex-col justify-center overflow-hidden rounded-2xl p-7 text-white no-underline transition duration-300 hover:-translate-y-1.5 motion-reduce:hover:translate-y-0"
          >
            <div aria-hidden className="absolute inset-0 -z-10 flex transition duration-500 group-hover:scale-105">
              {["#b5533c", "#d9824b", "#e9b949", "#8fae6b", "#3f8f8a", "#2f6c9e", "#3c4f8c", "#7a4f8f", "#c25d7a"].map((c) => (
                <span key={c} className="flex-1" style={{ background: c }} />
              ))}
            </div>
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
            <h3 className="text-[clamp(22px,2.2vw,30px)] font-semibold leading-tight">Got a colour in mind?</h3>
            <p className="mt-2 max-w-[34ch] text-[15px] text-white/90">
              Explore {totalShades.toLocaleString("en-IN")}+ shades from Asian Paints, Nerolac, Dulux and Nippon, and shortlist your favourites.
            </p>
            <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border-2 border-white px-5 py-2 text-[15px] font-semibold transition group-hover:bg-white group-hover:text-ink">
              Explore shade cards <span aria-hidden>→</span>
            </span>
          </Link>
        </section>

        {/* About interior painting */}
        <section aria-label={s.contentLabel} className="bg-cream-2 py-[clamp(48px,6vw,88px)]">
          <div className={`${wrap} grid max-w-[1100px] gap-12`}>
            {s.content.map((b) => (
              <article key={b.heading}>
                <h2 className="text-[clamp(24px,2.6vw,34px)] font-bold leading-tight tracking-tight text-ink">{b.heading}</h2>
                <div className="mt-4 grid gap-3 text-[16px] leading-relaxed text-[#3d4148] sm:text-[17px]">
                  {b.paras.map((p) => (
                    <p key={p}>{withLinks(p)}</p>
                  ))}
                </div>
                {b.types && (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {b.types.map((t) => (
                      <div key={t.name} className="rounded-2xl border border-line bg-white p-6 sm:odd:last:col-span-2">
                        <h3 className="text-[19px] font-semibold text-ink">{t.name}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#4a4f57]">{t.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <FAQ items={s.faqs} title={s.faqTitle} openFirst initial={5} />
      </main>
      <Footer />
    </>
  );
}
