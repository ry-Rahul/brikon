import { JOB, RATES, bhkEstimates, inr, type Tier } from "@/lib/pricing";

/**
 * 2, 3 and 4 BHK interior estimates, worked out with the same rule as the cost calculator:
 * carpet area × 3.5 = paintable area, × the per sq ft rate (× 1.35 for fresh painting). Sizes live in lib/pricing.ts.
 */
export default function BhkEstimateTable({ job = "Repaint", caption }: { job?: keyof typeof JOB; caption?: string }) {
  const rows = bhkEstimates(job);
  const tiers = Object.keys(RATES) as Tier[];
  return (
    <>
      {/* Phones: one card per home size */}
      <ul className="grid gap-3 sm:hidden">
        {rows.map((r) => (
          <li key={r.bhk} className="rounded-2xl border border-line bg-white p-4">
            <p className="flex items-baseline justify-between gap-3">
              <span className="text-[18px] font-bold text-ink">{r.bhk}</span>
              <span className="text-[13px] text-mute">
                {r.paintable.toLocaleString("en-IN")} sq ft paintable ({r.carpet.toLocaleString("en-IN")} carpet × 3.5)
              </span>
            </p>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
              {tiers.map((t) => (
                <div key={t} className="rounded-xl bg-cream-2 px-1 py-2">
                  <dt className="text-[12px] text-mute">{t} ₹{RATES[t]}</dt>
                  <dd className="text-[15px] font-bold tabular-nums text-ink">{inr(r.cost[t])}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    <div className="hidden overflow-x-auto rounded-2xl border border-line bg-white sm:block">
      <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
        {caption && <caption className="px-5 pt-4 text-left text-[14px] font-semibold text-mute">{caption}</caption>}
        <thead>
          <tr className="border-b border-line text-[13px] uppercase tracking-wide text-mute">
            <th scope="col" className="px-5 py-3 font-semibold">Home</th>
            <th scope="col" className="px-5 py-3 font-semibold">Assumed paintable area</th>
            {tiers.map((t) => (
              <th key={t} scope="col" className="px-5 py-3 font-semibold">
                {t} <span className="normal-case tracking-normal">(₹{RATES[t]}/sq ft)</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.bhk} className="border-b border-line last:border-0">
              <th scope="row" className="px-5 py-3.5 font-bold text-ink">{r.bhk}</th>
              <td className="px-5 py-3.5 text-[#3d4148]">
                {r.paintable.toLocaleString("en-IN")} sq ft
                <span className="block text-[13px] text-mute">{r.carpet.toLocaleString("en-IN")} sq ft carpet × 3.5</span>
              </td>
              {tiers.map((t) => (
                <td key={t} className="px-5 py-3.5 font-semibold tabular-nums text-ink">{inr(r.cost[t])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}
