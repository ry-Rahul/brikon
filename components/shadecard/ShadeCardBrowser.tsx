"use client";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { isDark } from "@/lib/colours";
import { downloadLink, shadeHref, type BrandFamily } from "@/lib/shadeCards";
import { openLeadForm } from "@/lib/lead";
import { btn, wrap } from "@/lib/ui";

const PREVIEW = 12; // shades shown per family before "Show all"

/** One shade: a colour block with its name and code on small pills, like a paper shade card. Opens the shade's page. */
function Swatch({ name, code, hex, href }: { name: string; code: string; hex: string; href: string }) {
  const dark = isDark(hex);
  return (
    <li>
      <Link
        href={href}
        // No prefetch: a brand page shows 120+ swatches, and prefetching each one renders a shade page
        prefetch={false}
        title={`${name} · ${code} · ${hex}`}
        className="relative block aspect-[6/5] rounded-md rounded-tr-[44px] no-underline ring-1 ring-black/10 transition hover:-translate-y-1 hover:shadow-lg"
        style={{ background: hex }}
      >
        <div className={`absolute inset-x-2.5 bottom-2.5 grid justify-items-start gap-1 text-[13px] sm:text-[14px] ${dark ? "text-white" : "text-ink"}`}>
          <span className={`max-w-full truncate rounded-full px-2.5 py-0.5 ${dark ? "bg-black/30" : "bg-white/70"}`}>{name}</span>
          <span className={`rounded-full px-2.5 py-0.5 tabular-nums ${dark ? "bg-black/30" : "bg-white/70"}`}>{code}</span>
        </div>
      </Link>
    </li>
  );
}

/**
 * "Need help selecting the right colours?" banner: a cropped shade-card fan on the left, text and a download button on the right.
 * `pdf` (a Google Drive file link or a direct PDF link) downloads straight away. With `noShadeCard`
 * the button shows a message instead (`onNoShadeCard`); with neither, it opens the lead form.
 */
function DownloadBanner({ brand, pdf, noShadeCard, onNoShadeCard }: { brand: string; pdf?: string; noShadeCard?: boolean; onNoShadeCard: () => void }) {
  const [downloading, setDownloading] = useState(false);

  // Fetches the PDF in the background and saves it, so the page never navigates away (no reload).
  // If that fails (e.g. a network hiccup), falls back to opening the link, which still downloads it.
  async function download() {
    if (!pdf || downloading) return;
    const url = downloadLink(pdf);
    setDownloading(true);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Download failed: ${res.status}`);
      const file = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = file;
      a.download = `${brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-shade-card.pdf`;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(file), 10_000);
    } catch {
      window.location.href = url;
    } finally {
      setDownloading(false);
    }
  }

  const icon = (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
      <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  const cta =
    "mt-4 inline-flex min-h-[48px] items-center gap-2.5 self-start rounded-xl bg-brand px-7 text-[16px] font-semibold text-white no-underline cursor-pointer shadow-[0_12px_28px_rgb(31_79_134/.32)] transition hover:-translate-y-px";
  return (
    // 216px tall (min-h-54) where the text fits; grows on narrower screens rather than cutting off the button.
    // Lifts slightly on hover.
    <div className="mt-12 grid overflow-hidden rounded-2xl bg-gradient-to-r from-white to-[#f7f7f7] ring-1 ring-line shadow-[0_18px_40px_rgb(15_20_28/.08)] transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_26px_50px_rgb(15_20_28/.14)] motion-reduce:hover:translate-y-0 md:min-h-54 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      {/* The fan is zoomed in and cropped, so the colour strips fill the panel */}
      <div className="relative h-[200px] sm:h-[240px] md:h-auto">
        <Image
          src="/misc/colour-shade-card-fan.jpg"
          alt={`${brand} shade card`}
          fill
          sizes="100vw"
          // multiply: the photo's white background takes on the card colour, so there is no white box.
          // Zoomed 12% from the right edge to trim the photo's empty left margin, so the red strip sits near the card edge.
          className="object-cover object-[50%_45%] mix-blend-multiply scale-[1.12] origin-[100%_45%]"
        />
      </div>
      <div className="flex flex-col justify-center px-6 py-7 sm:px-10 md:px-8 md:py-5">
        <span className="inline-block rounded-full bg-gold self-start px-3.5 py-1 text-[12px] font-bold tracking-[.06em] text-white">FREE DOWNLOAD</span>
        <h3 className="mt-2.5 text-[clamp(20px,1.9vw,26px)] font-semibold leading-tight">Need help selecting the right colours for your walls?</h3>
        <p className="mt-1.5 text-[15px] text-mute">Download the {brand} shade card, carefully curated by our colour consultants for confident colour choices.</p>
        {pdf ? (
          <button type="button" onClick={download} disabled={downloading} aria-busy={downloading} className={`${cta} disabled:cursor-wait disabled:opacity-80`}>
            {icon} {downloading ? "Downloading…" : "Download Shade Card"}
          </button>
        ) : (
          <button type="button" onClick={noShadeCard ? onNoShadeCard : openLeadForm} className={cta}>
            {icon} Download Shade Card
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Shade card page body: a scrollable row of colour families, a cost-calculator banner,
 * a search box, then every family's shades in a grid.
 */
export default function ShadeCardBrowser({
  brand,
  brandSlug,
  families,
  pdf,
  showDownload = true,
  noShadeCard = false,
}: {
  brand: string;
  brandSlug: string;
  families: BrandFamily[];
  pdf?: string;
  showDownload?: boolean;
  noShadeCard?: boolean;
}) {
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());
  const [expanded, setExpanded] = useState<string[]>([]);
  const row = useRef<HTMLDivElement>(null);
  // Short message at the bottom of the screen; hides itself after a few seconds
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const results = useMemo(
    () =>
      families
        .map((f) => ({ ...f, shades: q ? f.shades.filter((s) => s.name.toLowerCase().includes(q) || s.code.includes(q)) : f.shades }))
        .filter((f) => f.shades.length),
    [families, q]
  );
  const scroll = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: "smooth" });
  const arrow = "grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-line bg-white cursor-pointer hover:border-mute";

  return (
    <>
      {/* Colour families */}
      <section className={`${wrap} pt-12 lg:pt-16`}>
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-[clamp(24px,2.6vw,34px)] font-semibold">Discover shades in the {brand} colour catalogue</h2>
          <div className="hidden sm:flex flex-none gap-2">
            <button type="button" aria-label="Scroll families left" onClick={() => scroll(-1)} className={arrow}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </button>
            <button type="button" aria-label="Scroll families right" onClick={() => scroll(1)} className={arrow}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
        <div ref={row} className="mt-6 flex snap-x gap-5 overflow-x-auto pb-3 [scrollbar-width:thin]">
          {families.map((f) => (
            <a key={f.slug} href={`#${f.slug}`} onClick={() => setQuery("")} className="group w-[112px] flex-none snap-start text-center no-underline">
              <span className="block aspect-square rounded-md rounded-tr-[28px] ring-1 ring-black/10 transition group-hover:-translate-y-1 group-hover:shadow-lg" style={{ background: f.hex }} />
              <span className="mt-2.5 block text-[15px] font-medium text-ink group-hover:text-brand">{f.name}</span>
              <span className="block text-[12px] text-mute">{f.shades.length} shades</span>
            </a>
          ))}
        </div>
      </section>

      {/* Cost calculator banner */}
      <section className={`${wrap} pt-10`}>
        <div className="flex flex-col gap-5 rounded-2xl bg-sky-2 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[12px] font-bold tracking-[.18em] text-gold">PAINTING COST CALCULATOR</p>
            <h3 className="mt-2 text-[clamp(20px,2.2vw,28px)] font-semibold">Planning to paint with {brand}? Know the cost first.</h3>
            <p className="mt-1.5 max-w-[60ch] text-mute">Get an instant painting estimate by BHK or square feet, then shortlist shades with your budget in mind.</p>
          </div>
          <Link href="/resources/tools/paint-quotation" className={`${btn.primary} flex-none`}>
            Calculate painting cost
          </Link>
        </div>
      </section>

      {/* Search + all shades */}
      <section className={`${wrap} py-12 lg:py-16`}>
        <h2 className="text-center text-[clamp(24px,2.6vw,34px)] font-semibold">Colour shades you might like</h2>
        <label className="relative mx-auto mt-6 block max-w-[640px]">
          <span className="sr-only">Search shades</span>
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden className="absolute left-5 top-1/2 -translate-y-1/2 text-mute">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by colour name or code (e.g. Ivory, 7711)"
            className="w-full min-h-[54px] rounded-full border-[1.5px] border-line bg-white pl-13 pr-5 text-base focus:border-brand focus:ring-[3px] focus:ring-brand/15"
          />
        </label>

        {results.length === 0 && <p className="mt-12 text-center text-mute">No shades found. Try a different name or colour code.</p>}

        {results.map((f, i) => {
          const all = q || expanded.includes(f.slug);
          const shades = all ? f.shades : f.shades.slice(0, PREVIEW);
          return (
            <div key={f.slug} id={f.slug} className="scroll-mt-28 pt-12">
              <h3 className="text-[clamp(22px,2.2vw,28px)] font-semibold">
                {f.name} <span className="text-base font-normal text-mute">({f.shades.length})</span>
              </h3>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
                {shades.map((s) => (
                  <Swatch key={`${s.code}-${s.name}`} {...s} href={shadeHref(brandSlug, s)} />
                ))}
              </ul>
              {!all && f.shades.length > PREVIEW && (
                <div className="mt-6 text-center">
                  <button type="button" onClick={() => setExpanded((e) => [...e, f.slug])} className={btn.ghost}>
                    Show all {f.shades.length} {f.name.toLowerCase()} shades
                  </button>
                </div>
              )}
              {/* Download banner after every family except the last */}
              {showDownload && i < results.length - 1 && <DownloadBanner brand={brand} pdf={pdf} noShadeCard={noShadeCard} onNoShadeCard={() => setToast(`Sorry, we don't have a ${brand} shade card to download yet.`)} />}
            </div>
          );
        })}

        <p className="mt-12 text-center text-[13px] text-mute">
          Colours on screen are close matches and can differ from the paint on your wall. Check a physical shade card before you buy. {brand} is a
          trademark of its owner; Brikon Home Painting is not affiliated with it.
        </p>
      </section>
      {/* Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-50 w-[min(92vw,440px)] -translate-x-1/2 rounded-xl bg-ink px-5 py-3.5 text-center text-[15px] text-white shadow-[0_18px_40px_rgb(0_0_0/.3)] transition duration-300 ${toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
          }`}
      >
        {toast}
      </div>
    </>
  );
}
