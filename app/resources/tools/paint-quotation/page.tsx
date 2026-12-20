import type { Metadata } from "next";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import QuotationTool from "@/components/QuotationTool";
import TransformProcess from "@/components/TransformProcess";
import { band, wrap } from "@/lib/ui";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Wall Painting Cost Calculator: Price per Sq Ft | Brikon Home Paintingainting",
  "Estimate your home painting cost per sq ft in two quick steps. Get a free site visit and an itemised wall painting quotation from Brikon Home Paintingainting in Noida & NCR.",
  "/resources/tools/paint-quotation"
);

// Line icons, drawn in brand blue
const icons = {
  palette: (
    <>
      <rect x="6" y="6" width="18" height="18" rx="2" />

    </>
  ),
  medal: (
    <>
      <path d="M20 4h24l-6 12H26z" />
    </>
  ),
  house: (
    <>
      <path d="M6 30L30 8l24 22" />
    </>
  ),
  shield: (
    <>
      <path d="M32 4l22 8v17c0 14-9.5 24-22 29C19.5 53 10 43 10 29V12z" />

    </>
  ),
  rupee: (
    <>
      <circle cx="32" cy="32" r="26" />
      <path d="M23 20h18M23 27h18M30 20c7 0 9 3.5 9 7s-3 7-10 7h-6l15 13" />
    </>
  ),
  clock: (
    <>
      <circle cx="32" cy="34" r="22" />
      <path d="M24 33l6 6 11-12" />
      <path d="M10 10l6 6M54 10l-6 6" />
    </>
  ),
};

// Sample promises; change to match what Brikon actually offers.
const reasons: { icon: keyof typeof icons; title: string; text: string }[] = [
  { icon: "palette", title: "Colour consultancy", text: "Help choosing shades for every room, with a preview before you paint." },
  { icon: "medal", title: "Quality workmanship", text: "Trained painters, proper surface preparation and a smooth, even finish." },
  { icon: "house", title: "Hassle-free experience", text: "A site supervisor tracks the work and keeps you updated throughout." },
  { icon: "shield", title: "Home protection", text: "Furniture and floors are covered, and the site is cleaned after work." },
  { icon: "rupee", title: "No hidden cost", text: "A written, itemised quote before we start. Transparent pricing." },
  { icon: "clock", title: "On-time completion", text: "Schedule agreed upfront and followed by a supervised team." },
];

export default function PaintQuotationPage() {
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <QuotationTool />
        <TransformProcess />

        {/* About the tool */}
        <section className="pt-[clamp(40px,6vw,72px)]">
          <div className={wrap}>
            <h2 className="text-[clamp(22px,2vw,28px)] font-semibold mb-3">Painting Quotation Calculator</h2>
            <p className="text-[clamp(16px,1.3vw,18px)] leading-relaxed text-ink/85">
              Working out how much paint you need and what it will cost takes time. With the Brikon painting quotation calculator,
              you just tell us the type of project, whether it is the inside or outside of your home, and the carpet area, then share
              your contact details. Our painting executive will call you to understand your needs and arrange a free site visit, where
              we measure your walls, check their condition and give you an exact, itemised quotation.
            </p>
          </div>
        </section>

        {/* Why choose us */}
        <section className={band}>
          <div className={wrap}>
            <div className="text-center mb-[clamp(32px,5vw,64px)]">
              <h2 className="text-[clamp(32px,3.6vw,48px)] font-semibold">Why Choose Us?</h2>
              <p className="mt-3 text-[clamp(17px,1.5vw,22px)] text-ink/80">Discover what sets Brikon apart from the rest.</p>
            </div>
            <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map((r) => (
                <li key={r.title} className="flex gap-5">
                  <svg
                    viewBox="0 0 64 64"
                    className="flex-none size-[clamp(56px,5vw,76px)] text-brand"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    adfasdfadsfashfjaskfd
                  </svg>
                  <div>
                    <h3 className="text-[clamp(19px,1.6vw,24px)] font-semibold">{r.title}</h3>
                    <p className="mt-2 text-[clamp(15px,1.25vw,18px)] leading-snug text-mute">{r.text}</p>
                  </div>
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
