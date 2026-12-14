"use client";
import { useState } from "react";
import Link from "next/link";
import RoomPreview from "@/components/shadecard/RoomPreview";
import { shadeHref, type BrandShade } from "@/lib/shadeCards";
import { openLeadForm } from "@/lib/lead";
import { btn } from "@/lib/ui";

/** Perceived brightness, 0 (black) to 1 (white). */
function brightness(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
}

/** A short note on how to use the shade, from how light or deep it is. */
function about(hex: string): { text: string; idealFor: string } {
  const y = brightness(hex);
  if (y > 0.72)
    return {
      text: "A soft, light shade that bounces light around the room and makes spaces feel open and airy. Easy to live with, and pairs well with wood, white trims and bolder accents.",
      idealFor: "Ideal for all rooms",
    };
  if (y > 0.42)
    return {
      text: "A balanced mid-tone that brings colour to your walls without overpowering the room. Works well on living room and bedroom walls, or as an accent next to lighter shades.",
      idealFor: "Ideal for living rooms & bedrooms",
    };
  return {
    text: "A deep, rich shade that adds drama and warmth. Looks best on a single feature wall, balanced with lighter walls and good lighting.",
    idealFor: "Ideal for feature walls",
  };
}

const Check = ({ dark }: { dark: boolean }) => (
  <span className={`grid size-8 place-items-center rounded-full ${dark ? "bg-white/25" : "bg-white/70"}`}>
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={dark ? "#fff" : "#1a2836"} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

/**
 * Top of a shade page: a room painted in the shade (or a plain colour view) on the left;
 * name, code, notes and the shade palette on the right. Picking a palette shade repaints the room
 * straight away and updates the address bar, without reloading the page.
 */
export default function ShadeDetail({
  brand,
  brandSlug,
  familyName,
  palette,
  initial,
}: {
  brand: string;
  brandSlug: string;
  familyName: string;
  palette: BrandShade[];
  initial: BrandShade;
}) {
  const [shade, setShade] = useState(initial);
  const [view, setView] = useState<"room" | "colour">("room");
  const { text, idealFor } = about(shade.hex);

  function pick(s: BrandShade, e: React.MouseEvent) {
    e.preventDefault(); // stay on the page; the link is still there for search engines and new tabs
    setShade(s);
    window.history.replaceState(null, "", shadeHref(brandSlug, s));
    document.title = `${s.name} (${s.code}) | ${brand} Shade | Brikon Paints`;
  }

  const thumb = (on: boolean) =>
    `size-20 sm:size-24 overflow-hidden rounded-full cursor-pointer transition ${on ? "ring-[3px] ring-brand ring-offset-2" : "ring-1 ring-line hover:ring-mute"}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
      {/* Preview */}
      <div>
        <div className="aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-black/5" style={{ background: shade.hex }}>
          {view === "room" && <RoomPreview hex={shade.hex} label={`Living room with walls painted in ${shade.name}`} />}
        </div>
        <div className="mt-5 flex justify-center gap-5">
          <button type="button" onClick={() => setView("room")} aria-pressed={view === "room"} aria-label="Show the room" className={thumb(view === "room")}>
            <RoomPreview hex={shade.hex} label="" />
          </button>
          <button
            type="button"
            onClick={() => setView("colour")}
            aria-pressed={view === "colour"}
            aria-label="Show the plain colour"
            className={thumb(view === "colour")}
            style={{ background: shade.hex }}
          />
        </div>
      </div>

      {/* Details */}
      <div>
        <h1 className="text-[clamp(30px,3.4vw,44px)] font-semibold capitalize leading-tight">{shade.name}</h1>
        <p className="mt-2 text-[15px] font-semibold tracking-[.06em] text-ink">COLOUR CODE: {shade.code}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-[13px]">
          <span className="rounded-full bg-cream px-3 py-1 text-ink">{brand}</span>
          <span className="rounded-full bg-cream px-3 py-1 text-ink">{familyName}</span>
          <span className="rounded-full bg-cream px-3 py-1 tabular-nums text-ink">{shade.hex}</span>
        </div>
        <p className="mt-5 text-[16px] leading-relaxed text-mute">{text}</p>
        <p className="mt-5 inline-block rounded-md border border-line px-4 py-2 text-[14px] font-medium uppercase tracking-[.04em]">{idealFor}</p>

        <h2 className="mt-8 text-[14px] font-semibold uppercase tracking-[.08em] text-ink">Shade palette</h2>
        <p className="mt-1 text-[13px] text-mute">Similar shades from {familyName}. Pick one to see it on the walls.</p>
        <ul className="mt-4 grid max-w-[380px] grid-cols-4 gap-3">
          {palette.map((s) => {
            const on = s.code === shade.code && s.name === shade.name;
            return (
              <li key={`${s.code}-${s.name}`}>
                <a
                  href={shadeHref(brandSlug, s)}
                  onClick={(e) => pick(s, e)}
                  aria-current={on ? "true" : undefined}
                  title={`${s.name} · ${s.code}`}
                  className={`grid aspect-square place-items-center rounded-tl-[28px] rounded-br-md rounded-tr-md rounded-bl-md transition ${
                    on ? "shadow-[0_8px_20px_rgb(15_20_28/.18)]" : "ring-1 ring-black/5 hover:-translate-y-0.5"
                  }`}
                  style={{ background: s.hex }}
                >
                  {on && <Check dark={brightness(s.hex) <= 0.42} />}
                  <span className="sr-only">{s.name}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={openLeadForm} className={btn.primary}>
            Book a free colour consultation
          </button>
          <Link href="/resources/tools/paint-quotation" className={btn.ghost}>
            Calculate painting cost
          </Link>
        </div>
        <p className="mt-5 flex gap-2 text-[13px] leading-snug text-mute">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden className="mt-0.5 flex-none">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 11v6M12 7.5v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          Colours on screen vary by device. Before you paint, check the shade on a physical shade card or a small test patch on your wall.
        </p>
      </div>
    </div>
  );
}
