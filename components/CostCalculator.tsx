"use client";
import { useState } from "react";
import { band, btn, h2, input, label, lead, note, wrap } from "@/lib/ui";

// Sample labour + material rates in ₹ per sq ft of paintable area. Set your own.
const RATES = { Economy: 14, Premium: 20, Luxury: 28 } as const;
const JOB = { Repaint: 1, "Fresh paint": 1.35 } as const;
const SPACE = { Interior: 3.5, Exterior: 2.2 } as const; // paintable area ≈ carpet area × factor

type Tier = keyof typeof RATES;

function Seg<T extends string>({ opts, v, on, label }: { opts: readonly T[]; v: T; on: (x: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label}>
      <div className="text-sm font-semibold mb-1.5">{label}</div>
      <div className="flex flex-wrap gap-2">
        {opts.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={o === v}
            onClick={() => on(o)}
            className={`flex-auto min-h-[44px] px-3 rounded-[10px] border-[1.5px] font-semibold text-[15px] cursor-pointer transition ${
              o === v ? "bg-brand border-brand text-white" : "bg-white border-line text-ink hover:border-mute"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function CostCalculator() {
  const [area, setArea] = useState(900);
  const [space, setSpace] = useState<keyof typeof SPACE>("Interior");
  const [job, setJob] = useState<keyof typeof JOB>("Repaint");
  const [tier, setTier] = useState<Tier>("Premium");

  const paintable = Math.max(0, area) * SPACE[space];
  const cost = paintable * RATES[tier] * JOB[job];
  const max = Math.max(0, area) * SPACE[space] * RATES.Luxury * JOB["Fresh paint"] || 1;
  const fmt = (n: number) => "₹" + (Math.round(n / 100) * 100).toLocaleString("en-IN");

  return (
    <section className={`${band} bg-cream`} id="calculator">
      <div className={`${wrap} grid gap-10 items-center md:grid-cols-2`}>
        <div>
          <h2 className={h2}>What will it cost?</h2>
          <p className={`${lead} mb-5`}>
            Get a quick estimate for your home. Your exact quote comes after the free site survey, once we have measured the walls and
            checked their condition.
          </p>
          <a href="#book" className={btn.primary}>Get exact quote</a>
        </div>
        <div className="bg-white border border-line rounded-[18px] p-[clamp(20px,3vw,30px)] grid gap-4 shadow-[0_16px_40px_rgb(20_47_82/.08)]">
          <label className={label}>
            Carpet area (sq ft)
            <input id="c-area" className={input} type="number" min={100} max={20000} step={50} value={area} onChange={(e) => setArea(Number(e.target.value))} />
          </label>
          <Seg label="Area" opts={Object.keys(SPACE) as (keyof typeof SPACE)[]} v={space} on={setSpace} />
          <Seg label="Type of job" opts={Object.keys(JOB) as (keyof typeof JOB)[]} v={job} on={setJob} />
          <Seg label="Paint range" opts={Object.keys(RATES) as Tier[]} v={tier} on={setTier} />
          <div className="bg-cream-2 rounded-xl p-[18px]">
            <span className={note}>Estimated cost</span>
            <b className="block text-[clamp(28px,4vw,38px)] font-bold text-brand">{fmt(cost * 0.9)} – {fmt(cost * 1.1)}</b>
            <span className={note}>About {Math.round(paintable).toLocaleString("en-IN")} sq ft of paintable area</span>
            <div className="h-2.5 bg-line rounded-full overflow-hidden mt-2.5" aria-hidden>
              <i className="block h-full bg-brand rounded-full transition-[width] duration-300" style={{ width: `${Math.min(100, (cost / max) * 100)}%` }} />
            </div>
          </div>
          <p className={note}>Sample rates for illustration; set your own in CostCalculator.tsx.</p>
        </div>
      </div>
    </section>
  );
}
