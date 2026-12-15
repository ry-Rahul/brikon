"use client";
import { useState } from "react";
import { products } from "@/lib/data";
import { band, btn, card, h2, lead, note, pill, wrap } from "@/lib/ui";

function Tin({ color }: { color: string }) {
  return (
    <svg width="110" height="120" viewBox="0 0 110 120" aria-hidden>
      <ellipse cx="55" cy="112" rx="44" ry="6" fill="#000" opacity=".15" />
      <rect x="12" y="18" width="86" height="92" rx="6" fill="#e9e4dc" />
      <rect x="55" y="18" width="43" height="92" fill="#000" opacity=".06" />
      <rect x="12" y="40" width="86" height="48" fill={color} />
      <text x="55" y="62" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" style={{ fontFamily: "var(--font-instrument), sans-serif" }}>BRIKON</text>
      <text x="55" y="78" textAnchor="middle" fontSize="8" fill="#fff" opacity=".85" style={{ fontFamily: "var(--font-instrument), sans-serif" }}>PAINTS</text>
      <ellipse cx="55" cy="18" rx="43" ry="8" fill="#d6d0c6" stroke="#bdb6aa" strokeWidth="2" />
      <path d="M22 16 Q55 -6 88 16" fill="none" stroke="#888" strokeWidth="2.5" />
    </svg>
  );
}

export default function Products() {
  const cats = Object.keys(products);
  const [cat, setCat] = useState(cats[0]);
  return (
    <section className={band} id="products">
      <div className={wrap}>
        <h2 className={h2}>Paints for every surface</h2>
        <p className={lead}>From luxury washable finishes to budget emulsions, every Brikon range is made for Indian weather.</p>
        <div className="flex gap-2 overflow-x-auto pb-1 mt-5" role="group" aria-label="Product categories">
          {cats.map((c) => (
            <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)} className={pill(c === cat)}>{c}</button>
          ))}
        </div>
        <div className="grid gap-5 mt-6 grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))]">
          {products[cat].map((p) => (
            <article key={p.name} className={`${card} p-[22px] grid grid-rows-[auto_auto_1fr_auto] gap-2.5`}>
              <div className="grid place-items-center bg-cream rounded-xl p-3.5"><Tin color={p.color} /></div>
              <div>
                <span className="inline-block text-[13px] font-bold px-2.5 py-0.5 rounded-full bg-cream text-gold mb-1.5">{p.tier}</span>
                <h3 className="text-[19px] font-semibold mb-0.5">{p.name}</h3>
                <span className={note}>{p.finish} finish</span>
              </div>
              <ul className="list-disc pl-[18px] text-mute text-[15px]">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="flex justify-between items-center gap-2.5 pt-3 border-t border-line">
                <span><b className="text-[22px] font-bold">₹{p.price}</b><span className={note}> / litre</span></span>
                <a className={`${btn.ghost} !min-h-10 !px-4 !text-sm`} href="#stores">Find in store</a>
              </div>
            </article>
          ))}
        </div>
        <p className={`${note} mt-4`}>Product names and prices are sample content.</p>
      </div>
    </section>
  );
}
