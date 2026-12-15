"use client";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { openLeadForm } from "@/lib/lead";
import clearFurniture from "@/public/wood/clear-furniture.webp";
import clearKitchen from "@/public/wood/clear-kitchen.webp";
import clearPanelling from "@/public/wood/clear-panelling.webp";
import clearDecor from "@/public/wood/clear-decor.webp";
import colAccent from "@/public/wood/coloured-accent.webp";
import colKids from "@/public/wood/coloured-kids.webp";
import colKitchen from "@/public/wood/coloured-kitchen.webp";
import colDesigner from "@/public/wood/coloured-designer.webp";

type Card = { name: string; text: string; img: StaticImageData; alt: string };

// To use better photos, replace the files in public/wood/ (same names, portrait shape).
const TABS: { tab: string; intro: string; cards: Card[] }[] = [
  {
    tab: "Clear Finishes",
    intro: "Transparent coats that protect the wood and let its natural grain shine through.",
    cards: [
      { name: "Furniture", text: "PU and melamine clear coats that keep chairs, tables and beds looking new and resist spills and scratches.", img: clearFurniture, alt: "Curved teak armchair with a warm clear finish" },
      { name: "Kitchen & Bar", text: "Heat- and stain-resistant clear PU for counters, stools and open shelves that see daily use.", img: clearKitchen, alt: "Kitchen island with natural wood stools and shelves" },
      { name: "Wall Panelling", text: "Satin and matt coats for slatted walls, floating shelves and wooden floors, with an even, natural tone.", img: clearPanelling, alt: "Slatted wall panel with wooden shelves and floor" },
      { name: "Art & Décor", text: "Polish and wax finishes that deepen the colour of carved pieces, frames and wall art.", img: clearDecor, alt: "Carved dark wood sculpture beside a wooden wall panel" },
    ],
  },
  {
    tab: "Coloured Finishes",
    intro: "Opaque and tinted coats that give wood a fresh colour while keeping it hard-wearing.",
    cards: [
      { name: "Accent Furniture", text: "Rich opaque PU colours with hand-picked metallic trims for consoles, side tables and statement pieces.", img: colAccent, alt: "Slate grey console table with gold trim against a panelled wall" },
      { name: "Kids' Furniture", text: "Low-odour, water-based colours in soft pastel shades for cots, study tables and toy shelves.", img: colKids, alt: "Pink and yellow house-shaped shelves in a child's room" },
      { name: "Kitchen Shutters", text: "Tough, wipe-clean PU colours for shaker-style shutters and islands that stand up to steam and grease.", img: colKitchen, alt: "Yellow shaker-style kitchen island under globe pendant lights" },
      { name: "Designer Cabinets", text: "Metallic and textured coloured finishes that turn sideboards and cabinets into the highlight of the room.", img: colDesigner, alt: "Gold fluted sideboard against a textured gold wall" },
    ],
  },
];

export default function WoodTypes() {
  const [t, setT] = useState(0);
  const cur = TABS[t];

  return (
    <section id="wood-types" aria-labelledby="wood-types-title" className="scroll-mt-[96px] bg-white py-[clamp(40px,5vw,72px)]">
      <h2 id="wood-types-title" className="sr-only">
        Types of wood finish
      </h2>
      <div role="tablist" aria-label="Finish type" className="flex justify-center gap-[clamp(20px,4vw,56px)] px-4">
        {TABS.map((x, n) => (
          <button
            key={x.tab}
            role="tab"
            id={`wt-tab-${n}`}
            aria-selected={n === t}
            aria-controls="wt-panel"
            onClick={() => setT(n)}
            className={`relative cursor-pointer pb-3 font-display text-[clamp(20px,2.6vw,36px)] tracking-tight transition ${
              n === t ? "font-bold text-ink" : "font-medium text-ink/70 hover:text-ink"
            }`}
          >
            {x.tab}
            <span aria-hidden className={`absolute bottom-0 left-1/2 h-[3px] w-14 -translate-x-1/2 rounded-full bg-ink transition-opacity ${n === t ? "opacity-100" : "opacity-0"}`} />
          </button>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-[60ch] px-4 text-center text-[16px] text-mute">{cur.intro}</p>

      <div id="wt-panel" role="tabpanel" aria-labelledby={`wt-tab-${t}`} className="mx-auto mt-8 w-full max-w-[1360px] px-4 xl:px-0">
        <ul className="-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 lg:pb-0">
          {cur.cards.map((c) => (
            <li
              key={c.name}
              className="group relative aspect-[548/880] w-[72vw] max-w-[320px] shrink-0 snap-start overflow-hidden bg-[#2a150c] first:rounded-l-[18px] last:rounded-r-[18px] max-lg:rounded-[18px] lg:w-auto lg:max-w-none"
            >
              <Image
                src={c.img}
                alt={c.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 25vw, 72vw"
                className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent transition duration-500 lg:group-hover:bg-black/45 lg:group-focus-within:bg-black/45" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-5 pb-7 text-center text-white">
                <h3 className="font-display text-[clamp(26px,2.4vw,40px)] font-medium leading-tight [text-shadow:0_2px_12px_rgb(0_0_0/.4)]">{c.name}</h3>
                {/* Text and button: always shown on phones, revealed on hover/focus on desktop */}
                <div className="grid transition-[grid-template-rows,opacity] duration-500 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-within:grid-rows-[1fr] lg:group-focus-within:opacity-100">
                  <div className="overflow-hidden">
                    <p className="mt-2 text-[15px] leading-snug text-white/90 lg:text-[17px]">{c.text}</p>
                    <button
                      type="button"
                      onClick={openLeadForm}
                      className="mt-4 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border-2 border-white px-6 text-[15px] font-semibold transition hover:bg-white hover:text-ink"
                    >
                      Get a quote
                      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
                        <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
