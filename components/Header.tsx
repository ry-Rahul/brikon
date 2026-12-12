"use client";
import { useState } from "react";
import { PHONE } from "@/lib/data";
import { btn, wrap } from "@/lib/ui";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 no-underline text-[25px] font-semibold ${dark ? "text-white" : "text-ink"}`} aria-label="Brikon Paints home">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
        <path d="M17 2 C17 2 5 15 5 22 a12 12 0 0 0 24 0 C29 15 17 2 17 2Z" fill={dark ? "#9cc6ec" : "#1f4f86"} />
        <path d="M11 22 a6 6 0 0 0 6 6" stroke={dark ? "#142f52" : "#d6e8f7"} strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
      <span>
        <b className={dark ? "text-[#9cc6ec]" : "text-brand"}>Brikon</b> Paints
      </span>
    </a>
  );
}

const links = [
  ["Services", "#services"],
  ["Colours", "#colours"],
  ["Products", "#products"],
  ["Cost calculator", "#calculator"],
  ["FAQs", "#faq"],
  ["Find a store", "#stores"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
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
            className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-white border-b border-line px-[max(4vw,16px)] py-2
              lg:static lg:flex lg:flex-row lg:gap-[22px] lg:ml-auto lg:p-0 lg:border-0`}
          >
            {links.map(([t, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="py-3 lg:py-0 font-semibold text-[15px] no-underline hover:text-brand">
                {t}
              </a>
            ))}
          </nav>
          <a href="#book" className={`${btn.primary} hidden lg:inline-flex`}>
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
