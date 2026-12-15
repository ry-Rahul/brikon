"use client";
import { openLeadForm } from "@/lib/lead";

/** "Choose this plan": opens the lead popup so the team can call back about that plan. */
export default function PlanButton({ plan }: { plan: string }) {
  return (
    <button
      type="button"
      onClick={openLeadForm}
      aria-label={`Choose the ${plan} plan`}
      className="mt-auto inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-ink px-6 text-[17px] font-semibold text-ink transition hover:bg-ink hover:text-white"
    >
      Choose this plan
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
        <path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
