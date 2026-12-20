"use client";
import { useEffect, useRef, useState } from "react";
import RoomArt from "./RoomArt";
import { Logo } from "./Header";
import { band, btn } from "@/lib/ui";

const circ =
  "w-[60px] h-[60px] rounded-full bg-white border-[1.5px] border-ink text-ink grid place-items-center cursor-pointer transition enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-30 disabled:cursor-default";

// Brikon's featured shades, newest first. Sample names and codes; replace with your own.
const years = [
  { year: 2026, name: "Pista Silk", code: "BK 4421", hex: "#b7c48b", font: "700" },
  { year: 2025, name: "Jamun Velvet", code: "BK 1145", hex: "#6c4d69", font: "700" },
  { year: 2024, name: "Clay Sunset", code: "BK 1108", hex: "#a5695a", font: "600" },
  { year: 2023, name: "Pebble Mist", code: "BK 5515", hex: "#aaa8a2", font: "500" },
  { year: 2022, name: "Lavender Haze", code: "BK 3340", hex: "#977b99", font: "600" },
  { year: 2021, name: "Mint Breeze", code: "BK 4410", hex: "#9fc6ae", font: "700" },
];

// Dark text on light panels, white on dark ones.
function isLight(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}

export default function ColourOfTheYear() {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (dir: number) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" });
  };

  const tryShade = (y: (typeof years)[number]) => {
    window.dispatchEvent(new CustomEvent("brikon:try", { detail: { name: y.name, code: y.code, hex: y.hex } }));
    document.getElementById("colours")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={`${band} bg-cream-2`} id="colour-of-the-year">
      {/* Left edge lines up with the page content; the card row bleeds off the right edge */}
      <div className="grid items-center gap-[clamp(24px,4vw,56px)] pl-4 xl:pl-0 ml-auto max-w-[calc(1240px+(100vw-1240px)/2)] max-[1240px]:max-w-none md:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
        <div>
          <Logo />
          <h2 className="text-[clamp(40px,5vw,64px)] font-semibold mt-[18px] mb-3.5">Colour of the years</h2>
          <p className="text-lg md:max-w-[30ch] mb-8">Explore and elevate your space with featured shades from Brikon Home Paintingainting.</p>
          <a href="#colours" className={btn.outline}>
            View colour catalogue
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden><path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>

        <div className="min-w-0">
          <div
            ref={track}
            tabIndex={0}
            aria-label="Colours of the year"
            onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-pl-0.5 px-0.5 pt-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {years.map((y) => {
              const light = isLight(y.hex);
              return (
                <button
                  key={y.year}
                  data-card
                  onClick={() => tryShade(y)}
                  aria-label={`Try ${y.name}, colour of the year ${y.year}`}
                  style={{ background: y.hex, color: light ? "#1a2836" : "#fff" }}
                  className="group flex-none basis-[clamp(250px,24vw,330px)] snap-start flex flex-col rounded-[18px] overflow-hidden text-left cursor-pointer shadow-[0_14px_34px_rgb(20_47_82/.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgb(20_47_82/.18)]"
                >
                  <div className="aspect-[1/1.02] overflow-hidden">
                    <div className="h-full transition-transform duration-[600ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-105">
                      <RoomArt wall={y.hex} cover label={`Room in ${y.name}`} />
                    </div>
                  </div>
                  <div className="relative grid content-start gap-1.5 px-6 pt-[22px] pb-6 min-h-[250px]">
                    <span className="text-sm tracking-[.04em]">
                      COLOUR OF THE YEAR <b className="text-xl tracking-normal">{y.year}</b>
                    </span>
                    <span
                      className="font-display text-[clamp(30px,3vw,40px)] leading-none mb-3"
                      style={{ fontWeight: Number(y.font), color: light ? "rgb(26 40 54 / .55)" : "rgb(255 255 255 / .92)" }}
                    >
                      {y.name}
                    </span>
                    <span className="w-[150px] grid border-2 border-current rounded-tr-[22px]">
                      <span className="px-2.5 py-1.5 text-xs font-semibold border-b-2 border-current">Brikon</span>
                      <span className="px-2.5 pt-[46px] pb-2 text-[15px] leading-snug">{y.code}<br />{y.name}</span>
                    </span>
                    <svg className="absolute right-[22px] bottom-6 transition-transform duration-200 group-hover:translate-x-1" width="30" height="30" viewBox="0 0 24 24" aria-hidden><path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="flex justify-end gap-[18px] mt-[22px] pr-4 xl:pr-[calc((100vw-1240px)/2)]">
            <button className={circ} aria-label="Previous colours" disabled={edge.start} onClick={() => move(-1)}>
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden><path d="M20 12H5M11 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button className={circ} aria-label="Next colours" disabled={edge.end} onClick={() => move(1)}>
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden><path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
