"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { openLeadForm } from "@/lib/lead";
import { problemImage, type Spot } from "./problems";

/**
 * Panel that slides in from the right with an area's common problems (tabs, picture,
 * causes, impact) and our recommended system. Pictures load only when the panel opens.
 */
export default function ProblemDrawer({ spot, open, onClose }: { spot: Spot | null; open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState(0);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // New area: back to the first problem
  useEffect(() => setTab(0), [spot?.id, spot?.title]);

  // While open: Esc closes, page behind does not scroll, focus goes to the close button
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const p = spot?.problems[tab];

  return (
    <div className={`fixed inset-0 z-[45] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      {/* Dark backdrop */}
      <div onClick={onClose} className={`absolute inset-0 bg-black/55 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col bg-white shadow-[-20px_0_60px_rgb(0_0_0/.25)] transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {spot && p && (
          <>
            <header className="flex items-center justify-between bg-[#070d1f] px-6 py-5 text-white">
              <h2 id="drawer-title" className="font-sans text-[22px] sm:text-[24px] font-semibold">{spot.title}</h2>
              <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close" className="grid size-10 place-items-center rounded-full cursor-pointer hover:bg-white/10">
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
              <h3 className="border-l-4 border-[#e0452b] pl-3 text-[17px] font-semibold">Common Problems &amp; Solutions</h3>

              {/* Problem tabs */}
              <div role="tablist" aria-label="Problems" className="mt-4 flex gap-1 overflow-x-auto border-b border-line [scrollbar-width:none]">
                {spot.problems.map((x, i) => (
                  <button
                    key={x.name}
                    role="tab"
                    aria-selected={i === tab}
                    onClick={() => setTab(i)}
                    className={`-mb-px flex-none rounded-t-lg border px-4 py-2.5 text-[15px] font-semibold cursor-pointer transition ${
                      i === tab ? "border-line border-b-white bg-white text-[#e0452b]" : "border-transparent text-mute hover:text-ink"
                    }`}
                  >
                    {x.name}
                  </button>
                ))}
              </div>

              <div role="tabpanel" className="rounded-b-xl border border-t-0 border-line p-4">
                <div className="relative aspect-[8/5] overflow-hidden rounded-xl bg-cream">
                  <Image
                    key={p.img}
                    src={problemImage(p.img)}
                    alt={`${p.name}: ${spot.title.toLowerCase()} problem`}
                    fill
                    loading="lazy"
                    sizes="(min-width: 600px) 500px, 92vw"
                    className="object-cover animate-fade-in"
                  />
                </div>
                <p className="mt-4 text-[16px] leading-relaxed">{p.text}</p>
                <div className="mt-4 flex gap-3 rounded-lg bg-[#eef4fb] p-3.5 text-[14px] leading-relaxed">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden className="mt-0.5 flex-none text-[#2f6db0]" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="6.5" />
                    <path d="M16 16l4.5 4.5" strokeLinecap="round" />
                  </svg>
                  <p><strong className="text-[#2f6db0]">Possible causes:</strong> {p.causes}</p>
                </div>
                <div className="mt-3 flex gap-3 rounded-lg bg-[#fdf0ec] p-3.5 text-[14px] leading-relaxed">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden className="mt-0.5 flex-none text-[#e0452b]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                    <path d="M12 3l10 18H2z" />
                    <path d="M12 10v5M12 18h.01" strokeLinecap="round" />
                  </svg>
                  <p><strong className="text-[#e0452b]">Impact:</strong> {p.impact}</p>
                </div>
              </div>

              <h3 className="mt-8 border-l-4 border-[#2f6db0] pl-3 text-[20px] font-semibold">Our Recommended System</h3>
              <ol className="mt-4 grid gap-3">
                {spot.system.map((s, i) => (
                  <li key={s.step} className="flex gap-3.5 rounded-xl border border-line p-4">
                    <span className="grid size-8 flex-none place-items-center rounded-full bg-[#070d1f] text-[14px] font-bold text-white">{i + 1}</span>
                    <div>
                      <p className="text-[15px] font-semibold">{s.step}</p>
                      <p className="text-[14px] text-mute">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <footer className="flex justify-end border-t border-line bg-white px-5 py-4 sm:px-7">
              <button
                type="button"
                onClick={openLeadForm}
                className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#f2b53c] px-7 text-[16px] font-semibold text-ink cursor-pointer transition hover:brightness-105"
              >
                Schedule Free Inspection
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                  <rect x="3.5" y="5" width="17" height="15" rx="2" />
                  <path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4" strokeLinecap="round" />
                </svg>
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
