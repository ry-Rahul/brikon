"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { WOOD_TYPES, woodTypeHref } from "@/components/wood/finishes";

// Card data (names, photos, text) lives in finishes.ts, shared with the page each card opens.
const TABS = [
  {
    tab: "Clear Finishes",
    intro: "Transparent coats that protect the wood and let its natural grain shine through.",
    cards: WOOD_TYPES.filter((w) => w.category === "Clear"),
  },
  {
    tab: "Coloured Finishes",
    intro: "Opaque and tinted coats that give wood a fresh colour while keeping it hard-wearing.",
    cards: WOOD_TYPES.filter((w) => w.category === "Colour"),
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
              key={c.slug}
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
              {/* Whole card opens the finishes page; the visible button below is the keyboard/screen-reader link */}
              <Link href={woodTypeHref(c.slug)} aria-hidden tabIndex={-1} className="absolute inset-0 z-[1]" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex flex-col items-center px-5 pb-7 text-center text-white">
                <h3 className="font-display text-[clamp(26px,2.4vw,40px)] font-medium leading-tight [text-shadow:0_2px_12px_rgb(0_0_0/.4)]">{c.name}</h3>
                {/* Text and button: always shown on phones, revealed on hover/focus on desktop */}
                <div className="grid transition-[grid-template-rows,opacity] duration-500 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-within:grid-rows-[1fr] lg:group-focus-within:opacity-100">
                  <div className="overflow-hidden">
                    <p className="mt-2 text-[15px] leading-snug text-white/90 lg:text-[17px]">{c.text}</p>
                    <Link
                      href={woodTypeHref(c.slug)}
                      className="mt-4 inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-white px-6 text-[15px] font-semibold text-white no-underline transition pointer-events-auto hover:bg-white hover:text-ink"
                    >
                      View finishes<span className="sr-only"> for {c.name}</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
                        <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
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
