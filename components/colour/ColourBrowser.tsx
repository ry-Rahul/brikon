"use client";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import RoomArt from "@/components/RoomArt";
import { ALL_SHADES, ROOMS, TEMPS, TONES, isDark, shadeHref, shadeId, type Room, type Shade, type Temp, type Tone } from "@/lib/colours";
import { btn } from "@/lib/ui";

const PAGE = 12; // shades shown per "Load more"
const FAV_KEY = "brikon:fav-shades";
const RECENT_KEY = "brikon:recent-shades";
const BANNER_AT = 8; // the colour-finder banner goes before this card

/** How many cards fit in one grid row (matches grid-cols-2 / sm:grid-cols-3 / xl:grid-cols-4). */
function useColumns() {
  const [cols, setCols] = useState(4);
  useEffect(() => {
    const sm = matchMedia("(min-width: 640px)");
    const xl = matchMedia("(min-width: 1280px)");
    const update = () => setCols(xl.matches ? 4 : sm.matches ? 3 : 2);
    update();
    sm.addEventListener("change", update);
    xl.addEventListener("change", update);
    return () => {
      sm.removeEventListener("change", update);
      xl.removeEventListener("change", update);
    };
  }, []);
  return cols;
}

const readList = (key: string): string[] => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

/**
 * Filter sidebar + shade grid. Clicking a shade opens a preview panel under its row,
 * showing a room with the wall in that colour. Give it any list of shades:
 * one family, all colours, or your own selection.
 *
 * `roomImages` maps a shade id (e.g. "bk-2109") to a room photo painted in that shade.
 * Shades without a photo show the illustrated room instead.
 */
export default function ColourBrowser({
  shades,
  title = "Shades",
  roomImages = {},
}: {
  shades: Shade[];
  title?: string;
  roomImages?: Record<string, string>;
}) {
  const [temps, setTemps] = useState<Temp[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [tones, setTones] = useState<Tone[]>([]);
  const [shown, setShown] = useState(PAGE);
  const [favs, setFavs] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  // The shade being previewed, and the card whose row the panel opens under
  const [open, setOpen] = useState<{ shade: Shade; at: string } | null>(null);
  const cols = useColumns();
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Saved favourites and recently viewed, plus a shade named in the URL (#bk-2104)
  useEffect(() => {
    setFavs(readList(FAV_KEY));
    setRecent(readList(RECENT_KEY));
    const fromHash = () => {
      const id = location.hash.slice(1);
      const s = id && ALL_SHADES.find((x) => shadeId(x) === id);
      if (s) viewRef.current(s);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once
  }, []);

  const list = useMemo(
    () =>
      shades.filter(
        (s) =>
          (!temps.length || temps.includes(s.temp)) &&
          (!tones.length || tones.includes(s.tone)) &&
          (!rooms.length || rooms.some((r) => s.rooms.includes(r)))
      ),
    [shades, temps, rooms, tones]
  );

  const filterCount = temps.length + rooms.length + tones.length;
  const clear = () => {
    setTemps([]);
    setRooms([]);
    setTones([]);
    setShown(PAGE);
  };
  function toggle<T>(set: React.Dispatch<React.SetStateAction<T[]>>, v: T) {
    set((xs) => (xs.includes(v) ? xs.filter((x) => x !== v) : [...xs, v]));
    setShown(PAGE);
  }

  function toggleFav(s: Shade) {
    setFavs((xs) => {
      const next = xs.includes(s.code) ? xs.filter((c) => c !== s.code) : [...xs, s.code];
      localStorage.setItem(FAV_KEY, JSON.stringify(next));
      return next;
    });
  }

  function view(s: Shade, at = s.code) {
    // A shade from another family: go to its own page
    if (!shades.some((x) => x.code === s.code)) {
      location.href = shadeHref(s);
      return;
    }
    // Hidden by filters: clear them so the shade can be shown
    let pool = list;
    if (!list.some((x) => x.code === s.code)) {
      setTemps([]);
      setRooms([]);
      setTones([]);
      pool = shades;
    }
    // Make sure its card is loaded (past "Load more")
    const idx = pool.findIndex((x) => x.code === at);
    setShown((n) => Math.max(n, Math.ceil((idx + 1) / PAGE) * PAGE));
    setOpen({ shade: s, at });
    history.replaceState(null, "", `#${shadeId(s)}`);
    setRecent((xs) => {
      const next = [s.code, ...xs.filter((c) => c !== s.code)].slice(0, 8);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      return next;
    });
  }
  const viewRef = useRef(view);
  viewRef.current = view;

  // Esc closes the preview
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  function close() {
    setOpen(null);
    history.replaceState(null, "", location.pathname + location.search);
  }

  const groups: { title: string; options: readonly string[]; chosen: string[]; count: (v: string) => number; onToggle: (v: string) => void }[] = [
    { title: "Colour temperature", options: TEMPS, chosen: temps, count: (v) => shades.filter((s) => s.temp === v).length, onToggle: (v) => toggle(setTemps, v as Temp) },
    { title: "Room", options: ROOMS, chosen: rooms, count: (v) => shades.filter((s) => s.rooms.includes(v as Room)).length, onToggle: (v) => toggle(setRooms, v as Room) },
    { title: "Tonality", options: TONES, chosen: tones, count: (v) => shades.filter((s) => s.tone === v).length, onToggle: (v) => toggle(setTones, v as Tone) },
  ];

  const visible = list.slice(0, shown);

  // The preview panel goes after the last card in the clicked card's row.
  // The banner starts a new row, so rows are counted from it as well.
  let panelAfter = -1;
  const at = open ? visible.findIndex((x) => x.code === open.at) : -1;
  if (at >= 0) {
    const start = at >= BANNER_AT ? BANNER_AT : 0;
    const end = at >= BANNER_AT ? visible.length : Math.min(BANNER_AT, visible.length);
    panelAfter = Math.min(start + Math.ceil((at - start + 1) / cols) * cols, end) - 1;
  }
  const recentShades = recent.map((c) => ALL_SHADES.find((s) => s.code === c)).filter((s): s is Shade => !!s);

  return (
    <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
      {/* ---------- Filters ---------- */}
      <aside className="min-w-0">
        <button
          type="button"
          onClick={() => setFiltersOpen(!filtersOpen)}
          aria-expanded={filtersOpen}
          className="lg:hidden flex w-full items-center justify-between rounded-lg border border-line px-4 py-3 font-semibold cursor-pointer"
        >
          <span>Filters{filterCount ? ` (${filterCount})` : ""}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden className={`transition ${filtersOpen ? "rotate-180" : ""}`}>
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>

        <div className={`${filtersOpen ? "block" : "hidden"} lg:block lg:sticky lg:top-[96px] mt-3 lg:mt-0`}>
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <h2 className="text-[15px] font-bold tracking-wide">FILTERS</h2>
            {filterCount > 0 && (
              <button type="button" onClick={clear} className="text-[13px] font-semibold text-brand underline cursor-pointer">
                Clear all
              </button>
            )}
          </div>

          {groups.map((g) => (
            <details key={g.title} open className="group border-b border-line py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[14px] font-semibold [&::-webkit-details-marker]:hidden">
                {g.title}
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden className="transition group-open:rotate-180">
                  <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </summary>
              <ul className="mt-2 grid gap-0.5">
                {g.options.map((o) => {
                  const n = g.count(o);
                  return (
                    <li key={o}>
                      <label className={`flex items-center gap-2.5 py-1.5 text-[14px] ${n ? "cursor-pointer" : "opacity-45"}`}>
                        <input type="checkbox" className="size-4 accent-[#1f4f86]" checked={g.chosen.includes(o)} disabled={!n} onChange={() => g.onToggle(o)} />
                        <span className="flex-1">{o}</span>
                        <span className="text-[12px] text-mute">({n})</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </details>
          ))}

          <HelpCard className="mt-6 max-lg:hidden" />
        </div>
      </aside>

      {/* ---------- Shades ---------- */}
      <div className="min-w-0">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[20px] sm:text-[24px] font-semibold">{title}</h2>
          <p className="text-[13px] text-mute">
            Showing {visible.length} of {list.length} shade{list.length === 1 ? "" : "s"}
          </p>
        </div>

        {list.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line py-16 text-center">
            <p className="font-semibold">No shades match these filters.</p>
            <button type="button" onClick={clear} className={`${btn.soft} mt-4`}>
              Clear filters
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 xl:grid-cols-4 sm:gap-x-6">
            {visible.map((s, i) => (
              <Fragment key={s.code}>
                {i === BANNER_AT && <FinderBanner />}
                <li>
                  <ShadeCard
                    shade={s}
                    fav={favs.includes(s.code)}
                    onFav={() => toggleFav(s)}
                    onOpen={() => (open?.at === s.code ? close() : view(s))}
                    active={open?.at === s.code}
                  />
                </li>
                {i === panelAfter && open && (
                  <ShadePanel
                    key={open.at}
                    shade={open.shade}
                    anchor={shades.find((x) => x.code === open.at) ?? open.shade}
                    shades={shades}
                    photo={roomImages[shadeId(open.shade)]}
                    fav={favs.includes(open.shade.code)}
                    onFav={() => toggleFav(open.shade)}
                    onPick={(x) => view(x, open.at)}
                    onClose={close}
                  />
                )}
              </Fragment>
            ))}
          </ul>
        )}

        {shown < list.length && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setShown(shown + PAGE)} className={btn.outline}>
              Load more
            </button>
          </div>
        )}

        <HelpCard className="mt-10 lg:hidden" />

        {recentShades.length > 0 && (
          <section className="mt-14" aria-labelledby="recent-shades">
            <h2 id="recent-shades" className="text-[18px] sm:text-[20px] font-semibold mb-4">
              Recently viewed
            </h2>
            <ul className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:thin]">
              {recentShades.map((s) => (
                <li key={s.code} className="flex-none w-[112px]">
                  <button type="button" onClick={() => view(s)} className="block w-full text-left cursor-pointer group">
                    <span className="block aspect-square rounded-md rounded-tr-[28px] ring-1 ring-black/10 transition group-hover:-translate-y-0.5" style={{ background: s.hex }} />
                    <span className="mt-2 block truncate text-[13px] font-semibold">{s.name}</span>
                    <span className="block text-[12px] text-mute">{s.code}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

    </div>
  );
}

/** Shade card: big swatch with a heart, then the name with an arrow, then the code. */
export function ShadeCard({
  shade,
  fav,
  onFav,
  onOpen,
  active = false,
}: {
  shade: Shade;
  fav: boolean;
  onFav: () => void;
  onOpen: () => void;
  active?: boolean;
}) {
  return (
    <div className="group relative" id={shadeId(shade)}>
      <button type="button" onClick={onOpen} aria-expanded={active} className="block w-full text-left cursor-pointer" aria-label={`${shade.name}, ${shade.code}`}>
        <span
          className={`block aspect-[4/5] rounded-md rounded-tr-[56px] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_14px_30px_rgb(0_0_0/.16)] ${
            active ? "ring-[3px] ring-ink ring-offset-2" : "ring-1 ring-black/10"
          }`}
          style={{ background: shade.hex }}
        />
        <span className="mt-3 flex items-center gap-1.5 text-[14px] sm:text-[15px] font-semibold">
          <span className="truncate">{shade.name}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden className="flex-none transition group-hover:translate-x-1">
            <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="block text-[12px] sm:text-[13px] text-mute">{shade.code}</span>
      </button>
      <HeartButton fav={fav} onClick={onFav} name={shade.name} dark={isDark(shade.hex)} className="absolute left-2.5 top-2.5" />
    </div>
  );
}

function HeartButton({ fav, onClick, name, dark, className = "" }: { fav: boolean; onClick: () => void; name: string; dark?: boolean; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={fav}
      aria-label={fav ? `Remove ${name} from favourites` : `Save ${name} to favourites`}
      className={`grid place-items-center size-9 rounded-full cursor-pointer transition hover:scale-110 ${dark ? "text-white" : "text-ink"} ${className}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
        <path
          d="M12 20.5s-7.5-4.6-9.3-9.3C1.5 7.9 3.6 4.5 7 4.5c2 0 3.3 1 5 3 1.7-2 3-3 5-3 3.4 0 5.5 3.4 4.3 6.7-1.8 4.7-9.3 9.3-9.3 9.3z"
          fill={fav ? "#e0245e" : "none"}
          stroke={fav ? "#e0245e" : "currentColor"}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function FinderBanner() {
  return (
    <li className="col-span-full">
      <div className="relative overflow-hidden rounded-2xl bg-navy text-white px-6 py-7 sm:px-10 sm:py-9 flex flex-col sm:flex-row sm:items-center gap-5 justify-between">
        <div aria-hidden className="absolute inset-y-0 right-0 hidden md:flex w-[38%] opacity-90">
          {["#f2c230", "#ec8c73", "#7c9fd6", "#4f8a4a", "#b39ccf", "#efe6d4"].map((c) => (
            <span key={c} className="flex-1 -skew-x-12" style={{ background: c }} />
          ))}
        </div>
        <div className="relative md:max-w-[55%]">
          <p className="text-[12px] font-bold tracking-[.18em] text-gold">USE THE COLOUR FINDER</p>
          <p className="mt-1.5 text-[20px] sm:text-[24px] font-semibold leading-snug">Not sure which shade suits your room?</p>
          <p className="mt-1 text-[14px] text-sky">Our colour expert visits your home with real shade cards, for free.</p>
        </div>
        <Link href="/#book" className={`${btn.light} relative flex-none self-start sm:self-auto`}>
          Book a colour consultation
        </Link>
      </div>
    </li>
  );
}

/** "Speak to a professional" help card. */
export function HelpCard({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-2xl bg-sky p-5 ${className}`}>
      <p className="text-[16px] font-semibold text-navy">Need help choosing?</p>
      <p className="mt-1 text-[13px] text-navy/80">Speak to a professional about colours, finishes and the right paint for each room.</p>
      <Link href="/#book" className={`${btn.primary} mt-4 w-full min-h-[42px] text-[14px]`}>
        Speak to a professional
      </Link>
    </div>
  );
}

/** Eight shades of the family around `anchor`, for the swatch grid in the panel. */
function nearby(anchor: Shade, shades: Shade[]) {
  const fam = shades.filter((x) => x.family === anchor.family);
  const i = Math.max(0, fam.findIndex((x) => x.code === anchor.code));
  const from = Math.max(0, Math.min(i - 3, fam.length - 8));
  return fam.slice(from, from + 8);
}

/** Preview under a row of cards: shade swatches on the left, a room in the chosen colour on the right. */
function ShadePanel({
  shade,
  anchor,
  shades,
  photo,
  fav,
  onFav,
  onPick,
  onClose,
}: {
  shade: Shade;
  anchor: Shade;
  shades: Shade[];
  photo?: string;
  fav: boolean;
  onFav: () => void;
  onPick: (s: Shade) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const swatches = nearby(anchor, shades);

  // Bring the panel into view when it opens
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []);

  const roundBtn = "grid place-items-center size-10 rounded-full bg-white text-ink shadow-[0_4px_14px_rgb(0_0_0/.15)] cursor-pointer transition hover:scale-105";

  return (
    <li ref={ref} className="col-span-full scroll-mt-[96px] scroll-mb-6" aria-label={`${shade.name} preview`}>
      <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_18px_40px_rgb(15_20_28/.08)] animate-fade-in">
        <div className="grid lg:grid-cols-[1fr_1.35fr]">
          {/* Swatches */}
          <div className="order-2 lg:order-1 p-5 sm:p-7">
            <ul className="grid grid-cols-4 gap-2.5 sm:gap-3">
              {swatches.map((x) => {
                const on = x.code === shade.code;
                return (
                  <li key={x.code}>
                    <button
                      type="button"
                      onClick={() => onPick(x)}
                      aria-pressed={on}
                      aria-label={`${x.name}, ${x.code}`}
                      title={`${x.name} · ${x.code}`}
                      className={`relative grid w-full aspect-[4/5] place-items-center rounded-md rounded-tr-[26px] cursor-pointer transition hover:-translate-y-0.5 ${
                        on ? "ring-2 ring-ink ring-offset-2 shadow-[0_8px_18px_rgb(0_0_0/.15)]" : "ring-1 ring-black/10"
                      }`}
                      style={{ background: x.hex }}
                    >
                      {on && (
                        <span className="grid place-items-center size-8 rounded-full bg-white/90 shadow">
                          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
                            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6">
              <h3 className="text-[22px] sm:text-[26px] font-semibold leading-tight">{shade.name}</h3>
              <p className="mt-0.5 text-[14px] text-mute">
                {shade.code} · {shade.tone} · {shade.temp}
              </p>
              <p className="mt-2 text-[13px] text-mute">Works well in: {shade.rooms.join(", ")}</p>
            </div>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <Link href="/resources/tools/paint-quotation" className={`${btn.ghost} min-h-[44px] text-[14px]`}>
                Get a quotation
              </Link>
              <Link href="/#book" className={`${btn.primary} min-h-[44px] text-[14px]`}>
                Book with this shade
              </Link>
            </div>
          </div>

          {/* Room in the chosen colour */}
          <div className="relative order-1 lg:order-2 aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-cream">
            {photo ? (
              <Image key={photo} src={photo} alt={`Room with walls painted in ${shade.name}`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover animate-fade-in" />
            ) : (
              <div className="absolute inset-0 [&_svg_rect]:transition-[fill] [&_svg_rect]:duration-500">
                <RoomArt wall={shade.hex} cover label={`Room with walls painted in ${shade.name}`} />
              </div>
            )}
            <div className="absolute right-3 top-3 flex gap-2">
              <button type="button" onClick={onFav} aria-pressed={fav} aria-label={fav ? `Remove ${shade.name} from favourites` : `Save ${shade.name} to favourites`} className={roundBtn}>
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
                  <path
                    d="M12 20.5s-7.5-4.6-9.3-9.3C1.5 7.9 3.6 4.5 7 4.5c2 0 3.3 1 5 3 1.7-2 3-3 5-3 3.4 0 5.5 3.4 4.3 6.7-1.8 4.7-9.3 9.3-9.3 9.3z"
                    fill={fav ? "#e0245e" : "none"}
                    stroke="#e0245e"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button type="button" onClick={onClose} aria-label="Close preview" className={roundBtn}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold shadow">{shade.name}</span>
          </div>
        </div>
      </div>
    </li>
  );
}
