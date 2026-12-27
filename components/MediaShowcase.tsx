"use client";
import { useEffect, useRef, useState } from "react";

export type ShowcaseItem = {
  video: string; // video URL
  poster: string; // large still frame shown while loading
  thumb: string; // small square still frame for the thumbnail strip
  title: string;
  text: string;
};

/**
 * Large rounded video slider:
 * - title and description bottom-right, thumbnails of every video beside them
 * - ← → buttons top-right; clicking a thumbnail jumps to it
 * - each video plays muted and moves on to the next when it ends
 */
export default function MediaShowcase({ items }: { items: ShowcaseItem[] }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useRef(false);
  const item = items[i];
  const many = items.length > 1;

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) setPlaying(false);
  }, []);

  // Start (or keep paused) whenever the slide changes
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // AbortError just means the slide changed mid-load; only a real block (e.g. autoplay refused) should pause.
    if (playing) v.play().catch((e) => e?.name !== "AbortError" && setPlaying(false));
    else v.pause();
  }, [i, playing]);

  const go = (n: number) => setI((n + items.length) % items.length);

  const round =
    "grid place-items-center size-11 sm:size-14 rounded-full border-[1.5px] border-white text-white bg-black/10 cursor-pointer transition hover:bg-white hover:text-ink";
  const small =
    "grid place-items-center size-10 rounded-full bg-black/35 text-white backdrop-blur-sm cursor-pointer transition hover:bg-black/55";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Our services in action"
      className="relative mt-[clamp(32px,5vw,56px)] rounded-lg overflow-hidden bg-[#0d1522] aspect-[4/5] sm:aspect-[16/9] lg:aspect-[2/1] shadow-[0_24px_60px_rgb(20_47_82/.14)]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
    >
      {/* Video (re-mounted per slide so it fades in fresh) */}
      <video
        key={item.video}
        ref={video}
        className="absolute inset-0 size-full object-cover animate-fade-in"
        src={item.video}
        poster={item.poster}
        autoPlay={!reduce.current}
        muted={muted}
        loop={!many}
        onEnded={() => many && go(i + 1)}
        playsInline
        preload="metadata"
        aria-label={item.title}
      />

      {/* Shading so the white text stays readable */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(8_12_20/.8))] sm:bg-[linear-gradient(115deg,transparent_35%,rgb(8_12_20/.25)_55%,rgb(8_12_20/.85)_100%)]"
      />

      {/* ← → */}
      {many && (
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex gap-3 sm:gap-5">
          <button className={round} aria-label="Previous video" onClick={() => go(i - 1)}>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden><path d="M20 12H5M11 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button className={round} aria-label="Next video" onClick={() => go(i + 1)}>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden><path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      )}

      {/* Bottom-right: title + description, then thumbnails */}
      <div className="absolute inset-x-4 bottom-4 sm:inset-x-auto sm:right-6 sm:bottom-6 lg:right-8 lg:bottom-8 flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-6">
        <div key={item.title} className="text-white sm:text-right max-w-[30ch] animate-fade-in">
          <h3 className="font-sans font-medium text-[clamp(22px,2.6vw,40px)] leading-[1.1] tracking-tight">{item.title}</h3>
          <p className="mt-1.5 text-[clamp(13px,1.1vw,17px)] leading-snug text-white/75">{item.text}</p>
        </div>

        {many && (
          <div className="flex items-end gap-2 sm:gap-3" role="group" aria-label="Choose a video">
            {items.map((it, n) => {
              const on = n === i;
              return (
                <button
                  key={it.video}
                  onClick={() => go(n)}
                  aria-label={`Show ${it.title}`}
                  aria-current={on}
                  className={`relative flex-none overflow-hidden rounded-[14px] sm:rounded-[18px] cursor-pointer transition-all duration-300 ${on
                      ? "size-16 sm:size-24 lg:size-[120px] ring-2 ring-white"
                      : "size-12 sm:size-[72px] lg:size-[96px] opacity-75 hover:opacity-100"
                    }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary already sizes these */}
                  <img src={it.thumb} alt={`${it.title} video thumbnail`} className="size-full object-cover" loading="lazy" />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Play/pause and sound, bottom-left */}
      <div className="absolute top-4 left-4 sm:top-auto sm:bottom-6 sm:left-6 flex gap-2">
        <button
          className={small}
          aria-label={playing ? "Pause video" : "Play video"}
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? (
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>
          )}
        </button>
        <button className={small} aria-label={muted ? "Turn sound on" : "Turn sound off"} onClick={() => setMuted((m) => !m)}>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" stroke="none" />
            {muted ? <path d="M17 9l5 5M22 9l-5 5" /> : <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
