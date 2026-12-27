"use client";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { openLeadForm } from "@/lib/lead";
import bgHighGloss from "@/public/wood/sheen-high-gloss.webp";
import bgGloss from "@/public/wood/sheen-gloss.webp";
import bgSatin from "@/public/wood/sheen-satin.webp";
import bgMatt from "@/public/wood/sheen-matt.webp";
import tinPolyesterGold from "@/public/wood/tin-polyester-gold.webp";
import tinEmporioPu from "@/public/wood/tin-emporio-pu.webp";
import tinPuPalette from "@/public/wood/tin-pu-palette.webp";
import tinAquadurPu from "@/public/wood/tin-aquadur-pu.webp";

// Background per sheen: the lamp's reflection in the wood goes from sharp (high gloss) to none (matt).
const BG: Record<string, StaticImageData> = { "High Gloss": bgHighGloss, Gloss: bgGloss, Satin: bgSatin, Matt: bgMatt };

// One finish per sheen level. Pick a sheen on the left to see its finish in the card.
const SHEENS = [
  { sheen: "High Gloss", name: "WoodTech Polyester Gold", tin: tinPolyesterGold, tag: "Zero-maintenance finish", text: "A deep, mirror-like polyester coat that resists scratches, stains and heat. Ideal for dining tables, bar counters and statement furniture." },
  { sheen: "Gloss", name: "Emporio PU", tin: tinEmporioPu, tag: "Super luxury wood finish", text: "A rich, glossy PU finish with excellent stain resistance, better hardness and long-lasting durability for doors, wardrobes and shutters." },
  { sheen: "Satin", name: "WoodTech PU Palette", tin: tinPuPalette, tag: "Luxury wood finish for exteriors", text: "A coloured PU coating with a soft satin glow that stands up to sun and rain on main doors, windows and outdoor furniture." },
  { sheen: "Matt", name: "WoodTech Aquadur PU Interior Matt", tin: tinAquadurPu, tag: "Low smell, health-safe", text: "A low-VOC, water-based PU clear coat with a smooth matt finish and good hardness. Safe for bedrooms and kids' rooms." },
];

const ROTATE_MS = 4500;

export default function WoodRange() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const cur = SHEENS[i];

  // Move to the next sheen every few seconds while the section is on screen,
  // until the visitor picks one (and never when they prefer reduced motion).
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => setI((n) => (n + 1) % SHEENS.length), ROTATE_MS);
    });
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [paused]);

  const pick = (n: number) => {
    setPaused(true);
    setI(n);
  };

  return (
    <section
      ref={ref}
      id="wood-finishes"
      aria-labelledby="wood-range-title"
      className="relative isolate scroll-mt-[96px] overflow-hidden bg-[#22100a] text-white"
    >
      {/* One background per sheen, cross-faded. Each is ~15 KB and loads lazily. */}
      {SHEENS.map((x, n) => (
        <Image
          key={x.sheen}
          src={BG[x.sheen]}
          alt={`Dark polished wood wall with a ${x.sheen.toLowerCase()} finish and a pendant lamp`}
          aria-hidden
          sizes="100vw"
          className={`absolute inset-0 -z-20 size-full object-cover object-left-top transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {/* Darken the bottom-left so the title reads well */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_50%,rgb(0_0_0/.35))]" />

      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-8 px-4 py-[clamp(36px,5vw,56px)] lg:flex-row lg:items-stretch lg:gap-12 xl:px-0">
        {/* Lamps, title and the sheen list */}
        <div className="relative flex flex-col gap-6 lg:min-h-[clamp(520px,calc(41.67vw-112px),700px)] lg:flex-1 lg:justify-end">
          <div>
            <p className="text-[clamp(20px,2vw,28px)] font-medium">Choose from the</p>
            <h2 id="wood-range-title" className="font-display text-[clamp(36px,4.6vw,68px)] font-semibold leading-[1.05] tracking-tight">
              Range of Wood Finishes
            </h2>
          </div>

          <div
            role="group"
            aria-label="Choose a sheen level"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:absolute lg:top-[10%] lg:right-0 lg:mx-0 lg:w-[min(52%,460px)] lg:flex-col lg:items-end lg:gap-10 lg:overflow-visible lg:p-0"
          >
            {SHEENS.map((s, n) => {
              const on = n === i;
              return (
                <button
                  key={s.sheen}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pick(n)}
                  className={`relative shrink-0 cursor-pointer rounded-full text-right transition duration-500 max-lg:border max-lg:px-4 max-lg:py-2 max-lg:text-[15px] max-lg:font-semibold lg:w-full lg:text-[clamp(24px,2.2vw,32px)] lg:font-bold ${
                    on
                      ? "max-lg:border-white max-lg:bg-white max-lg:text-[#2a150c]"
                      : "max-lg:border-white/40 lg:text-white/70 lg:blur-[3px] lg:hover:blur-0 lg:focus-visible:blur-0"
                  }`}
                >
                  {s.sheen}
                  {/* Dotted pointer line under the chosen sheen (desktop) */}
                  <span
                    aria-hidden
                    className={`absolute right-0 -bottom-4 hidden h-0 border-t-2 border-dotted border-white/80 transition-all duration-500 lg:block ${on ? "w-full opacity-100" : "w-0 opacity-0"}`}
                  >
                    <span className="absolute -top-[5px] -left-1 size-2 rounded-full bg-white" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Finish card */}
        <div className="relative rounded-[20px] bg-[#3f2013] px-6 py-8 text-center shadow-[0_24px_60px_rgb(0_0_0/.35)] backdrop-blur-[2px] lg:w-[440px] lg:shrink-0 lg:self-center lg:px-10">
          <span aria-hidden className="absolute top-1/2 -left-3 hidden size-6 -translate-y-1/2 rotate-45 bg-[#3f2013] lg:block" />
          <div key={cur.sheen} className="motion-safe:animate-fade-up" aria-live="polite">
            <Image src={cur.tin} alt={`${cur.name} tin`} sizes="200px" className="mx-auto h-[180px] w-auto object-contain drop-shadow-[0_16px_24px_rgb(0_0_0/.35)] sm:h-[200px]" />
            <h3 className="mt-5 text-[clamp(24px,2.2vw,32px)] font-bold leading-tight">{cur.name}</h3>
            <p className="mt-3 text-[13px] font-semibold tracking-[.14em] text-[#f1c75b] uppercase">{cur.tag}</p>
            <p className="mx-auto mt-3 max-w-[40ch] text-[16px] leading-relaxed text-white/85">{cur.text}</p>
          </div>
          <button
            type="button"
            onClick={openLeadForm}
            className="mt-7 inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-3 rounded-full border-2 border-white px-7 text-[17px] font-semibold transition hover:bg-white hover:text-[#2a150c]"
          >
            Get a free quote
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
              <path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <a href="#wood-types" className="mt-5 block text-[16px] font-semibold text-white underline-offset-4 hover:underline">
            See where each finish works
          </a>
        </div>
      </div>
    </section>
  );
}
