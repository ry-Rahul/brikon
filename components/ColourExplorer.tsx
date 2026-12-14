"use client";
import { useEffect, useState } from "react";
import { families, type Shade } from "@/lib/data";
import { band, btn, h2, lead, note, pill, wrap } from "@/lib/ui";
import RoomArt from "./RoomArt";

export default function ColourExplorer() {
  const [fam, setFam] = useState(0);
  const [pick, setPick] = useState<Shade>(families[1].shades[0]);

  // "Colour of the year" cards send a shade here to try on the room.
  useEffect(() => {
    const onTry = (e: Event) => setPick((e as CustomEvent<Shade>).detail);
    window.addEventListener("brikon:try", onTry);
    return () => window.removeEventListener("brikon:try", onTry);
  }, []);

  function book() {
    window.dispatchEvent(new CustomEvent("brikon:shade", { detail: `${pick.name} (${pick.code})` }));
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className={`${band} bg-cream`} id="colours">
      <div className={wrap}>
        <h2 className={h2}>Try a colour on your walls</h2>
        <p className={lead}>Pick a shade and see it in a room before you paint. Like it? Book a painter with that shade in one tap.</p>
        <div className="grid grid-cols-1 gap-8 mt-7 items-start md:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
          <div className="rounded-[18px] overflow-hidden shadow-[0_20px_40px_rgb(0_0_0/.12)]">
            <RoomArt wall={pick.hex} label={`Room preview in ${pick.name}`} />
          </div>
          <div>
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Colour families">
              {families.map((f, i) => (
                <button key={f.name} aria-pressed={i === fam} onClick={() => setFam(i)} className={pill(i === fam)}>
                  {f.name}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 my-[18px]">
              {families[fam].shades.map((s) => {
                const on = s.code === pick.code;
                return (
                  <button
                    key={s.code}
                    aria-pressed={on}
                    onClick={() => setPick(s)}
                    className={`min-w-0 break-words rounded-xl overflow-hidden bg-white text-left cursor-pointer transition ${on ? "ring-[3px] ring-brand" : "ring-1 ring-line hover:ring-mute"}`}
                  >
                    <i className="block h-[70px]" style={{ background: s.hex }} />
                    <span className="block px-2.5 py-2 text-sm font-semibold leading-tight">
                      {s.name}
                      <small className="block text-mute font-normal text-[13px]">{s.code}</small>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-3.5 flex-wrap">
              <span className="w-11 h-11 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/.1)]" style={{ background: pick.hex }} />
              <div className="flex-1">
                <strong>{pick.name}</strong>
                <div className={note}>{pick.code} · {pick.hex.toUpperCase()}</div>
              </div>
              <button className={btn.primary} onClick={book}>Book with this shade</button>
            </div>
            <p className={`${note} mt-3.5`}>On-screen colours are a guide; check a physical shade card before you buy.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
