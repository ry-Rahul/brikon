import Link from "next/link";
import RateCards from "@/components/pricing/RateCards";
import { CITIES } from "@/lib/cities";
import { PRICE_CAVEAT, RATE_NOTE } from "@/lib/pricing";
import { wrap } from "@/lib/ui";

/** Home page price block: the published rates (from lib/pricing.ts), with links to the calculator and city pages */
export default function HomePrices() {
  return (
    <section className="mt-[clamp(40px,5vw,72px)] bg-navy py-[clamp(40px,5vw,72px)] text-white" id="prices" aria-labelledby="prices-title">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:items-center lg:gap-14`}>
        <div>
          <h2 id="prices-title" className="text-[clamp(28px,3.2vw,42px)] font-semibold leading-tight">House painting prices</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-white/85">
            Clear rates {RATE_NOTE}. {PRICE_CAVEAT}
          </p>
          <Link
            href="/resources/tools/paint-quotation"
            className="mt-6 inline-flex min-h-[46px] items-center rounded-full bg-white px-6 text-[15px] font-semibold text-navy no-underline hover:bg-sky"
          >
            Calculate your painting cost →
          </Link>
          <p className="mt-6 text-[15px] text-white/80">Prices and painting in your city:</p>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {CITIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className="inline-flex rounded-full border border-white/30 px-3.5 py-1.5 text-[14px] font-medium text-white no-underline hover:bg-white/10">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <RateCards dark />
      </div>
    </section>
  );
}
