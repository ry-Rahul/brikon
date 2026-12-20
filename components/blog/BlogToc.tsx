"use client";
import { useEffect, useState } from "react";

type Item = { id: string; heading: string };

/** Id of the section currently at the top of the screen */
function useActive(items: Item[]) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  useEffect(() => {
    const els = items.map((t) => document.getElementById(t.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const onScroll = () => {
      let current = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top < 140) current = el.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);
  return active;
}

/** Collapsible "Table of contents" box, for small screens. */
export default function BlogToc({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label="Table of contents" className="rounded-2xl border border-line bg-cream-2">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="toc-list"
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="text-[14px] font-bold uppercase tracking-[0.1em] text-ink">In this article</span>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden className={`text-brand transition ${open ? "rotate-180" : ""}`}>
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <ol id="toc-list" className="grid gap-1 border-t border-line px-5 py-4">
          {items.map((t, i) => (
            <li key={t.id}>
              <a href={`#${t.id}`} onClick={() => setOpen(false)} className="flex gap-3 rounded-lg py-1.5 text-[15px] text-[#3d4148] no-underline hover:text-brand">
                <span className="w-5 flex-none text-right font-semibold tabular-nums text-mute">{i + 1}</span>
                {t.heading}
              </a>
            </li>
          ))}
        </ol>
      )}
    </nav>
  );
}

/** Sticky table of contents for the side column, with the current section highlighted. */
export function BlogTocRail({ items }: { items: Item[] }) {
  const active = useActive(items);
  return (
    <nav aria-label="Table of contents">
      <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-mute">In this article</p>
      <ol className="grid border-l-2 border-line">
        {items.map((t) => {
          const on = t.id === active;
          return (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-[2px] block border-l-2 py-1.5 pl-4 text-[14px] leading-snug no-underline transition ${
                  on ? "border-brand font-semibold text-brand" : "border-transparent text-mute hover:border-mute hover:text-ink"
                }`}
              >
                {t.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
