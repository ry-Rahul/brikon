"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { cldPoster, cldVideo } from "@/lib/cloudinary";
import { WOOD_BASE } from "@/components/wood/finishes";

// Short portrait videos (Cloudinary public IDs). Each card links to products or to wood shades.
// `views`: view count shown top-left as "👁 2.3K". Replace these with each reel's real count
// (e.g. from Instagram) when you have it. Leave it out to hide the badge.
type Idea = { id: string; label: string; href: string; title: string; views?: number };

const IDEAS: Idea[] = [
  { id: "d5024b85-694e-41d9-8b8a-9782fe9912b1", label: "Explore Products", href: `${WOOD_BASE}/italian-luxury-clear-finish`, title: "Natural wood wall panels with a clear finish", views: 1700 },
  { id: "2aece063-274f-4b0c-a417-93c08dcb0c2a", label: "Explore shades of wood", href: "/colour-catalogue", title: "Fluted panel in Lovely Lavender", views: 2300 },
  { id: "gemini_generated_video_f901e6f8", label: "Explore Products", href: "#wood-types", title: "Teal and charcoal coloured wood panels", views: 2800 },
  { id: "49be6924-27ff-4476-b2bc-a9b2d1a69ac2", label: "Explore shades for wood", href: "/colour-catalogue/brown-wall-colours", title: "Study room with fluted wood wardrobes", views: 2300 },
  { id: "cb3ccc8b-6cf0-4747-91d0-50222e304410", label: "Explore shades of wood", href: "/colour-catalogue", title: "Designer colour palette for wood", views: 1200 },
  { id: "741d9046-059e-4cac-bea1-160b05af536f", label: "Explore Products", href: `${WOOD_BASE}/classic-clear-finish`, title: "Panelled wood wall with a console table", views: 2000 },
  { id: "5bd62d8d-cc2e-45fb-8763-0d151342990c", label: "Explore Products", href: `${WOOD_BASE}/italian-luxury-clear-finish`, title: "High gloss wood finish sample", views: 1900 },
  { id: "e70dd137-1c27-4e90-9f1d-f1dd32e2d654", label: "Explore Products", href: `${WOOD_BASE}/designer-clear-finish`, title: "Close-up of wood grain under a clear finish", views: 1500 },
];

// 1700 -> "1.7K", 2000 -> "2K", 1250000 -> "1.3M"
const compact = (n: number) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);

const Chevron = ({ flip = false }: { flip?: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className={flip ? "rotate-180" : ""}>
    <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** "Inspiring ideas for you": a row of short looping videos, each with a link button. */
export default function WoodIdeas() {
  const rail = useRef<HTMLUListElement>(null);

  // Play each video only while it is on screen (saves data and battery); never autoplay for reduced motion.
  useEffect(() => {
    const el = rail.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }),
      { threshold: 0.4 }
    );
    el.querySelectorAll("video").forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  const scroll = (dir: 1 | -1) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * (el.firstElementChild?.clientWidth ?? 300) * 1.05, behavior: "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-[0_6px_18px_rgb(0_0_0/.35)] transition hover:scale-105 md:grid";

  return (
    <section aria-labelledby="wood-ideas-title" className="bg-black py-[clamp(48px,6vw,88px)] text-white">
      <h2 id="wood-ideas-title" className="px-4 text-center text-[clamp(28px,3.4vw,48px)] font-semibold tracking-tight">
        Inspiring ideas for you
      </h2>

      <div className="relative mt-[clamp(28px,4vw,56px)]">
        <button type="button" aria-label="Previous ideas" onClick={() => scroll(-1)} className={`${arrow} left-3`}>
          <Chevron flip />
        </button>
        <ul
          ref={rail}
          className="flex snap-x snap-mandatory gap-[clamp(12px,1.8vw,28px)] overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {IDEAS.map((v) => (
            <li
              key={v.id}
              className="relative aspect-[9/16] w-[68vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-[22px] bg-[#1a1a1a] sm:w-[40vw] md:w-[26vw] lg:w-[calc((100vw-140px)/5.4)]"
            >
              <video
                className="absolute inset-0 size-full object-cover"
                src={cldVideo(v.id, 540)}
                poster={cldPoster(v.id, 540, 960)}
                muted
                loop
                playsInline
                preload="none"
                aria-label={v.title}
              />
              {v.views !== undefined && (
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-[8px] bg-black/55 px-2.5 py-1.5 text-[14px] font-semibold backdrop-blur-sm">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="3" fill="currentColor" />
                  </svg>
                  {compact(v.views)}
                  <span className="sr-only"> views</span>
                </span>
              )}
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
              <Link
                href={v.href}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/85 px-6 py-2.5 text-[clamp(14px,1.2vw,17px)] text-white no-underline backdrop-blur-sm transition hover:bg-white hover:text-ink"
              >
                {v.label}
              </Link>
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Next ideas" onClick={() => scroll(1)} className={`${arrow} right-3`}>
          <Chevron />
        </button>
      </div>
    </section>
  );
}
