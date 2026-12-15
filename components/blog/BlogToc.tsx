"use client";
import { useState } from "react";

/** "Table of contents" box with a Hide / Show button. */
export default function BlogToc({ items }: { items: { id: string; heading: string }[] }) {
  const [open, setOpen] = useState(true);
  return (
    <nav aria-label="Table of contents" className="rounded-2xl bg-cream px-6 py-5 sm:px-8 sm:py-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[15px] font-semibold uppercase tracking-[0.08em] text-ink">Table of contents</p>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="toc-list"
          className="cursor-pointer text-[14px] font-bold uppercase tracking-wide text-brand underline underline-offset-4"
        >
          {open ? "Hide" : "Show"}
        </button>
      </div>
      {open && (
        <ol id="toc-list" className="mt-4 grid gap-2.5">
          {items.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} className="text-[16px] text-[#3d4148] no-underline hover:text-brand hover:underline">
                {t.heading}
              </a>
            </li>
          ))}
        </ol>
      )}
    </nav>
  );
}
