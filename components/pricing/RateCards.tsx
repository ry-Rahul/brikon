import { RATES, RATE_NOTE, type Tier } from "@/lib/pricing";

const BLURB: Record<Tier, string> = {
  Economy: "Good-quality emulsion with a smooth matt finish",
  Premium: "Washable, low-odour emulsion with a soft sheen",
  Luxury: "Top-end, stain-resistant paint that lasts longer",
};

/** The three per sq ft rates from lib/pricing.ts, as cards */
export default function RateCards({ dark = false }: { dark?: boolean }) {
  return (
    <ul className="grid grid-cols-3 gap-2.5 sm:gap-4">
      {(Object.keys(RATES) as Tier[]).map((t) => (
        <li key={t} className={`rounded-2xl p-3 sm:p-5 ${dark ? "bg-white/10 text-white" : "border border-line bg-white"}`}>
          <p className={`text-[12px] font-semibold uppercase tracking-wide sm:text-[14px] ${dark ? "text-white/75" : "text-mute"}`}>{t}</p>
          <p className="mt-1 text-[26px] font-bold leading-none sm:text-[34px]">
            ₹{RATES[t]}
            <span className={`block text-[13px] font-medium sm:ml-1 sm:inline sm:text-[15px] ${dark ? "text-white/75" : "text-mute"}`}>/ sq ft</span>
          </p>
          <p className={`mt-2 hidden text-[14px] leading-snug sm:block ${dark ? "text-white/80" : "text-[#3d4148]"}`}>{BLURB[t]}</p>
        </li>
      ))}
      <li className="sr-only">Rates are {RATE_NOTE}.</li>
    </ul>
  );
}
