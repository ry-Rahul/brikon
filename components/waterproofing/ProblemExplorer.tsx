"use client";
import { useCallback, useState } from "react";
import Image from "next/image";
import ProblemDrawer from "./ProblemDrawer";
import { SPOTS, type Mode, type Spot } from "./problems";

/** Dark card with the house image: click a dot to see the problem and how it is fixed. */
export default function ProblemExplorer() {
  const [mode, setMode] = useState<Mode>("Interior");
  const [active, setActive] = useState<Spot | null>(null); // last opened area (kept while the panel slides out)
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const spots = SPOTS[mode];

  return (
    <section id="identify" className="scroll-mt-[90px] bg-white py-10 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px] px-3 sm:px-4">
        <div className="rounded-[24px] sm:rounded-[32px] bg-[#070d1f] px-4 py-8 sm:px-10 sm:py-12 lg:px-16 text-white">
          <h2 className="text-center font-sans text-[clamp(23px,3.6vw,48px)] font-bold tracking-tight text-balance">Identify Your Waterproofing Problems</h2>
          <p className="mx-auto mt-2 max-w-[60ch] text-center text-[15px] sm:text-[19px] text-[#c9d6ee]">
            Click on any problem area to explore causes, impact and our recommended solution
          </p>

          {/* Interior / Exterior */}
          <div role="tablist" aria-label="Area" className="mx-auto mt-7 flex w-fit gap-1 rounded-full border border-white/15 bg-white/5 p-1.5">
            {(["Interior", "Exterior"] as const).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => {
                  setMode(m);
                  setOpen(false);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] sm:text-[16px] font-medium cursor-pointer transition ${
                  mode === m ? "bg-white text-ink" : "text-white hover:bg-white/10"
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                  {m === "Interior" ? <path d="M4 20V9h6v11M4 9l3-4 3 4M13 20v-6h7v6M3 20h18" /> : <path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5" />}
                </svg>
                {m}
              </button>
            ))}
          </div>

          {/* House with hotspots */}
          <div className="relative mt-8 overflow-hidden rounded-2xl">
            <Image
              src="/waterproof/home-cutaway-waterproofing.jpg"
              alt="Cut-away view of a two-storey home showing rooms, terrace and garden"
              width={1500}
              height={837}
              sizes="(min-width: 1200px) 1070px, 100vw"
              className="block h-auto w-full"
              priority
            />
            {spots.map((s) => {
              const on = open && active?.id === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActive(s);
                    setOpen(true);
                  }}
                  aria-haspopup="dialog"
                  aria-expanded={on}
                  aria-label={s.title}
                  className="group/spot absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ left: `${s.x}%`, top: `${s.y}%` }}
                >
                  <span aria-hidden className="absolute inset-0 m-auto size-6 sm:size-8 rounded-full bg-[#7cc4f5]/40 animate-ping" />
                  <span
                    aria-hidden
                    className={`relative grid place-items-center size-6 sm:size-9 rounded-full bg-white/25 backdrop-blur-sm transition group-hover/spot:scale-110 ${on ? "ring-2 ring-white" : ""}`}
                  >
                    <span className="size-2.5 sm:size-3.5 rounded-full border-2 border-white bg-[#5eb3ef]" />
                  </span>
                  {/* Hover label */}
                  <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 hidden w-max max-w-[220px] -translate-x-1/2 rounded-lg bg-white px-3 py-2 text-left text-ink shadow-lg sm:group-hover/spot:block sm:group-focus-visible/spot:block">
                    <span className="block text-[13px] font-semibold">{s.title}</span>
                    <span className="block text-[12px] text-mute">{s.short}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[14px] sm:text-[17px] text-[#c9d6ee]">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden className="size-2.5 rounded-full bg-[#5eb3ef]" />
              <span className="max-sm:hidden">Hover over hotspots to see details</span>
              <span className="sm:hidden">Tap a hotspot to see details</span>
            </span>
            <span aria-hidden className="max-sm:hidden h-5 w-px bg-white/30" />
            <span className="max-sm:hidden">Click to explore solutions</span>
          </p>
        </div>
      </div>

      <ProblemDrawer spot={active} open={open} onClose={close} />
    </section>
  );
}
