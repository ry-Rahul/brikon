"use client";
import { useState } from "react";
import Link from "next/link";
import { PHONE } from "@/lib/data";
import { btn, wrap } from "@/lib/ui";
import { CATALOGUE } from "@/lib/colours";
import ColourMegaMenu from "@/components/colour/ColourMegaMenu";
import { SHADE_CARDS, shadeCardHref } from "@/lib/shadeCards";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="/#top" className="flex flex-none items-center no-underline" aria-label="Brikon Paints home">
      {/* The SVG has built-in margins, so it is drawn a bit larger than the visible logo. On dark backgrounds it is turned white. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG, no optimisation needed */}
      <img
        src="/svgs/logo.svg"
        alt="Brikon Paints"
        width={884}
        height={360}
        className={`h-[60px] w-auto -my-2 -ml-[7px] ${dark ? "brightness-0 invert" : ""}`}
      />
    </a>
  );
}

// Small dropdowns under a header link (shown on hover on large screens).
// `soon` items are shown greyed out, without a link, until their page exists.
const SUBMENUS: Record<string, { name: string; href: string; text: string; soon?: boolean }[]> = {
  Services: [
    { name: "Painting", href: "/", text: "Interior and exterior painting for your home" },
    { name: "Waterproofing Solutions", href: "/services/waterproofing-solutions", text: "Leak-free terraces, walls and bathrooms" },
  ],
  "Shade Cards": SHADE_CARDS.map((b) => ({
    name: `${b.name} Shade Card`,
    href: shadeCardHref(b),
    text: b.shades ? `${b.shades.toLocaleString("en-IN")} shades with colour codes` : "Coming soon",
    soon: !b.shades,
  })),
};

const links = [
  ["Services", "/#services"],
  ["Colours", CATALOGUE],
  ["Shade Cards", "/colour-catalogue/shadeCard-asianPaints"],
  ["Cost calculator", "/resources/tools/paint-quotation"],
  ["FAQs", "/#faq"],
  ["Find a store", "/#stores"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  // Hides the colour menu right after a link in it is clicked, until the pointer leaves "Colours"
  const [megaClosed, setMegaClosed] = useState(false);
  return (
    <>
      <div className="bg-navy text-sky text-sm">
        <div className={`${wrap} flex flex-wrap justify-between gap-3 py-2`}>
          <span>Free site survey on every painting booking</span>
          <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="font-semibold text-white no-underline">
            Call {PHONE}
          </a>
        </div>
      </div>
      <header id="top" className="sticky top-0 z-20 bg-white border-b border-line">
        <div className={`${wrap} flex items-center gap-6 min-h-[72px]`}>
          <Logo />
          <nav
            aria-label="Main"
            className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-white border-b border-line px-4 py-2
              lg:static lg:flex lg:flex-row lg:items-center lg:self-stretch lg:gap-[22px] lg:ml-auto lg:p-0 lg:border-0`}
          >
            {links.map(([t, h]) =>
              h === CATALOGUE ? (
                // "Colours": on large screens, hovering (or tabbing into) it opens the colour menu below the header
                <div key={h} className="group/colours lg:flex lg:self-stretch lg:items-center" onMouseLeave={() => setMegaClosed(false)}>
                  <Link
                    href={h}
                    onClick={() => {
                      setOpen(false);
                      setMegaClosed(true);
                    }}
                    aria-haspopup="true"
                    className="flex items-center gap-1 py-3 lg:py-0 font-semibold text-[15px] no-underline hover:text-brand lg:group-hover/colours:text-brand"
                  >
                    {t}
                    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden className="max-lg:hidden transition lg:group-hover/colours:rotate-180">
                      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </Link>
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-full hidden ${
                      megaClosed ? "" : "lg:group-hover/colours:block lg:group-focus-within/colours:block"
                    }`}
                  >
                    {/* Full header width, so the panel lines up with the page content */}
                    <div className={`${wrap} flex justify-end`}>
                      <div className="pointer-events-auto">
                        <ColourMegaMenu onNavigate={() => setMegaClosed(true)} />
                      </div>
                    </div>
                  </div>
                </div>
              ) : SUBMENUS[t] ? (
                // Link with a small dropdown on hover (large screens); on phones the items are listed under it
                <div key={h} className="group/sub relative lg:flex lg:self-stretch lg:items-center">
                  <Link
                    href={h}
                    onClick={() => setOpen(false)}
                    aria-haspopup="true"
                    className="flex items-center gap-1 py-3 lg:py-0 font-semibold text-[15px] no-underline hover:text-brand lg:group-hover/sub:text-brand"
                  >
                    {t}
                    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden className="max-lg:hidden transition lg:group-hover/sub:rotate-180">
                      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </Link>
                  <ul className="pl-4 pb-2 lg:p-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-full lg:hidden lg:group-hover/sub:block lg:group-focus-within/sub:block lg:min-w-[300px] lg:rounded-b-2xl lg:bg-white lg:p-3 lg:shadow-[0_24px_48px_rgb(15_20_28/.16)]">
                    {SUBMENUS[t].map((m) => (
                      <li key={m.href}>
                        {m.soon ? (
                          <div className="block py-2 lg:px-4 lg:py-3 opacity-60" aria-disabled="true">
                            <span className="block text-[15px] font-semibold text-ink">{m.name}</span>
                            <span className="block text-[13px] text-mute">{m.text}</span>
                          </div>
                        ) : (
                          <Link href={m.href} onClick={() => setOpen(false)} className="block rounded-xl py-2 lg:px-4 lg:py-3 no-underline hover:bg-cream">
                            <span className="block text-[15px] font-semibold text-ink">{m.name}</span>
                            <span className="block text-[13px] text-mute">{m.text}</span>
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                // Link: moves between pages without a full page reload
                <Link key={h} href={h} onClick={() => setOpen(false)} className="py-3 lg:py-0 font-semibold text-[15px] no-underline hover:text-brand">
                  {t}
                </Link>
              )
            )}
          </nav>
          <a href="/#book" className={`${btn.primary} max-lg:hidden`}>
            Book a painter
          </a>
          <button
            className="lg:hidden ml-auto w-11 h-11 grid place-items-center cursor-pointer"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
              <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>
    </>
  );
}
