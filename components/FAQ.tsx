import Link from "next/link";
import { wrap } from "@/lib/ui";
import { RATES } from "@/lib/pricing";

// Questions and answers. Wrap words in **double stars** to show them in bold.
// The same list feeds the FAQ structured data for Google, so edit it in one place.
export type FaqItem = { q: string; a: string };

const faqs: FaqItem[] = [
  { q: "How do I book Brikon home painting service?", a: "Request a callback on this page or message us on WhatsApp. Our team will visit your home, measure the walls and give you a clear, itemised quote before any work starts." },
  { q: "Who will paint my house?", a: "Trained and verified professional **house painters** from the Brikon team, with a supervisor who checks the work at every stage." },
  { q: "Will Brikon clean up my house after the painting is done?", a: "Yes. Cleanup and a proper handover walkthrough are part of every Brikon job. We leave your home ready to live in, not just freshly painted." },
  { q: "What tools do you use, and how do they help me?", a: "We use sanding machines to get a smooth base, then rollers and sprayers for an even coat. This means a cleaner finish, less mess and faster **wall painting**." },
  { q: "What safety and hygiene rules does the Brikon team follow on site?", a: "Our painters wear protective gear, follow safe working practices on ladders and scaffolding, and keep the work area clean and covered throughout the job." },
  { q: "Will Brikon help me shift and cover furniture before painting starts?", a: "Yes. Basic furniture shifting and full covering of furniture, floors and fittings are included in the service." },
  { q: "How do I estimate the cost of painting a room?", a: "Room painting cost depends on three things: the paintable wall and ceiling area, the paint you choose, and the condition of the surface (cracks, dampness or old peeling paint need extra prep). Brikon publishes its rates and gives you an itemised quote, so you know exactly what you are paying for." },
  { q: "Can you help me choose the right colours for my home?", a: "Yes. Our team will help you pick shades and finishes that suit your room size, lighting and furniture, so you can decide with confidence." },
  { q: "What should I do to prepare my home before the painters arrive?", a: "Put away valuables and fragile items, and make sure the rooms to be painted are easy to reach. We will take care of the rest." },
  { q: "How long does the painting process take?", a: "It depends on the size of your home, the condition of the walls and any design work involved. We share a timeline with your quote, before the work starts." },
  { q: "Do you offer eco-friendly or low-VOC paint options?", a: "Yes. Low-VOC and low-odour paints are available. They are a good choice for bedrooms, kids' rooms and homes where people will stay in during the work." },
  { q: "How can I make my painted walls last longer?", a: "Wipe walls gently with a soft, damp cloth, avoid harsh chemical cleaners, and fix any dampness or leakage early before it damages the paint." },
  { q: "Do you offer a warranty on painting work?", a: "Yes. Brikon **painting services** come with a workmanship warranty. The details depend on the paint and the work done, and they are written into your quote." },
  { q: "What is the wall primer price and why is it important?", a: "Primer cost depends on the type and the area to be covered. Primer helps paint stick properly and gives a more even colour and a longer-lasting finish, so skipping it usually costs more later." },
  { q: "Which is the best paint for interior walls?", a: "Washable emulsion paints are usually the best choice for interiors. They are easy to clean and hold up well to everyday wear. We will recommend the right grade for each room and budget." },
  { q: "What does it cost to paint a house interior?", a: `Our rates are ₹${RATES.Economy}, ₹${RATES.Premium} or ₹${RATES.Luxury} per sq ft of paintable area, paint and labour included, depending on the paint range. The final cost depends on the area, the condition of the walls and any design or texture work, and is confirmed in an itemised quote after a free site visit.` },
  { q: "What if I'm not satisfied with the final result?", a: "Tell us during the handover walkthrough. We will fix any touch-ups needed before we close the job, and our support team stays reachable after that." },
  { q: "How long does it take to paint a typical 2BHK apartment?", a: "A repaint usually takes 4 to 6 working days. It can take up to about 10 days when the walls need heavy repair or fresh putty, or there is design work." },
];

// Answers may use **bold** and [link text](/path). For Google's structured data both become plain text.
const plain = (s: string) => s.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

// "a **b** [c](/d)" -> ["a ", <strong>b</strong>, " ", <Link>c</Link>]
const rich = (s: string) =>
  s.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <Link key={i} href={link[2]} className="font-medium text-brand underline underline-offset-2 hover:text-navy">
          {link[1]}
        </Link>
      );
    const bold = part.match(/^\*\*(.+?)\*\*$/);
    return bold ? <strong key={i} className="font-semibold text-ink">{bold[1]}</strong> : part;
  });

// FAQ structured data for Google rich results
/**
 * FAQ accordion plus FAQPage structured data for Google.
 * With no props it shows the home page questions; pass `items` for another page.
 */
export default function FAQ({
  items = faqs,
  title = "Frequently asked questions",
  openFirst = false,
  initial,
}: {
  items?: FaqItem[];
  title?: string;
  openFirst?: boolean;
  /** Show only this many questions at first, with a "View all" button for the rest */
  initial?: number;
}) {
  const more = initial !== undefined && items.length > initial;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: plain(f.q),
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };
  return (
    <section className="py-[clamp(48px,6vw,88px)]" id="faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className={wrap}>
        <h2 className="text-center text-[clamp(26px,2.8vw,38px)] font-semibold" id="frequently-asked-questions">
          {title}
        </h2>
        <div className="max-w-[900px] mx-auto mt-[clamp(20px,3vw,40px)]">
          {/* Checked by the "View all" button: shows the hidden questions (no JavaScript needed) */}
          {more && <input type="checkbox" id="faq-all" className="peer sr-only" aria-label="View all questions" />}
          {items.map((f, i) => (
            <details
              key={f.q}
              open={openFirst && i === 0}
              className={`group border-b border-[#d9d9d9] ${more && i >= initial ? "hidden peer-checked:block" : ""}`}
            >
              <summary className="flex items-center justify-between gap-6 cursor-pointer list-none py-5 sm:py-6 text-[16px] sm:text-[18px] font-semibold leading-snug text-[#232323]">
                {f.q}
                {/* + when closed, × in a grey circle when open */}
                <span aria-hidden className="grid flex-none place-items-center size-10 rounded-full transition group-open:bg-[#ececec]">
                  <svg width="20" height="20" viewBox="0 0 24 24" className="transition-transform duration-200 group-open:rotate-45">
                    <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="-mt-2 pb-6 pr-14 text-[15px] sm:text-[16px] leading-relaxed text-[#555]">{rich(f.a)}</p>
            </details>
          ))}
          {more && (
            <label
              htmlFor="faq-all"
              aria-hidden
              className="mx-auto mt-8 flex w-fit cursor-pointer items-center gap-2 rounded-full border-2 border-ink px-7 py-2.5 text-[15px] font-semibold uppercase tracking-wide text-ink transition hover:bg-ink hover:text-white peer-checked:hidden peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2"
            >
              View all
            </label>
          )}
        </div>
      </div>
    </section>
  );
}
