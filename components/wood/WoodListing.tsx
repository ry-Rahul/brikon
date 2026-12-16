"use client";
import Image from "next/image";
import { useState } from "react";
import { openLeadForm } from "@/lib/lead";
import { CATEGORIES, PRODUCTS, RANGES, SHEENS, type Category, type Product } from "@/components/wood/finishes";

type Filters = { range: string[]; sheen: string[]; category: string[] };

const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

// An empty group means "any", so unticking everything in a group shows all products for it.
const matches = (p: Product, f: Filters) =>
  (!f.range.length || (p.range && f.range.includes(p.range))) &&
  (!f.sheen.length || (p.sheen && f.sheen.includes(p.sheen))) &&
  (!f.category.length || f.category.includes(p.category));

const inr = (n: number) => n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function Group({ title, options, picked, onToggle }: { title: string; options: readonly string[]; picked: string[]; onToggle: (v: string) => void }) {
  const [open, setOpen] = useState(true);
  return (
    <fieldset className="border-b border-line py-5 last:border-b-0">
      <legend className="contents">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex w-full cursor-pointer items-center justify-between text-[15px] font-semibold tracking-[.08em] text-ink uppercase"
        >
          {title}
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden className={`transition ${open ? "" : "rotate-180"}`}>
            <path d="M6 15l6-6 6 6" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </legend>
      {open && (
        <ul className="mt-4 grid gap-3.5">
          {options.map((o) => (
            <li key={o}>
              <label className="flex cursor-pointer items-center gap-3 text-[16px] text-ink">
                <input type="checkbox" checked={picked.includes(o)} onChange={() => onToggle(o)} className="size-5 cursor-pointer accent-[#5a3320]" />
                {o}
              </label>
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  );
}

function ProductCard({ p }: { p: Product }) {
  return (
    <li className="grid gap-6 rounded-[16px] border border-line bg-white p-6 sm:grid-cols-[minmax(0,180px)_1fr] sm:p-8">
      <div className="grid place-items-center">
        <Image src={p.tin} alt={`${p.name} tin`} sizes="180px" className={`h-[170px] w-auto object-contain ${p.whiteBg ? "mix-blend-multiply" : "drop-shadow-[0_12px_18px_rgb(0_0_0/.18)]"}`} />
      </div>
      <div>
        <h3 className="text-[clamp(18px,1.4vw,21px)] font-normal leading-snug text-ink">{p.name}</h3>
        <p className="mt-2 flex flex-wrap gap-2 text-[11px] font-medium tracking-[.06em] text-[#8a4b2a] uppercase">
          {[p.category === "Clear" ? "Clear" : "Coloured", p.sheen, p.range].filter(Boolean).map((t) => (
            <span key={t} className="rounded-full bg-[#f6ece4] px-2.5 py-1">{t}</span>
          ))}
        </p>
        <p className="mt-3 text-[14.5px] font-light leading-relaxed text-[#3b3f45]">{p.text}</p>
        <p className="mt-4 text-[14px] font-medium text-ink">Key features</p>
        <ul className="mt-1.5 grid gap-1 text-[14px] font-light text-[#3b3f45]">
          {p.features.map((f) => (
            <li key={f}>- {f}</li>
          ))}
        </ul>
        {p.mrp ? (
          <p className="mt-5">
            <span className="text-[18px] font-medium text-ink">MRP ₹ {inr(p.mrp)}</span>
            <span className="block text-[13px] text-mute">
              (Inclusive of all taxes) per L<span className="text-red-600">*</span>
            </span>
          </p>
        ) : (
          <p className="mt-5 text-[16px] font-medium text-ink">Price on request</p>
        )}
        <button
          type="button"
          onClick={openLeadForm}
          className="mt-5 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-[6px] border-[1.5px] border-[#5a3320] px-6 text-[13.5px] font-medium tracking-[.08em] text-[#5a3320] uppercase transition hover:bg-[#5a3320] hover:text-white"
        >
          Get a free quote
        </button>
      </div>
    </li>
  );
}

/** Filter sidebar + product cards. `category` (and `range`, if given) are pre-ticked to match the card the visitor clicked. */
export default function WoodListing({ category, range }: { category: Category; range?: string }) {
  const [f, setF] = useState<Filters>({ range: range ? [range] : [], sheen: [], category: [category] });
  const shown = PRODUCTS.filter((p) => matches(p, f));
  const picked = f.range.length + f.sheen.length + f.category.length;
  const set = (k: keyof Filters) => (v: string) => setF((x) => ({ ...x, [k]: toggle(x[k], v) }));

  const filters = (
    <>
      <Group title="Range" options={RANGES} picked={f.range} onToggle={set("range")} />
      <Group title="Finish" options={SHEENS} picked={f.sheen} onToggle={set("sheen")} />
      <Group title="Category" options={CATEGORIES} picked={f.category} onToggle={set("category")} />
    </>
  );

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">
      {/* Desktop: sidebar. Phones: a collapsible "Filters" panel above the products. */}
      <aside aria-label="Filter finishes" className="hidden self-start rounded-[16px] bg-white px-6 py-2 lg:sticky lg:top-[120px] lg:block">
        {filters}
      </aside>
      <details className="rounded-[16px] bg-white px-5 lg:hidden">
        <summary className="flex min-h-[52px] cursor-pointer items-center justify-between font-semibold text-ink">
          Filters{picked ? ` (${picked})` : ""}
          <span aria-hidden className="text-mute">▾</span>
        </summary>
        <div className="pb-2">{filters}</div>
      </details>

      <div>
        <p className="mb-5 text-[14px] text-mute">
          <span className="text-red-600">*</span>Price per litre is for the largest pack size and may vary by shade and finish. Your quote from Brikon includes
          material and labour.
        </p>
        {shown.length ? (
          <ul aria-live="polite" className="grid gap-6 xl:grid-cols-2">
            {shown.map((p) => (
              <ProductCard key={p.name} p={p} />
            ))}
          </ul>
        ) : (
          <div className="rounded-[16px] bg-white p-8 text-center">
            <p className="text-[18px] font-semibold text-ink">
              {f.range.length ? `Ask us about ${f.range.join(" / ")} finishes` : "No finishes match these filters."}
            </p>
            <p className="mx-auto mt-2 max-w-[48ch] text-mute">
              Our expert brings samples to your free site visit and recommends the right product for your wood.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={openLeadForm}
                className="inline-flex min-h-[48px] cursor-pointer items-center rounded-full bg-[#5a3320] px-6 font-semibold text-white transition hover:bg-[#3f2013]"
              >
                Book a free site visit
              </button>
              <button type="button" onClick={() => setF({ range: [], sheen: [], category: [] })} className="cursor-pointer px-3 font-semibold text-brand underline">
                See all finishes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
