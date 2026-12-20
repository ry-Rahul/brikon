"use client";
import { useState } from "react";
import { stores } from "@/lib/data";
import { band, card, h2, input, label, lead, note, wrap } from "@/lib/ui";

export default function StoreLocator() {
  const [q, setQ] = useState("");
  const t = q.trim().toLowerCase();
  const list = t ? stores.filter((s) => [s.name, s.city, s.pin, s.addr].join(" ").toLowerCase().includes(t)) : stores;
  return (
    <section className={`${band} bg-cream`} id="stores">
      <div className={wrap}>
        <h2 className={h2}>Find a Brikon store</h2>
        <p className={lead}>See shade cards, get colour advice and buy Brikon Home Painting near you.</p>
        <div className="flex flex-wrap gap-3 items-end mt-5">
          <label className={`${label} flex-[1_1_260px]`}>
            City or pincode
            <input id="s-q" className={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Pune or 560038" />
          </label>
        </div>
        <div className="grid gap-4 mt-5 grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]">
          {list.map((s) => (
            <div key={s.name} className={`${card} p-[18px]`}>
              <h3 className="text-[17px] font-semibold mb-1">{s.name}</h3>
              <p className="text-mute text-[15px]">{s.addr}, {s.city} {s.pin}</p>
            </div>
          ))}
          {!list.length && <p>No store found for “{q}”. Call us and we will point you to the nearest dealer.</p>}
        </div>
        <p className={`${note} mt-4`}>Store addresses are sample content.</p>
      </div>
    </section>
  );
}
