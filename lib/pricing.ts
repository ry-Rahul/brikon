// Brikon's published painting rates, in ₹ per sq ft of paintable area, paint and labour included.
// This is the one place to change prices: the home page, city pages, calculators and price blog all read from here.
export const RATES = { Economy: 14, Premium: 20, Luxury: 28 } as const;
export const JOB = { Repaint: 1, "Fresh paint": 1.35 } as const;
export const SPACE = { Interior: 3.5, Exterior: 2.2 } as const; // paintable area ≈ carpet area × factor

export type Tier = keyof typeof RATES;

/** What the per sq ft rates include, in one line */
export const RATE_NOTE = "per sq ft of paintable area, paint and labour included";
/** The rates are a starting point: shown wherever prices appear */
export const PRICE_CAVEAT =
  "The final price depends on the condition of your walls (cracks, damp or peeling paint need extra work) and is confirmed in writing after a free site visit.";

/**
 * Typical carpet areas used for the BHK estimate table. Paintable area = carpet area × SPACE.Interior,
 * the same rule as the cost calculator. Change the sizes here and every table updates.
 */
export const BHK_CARPET = { "2 BHK": 900, "3 BHK": 1300, "4 BHK": 1900 } as const;

export type BhkEstimate = { bhk: string; carpet: number; paintable: number; cost: Record<Tier, number> };

/** Interior estimates for each BHK size, in every paint range, rounded to the nearest ₹100 */
export function bhkEstimates(job: keyof typeof JOB = "Repaint"): BhkEstimate[] {
  return Object.entries(BHK_CARPET).map(([bhk, carpet]) => {
    const paintable = Math.round(carpet * SPACE.Interior);
    const cost = Object.fromEntries(
      (Object.keys(RATES) as Tier[]).map((t) => [t, Math.round((paintable * RATES[t] * JOB[job]) / 100) * 100])
    ) as Record<Tier, number>;
    return { bhk, carpet, paintable, cost };
  });
}

/** Rounded rupee amount, Indian digit grouping: ₹1,23,400 */
export const formatINR = (n: number) => "₹" + (Math.round(n / 100) * 100).toLocaleString("en-IN");
/** Plain rupee amount with Indian digit grouping, no rounding: ₹44,100 */
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
/** "₹14" */
export const rate = (t: Tier) => `₹${RATES[t]}`;
