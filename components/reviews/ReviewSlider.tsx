"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Review } from "@/lib/reviews";
import { ReviewCard } from "./bits";

const AUTOPLAY_MS = 4500;
const GAP = 24;

const Arrow = ({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) => (
  <button
    type="button"
    aria-label={dir === "prev" ? "Previous reviews" : "Next reviews"}
    onClick={onClick}
    className="grid size-12 flex-none cursor-pointer place-items-center rounded-full border-2 border-[#f26b2e] bg-[#fdeee7] text-[#e0571b] shadow-[0_0_0_4px_rgb(242_107_46/.12)] transition hover:bg-[#f26b2e] hover:text-white sm:size-14"
  >
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
      <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </button>
);

/** Review cards in a sliding row with round arrows on both sides. Swipe on phones; moves on its own until touched. */
export default function ReviewSlider({ reviews }: { reviews: Review[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [paused, setPaused] = useState(false);

  // How many "pages" of cards there are, and which one is showing
  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = (card?.clientWidth ?? el.clientWidth) + GAP;
    const perView = Math.max(1, Math.round((el.clientWidth + GAP) / step));
    setPages(Math.max(1, reviews.length - perView + 1));
    setPage(Math.round(el.scrollLeft / step));
  }, [reviews.length]);

  useEffect(() => {
    measure();
    const el = track.current;
    el?.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el?.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const go = useCallback(
    (to: number) => {
      const el = track.current;
      const card = el?.querySelector("li");
      if (!el || !card) return;
      const n = (to + pages) % pages; // wraps around at both ends
      el.scrollTo({ left: n * (card.clientWidth + GAP), behavior: "smooth" });
    },
    [pages]
  );

  // Auto-play, unless paused or the visitor prefers less motion
  useEffect(() => {
    if (paused || pages < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go(page + 1), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, pages, page, go]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden sm:block">
          <Arrow dir="prev" onClick={() => go(page - 1)} />
        </div>

        {/* Soft grey band behind the cards */}
        <div className="min-w-0 flex-1 rounded-3xl bg-gradient-to-b from-[#f3f4f6] to-[#fafafa] p-3 sm:p-6">
          <ul ref={track} className="flex snap-x snap-mandatory overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ gap: GAP }}>
            {reviews.map((r, i) => (
              <li
                key={`${r.author}-${r.date}`}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${reviews.length}`}
                className="w-[88%] flex-none snap-start sm:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)]"
              >
                <ReviewCard r={r} i={i} />
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden sm:block">
          <Arrow dir="next" onClick={() => go(page + 1)} />
        </div>
      </div>

      {/* Dots, plus arrows on phones */}
      {pages > 1 && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <div className="sm:hidden">
            <Arrow dir="prev" onClick={() => go(page - 1)} />
          </div>
          <div className="flex gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show reviews ${i + 1}`}
                aria-current={i === page}
                onClick={() => go(i)}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${i === page ? "w-7 bg-[#f26b2e]" : "w-2.5 bg-[#d5d8dc] hover:bg-mute"}`}
              />
            ))}
          </div>
          <div className="sm:hidden">
            <Arrow dir="next" onClick={() => go(page + 1)} />
          </div>
        </div>
      )}
    </div>
  );
}
