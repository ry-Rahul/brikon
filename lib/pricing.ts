// Sample labour + material rates in ₹ per sq ft of paintable area. Set your own.
// Used by the home page cost calculator and the painting quotation tool.
export const RATES = { Economy: 14, Premium: 20, Luxury: 28 } as const;
export const JOB = { Repaint: 1, "Fresh paint": 1.35 } as const;
export const SPACE = { Interior: 3.5, Exterior: 2.2 } as const; // paintable area ≈ carpet area × factor

export type Tier = keyof typeof RATES;

/** Rounded rupee amount, Indian digit grouping: ₹1,23,400 */
export const formatINR = (n: number) => "₹" + (Math.round(n / 100) * 100).toLocaleString("en-IN");
