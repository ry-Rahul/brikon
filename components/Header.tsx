"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PHONE } from "@/lib/data";
import { openLeadForm } from "@/lib/lead";
import { btn, wrap } from "@/lib/ui";
import { CATALOGUE } from "@/lib/colours";
import ColourMegaMenu from "@/components/colour/ColourMegaMenu";
import { SHADE_CARDS, shadeCardHref } from "@/lib/shadeCards";
import { FACILITIES_PATH } from "@/lib/facilities";
import { HOTELS_PATH } from "@/lib/hotels";
import { HOSPITALS_PATH } from "@/lib/hospitals";
import { OFFICES_PATH } from "@/lib/offices";
import { SOCIETIES_PATH } from "@/lib/societies";

/** Goes to the home page. When already there, scrolls back to the top. */
export function Logo({ dark = false, small = false, onNavigate }: { dark?: boolean; small?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      onClick={(e) => {
        onNavigate?.();
        // Let Ctrl/Cmd/Shift + click open a new tab or window as usual
        if (pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        window.history.replaceState(null, "", "/"); // drop any #section from the address
        window.scrollTo({ top: 0 }); // smooth, from the scroll-behavior set in globals.css
      }}
      className="flex flex-none items-center no-underline"
      aria-label="Brikon Home Painting"
    >
      {/* The SVG has built-in margins, so it is drawn a bit larger than the visible logo. On dark backgrounds it is turned white. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG, no optimisation needed */}
      <img
        src="/svgs/logo.svg"
        alt="Brikon Home Painting"
        width={884}
        height={360}
        className={`${small ? "h-[50px] -ml-[6px]" : "h-[60px] -ml-[7px]"} w-auto -my-2 ${dark ? "brightness-0 invert" : ""}`}
      />
    </Link>
  );
}

// Small dropdowns under a header link (shown on hover on large screens).
// `soon` items are shown greyed out, without a link, until their page exists.
const SUBMENUS: Record<string, { name: string; href: string; text: string; soon?: boolean }[]> = {
  Services: [
    { name: "Interior Painting", href: "/services/brikon-paints-painting-service/interior-paints-and-textures", text: "Paints, textures and finishes for every room" },
    { name: "Exterior Painting", href: "/services/brikon-paints-painting-service/exterior-paints-and-textures", text: "Weatherproof paints and textures for your home's exterior" },
    { name: "Wood Solutions", href: "/services/wood-solutions", text: "PU, melamine and polish finishes for wood" },
    { name: "Waterproofing Solutions", href: "/services/waterproofing-solutions", text: "Leak-free terraces, walls and bathrooms" },
  ],
  // Phone menu only: on large screens "Colours" opens ColourMegaMenu, which has these shade cards too
  Colours: [
    { name: "All Colours", href: CATALOGUE, text: "Browse colours by family" },
    ...SHADE_CARDS.map((b) => ({
      name: `${b.name} Shade Card`,
      href: shadeCardHref(b),
      text: b.shades ? `${b.shades.toLocaleString("en-IN")} shades with colour codes` : "Coming soon",
      soon: !b.shades,
    })),
  ],
  // Add more places we serve here; each one needs its own page
  "We Serve": [
    { name: "Societies", href: SOCIETIES_PATH, text: "Well-known housing societies and apartments" },
    { name: "Corporate Offices", href: OFFICES_PATH, text: "Business towers, IT parks and company campuses" },
    { name: "Hotels", href: HOTELS_PATH, text: "Leading hotels in Noida and Greater Noida" },
    { name: "Hospitals", href: HOSPITALS_PATH, text: "Major hospitals in Noida and Greater Noida" },
    { name: "Warehouse & cold storage", href: FACILITIES_PATH, text: "Warehouses, depots and cold storages in Noida & NCR" },
  ],
  "More...": [
    { name: "Cost calculator", href: "/resources/tools/paint-quotation", text: "Estimate your painting cost in a minute" },
    { name: "Blogs", href: "/blogs", text: "Painting tips, colour ideas and guides" },
    { name: "FAQs", href: "/#faq", text: "Answers to common questions about our service" },
    { name: "Find a store", href: "/#stores", text: "Visit a Brikon store near you" },
  ],
};

// An empty address means the item has no page of its own: it only opens its menu
const links = [
  ["Services", "/#services"],
  ["Colours", CATALOGUE],
  ["We Serve", ""],
  ["More...", ""],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  // Hides the colour menu right after a link in it is clicked, until the pointer leaves "Colours"
  const [megaClosed, setMegaClosed] = useState(false);
  return (
    <>
      {/* "#top" (for "Back to top" links) is here, not on the sticky header: that is always in view, so links to it would not scroll */}
      <div id="top" aria-hidden className="h-px -mb-px" />
      <header className="sticky top-0 z-20 bg-white border-b border-line">
        <div className={`${wrap} flex items-center gap-2 min-[380px]:gap-3 sm:gap-6 lg:max-xl:gap-4 min-h-[60px]`}>
          <Logo small />
          <nav
            aria-label="Main"
            className="hidden lg:flex lg:flex-row lg:items-center lg:self-stretch lg:gap-7 xl:gap-10 lg:ml-auto lg:mr-3 xl:mr-6 lg:whitespace-nowrap"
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
                    className="flex items-center gap-1 py-3 lg:py-0 font-semibold text-[15px] lg:text-[16px] xl:text-[17px] no-underline hover:text-brand lg:group-hover/colours:text-brand"
                  >
                    {t}
                    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden className="max-lg:hidden transition lg:group-hover/colours:rotate-180">
                      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </Link>
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-full hidden ${megaClosed ? "" : "lg:group-hover/colours:block lg:group-focus-within/colours:block"
                      }`}
                  >
                    {/* Full header width, so the panel lines up with the page content */}
                    <div className={`${wrap} flex justify-end`}>
                      <div className="pointer-events-auto whitespace-normal">
                        <ColourMegaMenu onNavigate={() => setMegaClosed(true)} />
                      </div>
                    </div>
                  </div>
                </div>
              ) : SUBMENUS[t] ? (
                // Link with a small dropdown on hover (large screens); on phones the items are listed under it
                <div key={t} className="group/sub relative lg:flex lg:self-stretch lg:items-center">
                  {(() => {
                    const label = (
                      <>
                        {t}
                        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden className="max-lg:hidden transition lg:group-hover/sub:rotate-180">
                          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                        </svg>
                      </>
                    );
                    const cls = "flex items-center gap-1 py-3 lg:py-0 font-semibold text-[15px] lg:text-[16px] xl:text-[17px] no-underline hover:text-brand lg:group-hover/sub:text-brand";
                    // No page of its own ("We Serve", "More..."): a button that opens the menu on hover or focus
                    return h ? (
                      <Link href={h} onClick={() => setOpen(false)} aria-haspopup="true" className={cls}>
                        {label}
                      </Link>
                    ) : (
                      <button type="button" aria-haspopup="true" className={`${cls} cursor-default`}>
                        {label}
                      </button>
                    );
                  })()}
                  <ul
                    className={`pl-4 pb-2 lg:p-0 lg:absolute ${
                      // The last menu sits at the right edge: line it up on the right so it stays on screen
                      t === links[links.length - 1][0] ? "lg:right-0" : "lg:left-1/2 lg:-translate-x-1/2"
                    } lg:top-full lg:hidden lg:group-hover/sub:block lg:group-focus-within/sub:block lg:min-w-[300px] lg:whitespace-normal lg:rounded-b-2xl lg:bg-white lg:p-3 lg:shadow-[0_24px_48px_rgb(15_20_28/.16)]`}
                  >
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
                <Link key={h} href={h} onClick={() => setOpen(false)} className="py-3 lg:py-0 font-semibold text-[15px] lg:text-[16px] xl:text-[17px] no-underline hover:text-brand">
                  {t}
                </Link>
              )
            )}
          </nav>
          {/* <a href="/#book" className={`${btn.primary} flex-none whitespace-nowrap max-lg:hidden lg:max-xl:px-4 lg:max-xl:text-[15px]`}>
            Book a painter
          </a> */}
          {/* Opens the booking popup (LeadPopup, on every page) */}
          <button
            type="button"
            onClick={openLeadForm}
            className="ml-auto lg:ml-0 flex-none whitespace-nowrap max-[359px]:hidden cursor-pointer rounded-full bg-[#f2b046] px-3 py-2 text-[13px] min-[380px]:px-4 min-[380px]:text-[14px] font-bold text-[#1f1f1f] shadow-[0_6px_16px_rgb(242_176_70/.35)] transition hover:bg-[#eaa531] hover:-translate-y-px sm:px-5 sm:py-2 sm:text-[15px] lg:max-xl:px-4 lg:max-xl:text-[14px]"
          >
            Book Free Site Visit
          </button>
          <button
            className="lg:hidden max-[359px]:ml-auto w-11 h-11 grid place-items-center cursor-pointer"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

const Chevron = ({ className = "" }: { className?: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden className={className}>
    <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Phones and tablets: the menu slides in from the right, over a dimmed page
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  // Which submenu (Services / Shade Cards) is expanded
  const [sub, setSub] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // page behind does not scroll
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const row = "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3.5 text-[16px] font-semibold text-ink no-underline hover:bg-cream cursor-pointer";

  return (
    <div className={`lg:hidden fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[#0b1a2e]/55 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`absolute inset-y-0 right-0 flex w-[min(86vw,380px)] flex-col bg-white shadow-[-20px_0_50px_rgb(0_0_0/.2)]
          transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 min-h-[60px]">
          <Logo small onNavigate={onClose} />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-10 w-10 place-items-center rounded-full bg-cream text-ink cursor-pointer hover:bg-sky-2"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 py-3">
          <ul>
            {links.map(([t, h]) => {
              const items = SUBMENUS[t];
              const expanded = sub === t;
              return (
                <li key={t} className="border-b border-line/70 last:border-0">
                  {items ? (
                    <>
                      <button className={row} aria-expanded={expanded} onClick={() => setSub(expanded ? null : t)}>
                        {t}
                        <Chevron className={`text-mute transition-transform duration-200 ${expanded ? "rotate-90 text-brand" : ""}`} />
                      </button>
                      <div className={`grid transition-[grid-template-rows] duration-300 ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <ul className="overflow-hidden">
                          {items.map((m) => (
                            <li key={m.href} className="pl-3 pr-1 pb-1 first:pt-0.5 last:pb-3">
                              {m.soon ? (
                                <div className="rounded-xl border-l-2 border-line px-3 py-2 opacity-60" aria-disabled="true">
                                  <span className="block text-[15px] font-semibold text-ink">{m.name}</span>
                                  <span className="block text-[13px] text-mute">{m.text}</span>
                                </div>
                              ) : (
                                <Link
                                  href={m.href}
                                  onClick={onClose}
                                  className="block rounded-xl border-l-2 border-brand/25 px-3 py-2 no-underline hover:border-brand hover:bg-cream"
                                >
                                  <span className="block text-[15px] font-semibold text-ink">{m.name}</span>
                                  <span className="block text-[13px] text-mute">{m.text}</span>
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <Link href={h} onClick={onClose} className={row}>
                      {t}
                      <Chevron className="text-mute" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="grid gap-2.5 border-t border-line bg-cream/60 p-5">
          {/* Same yellow button as "Book Free Site Visit" in the header: closes the menu and opens the booking popup */}
          <button
            type="button"
            onClick={() => {
              onClose();
              openLeadForm();
            }}
            className={`${btn.primary} w-full cursor-pointer justify-center !bg-[#f2b046] font-bold !text-[#1f1f1f] shadow-[0_6px_16px_rgb(242_176_70/.35)] hover:!bg-[#eaa531]`}
          >
            Book Free Site Visit
          </button>
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="flex items-center justify-center gap-2 rounded-full border border-line bg-white py-3 text-[15px] font-semibold text-navy no-underline hover:border-brand"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
              <path
                d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            Call {PHONE}
          </a>
        </div>
      </aside>
    </div>
  );
}
