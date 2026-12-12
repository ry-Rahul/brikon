"use client";
import Image from "next/image";
import { band, wrap } from "@/lib/ui";

// Drawn placeholders for categories without a photo yet. Swap for real photos
// by giving the card an `img` path in public/ instead of `art`.
function VillaArt() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="vSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb8e6" /><stop offset="1" stopColor="#e4f1fb" /></linearGradient>
        <linearGradient id="vPool" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5ab4d6" /><stop offset="1" stopColor="#2b7fa8" /></linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#vSky)" />
      <ellipse cx="200" cy="330" rx="420" ry="60" fill="#9cc79a" opacity=".6" />
      {/* house */}
      <rect x="170" y="200" width="460" height="170" fill="#fbf8f2" />
      <rect x="400" y="200" width="230" height="170" fill="#000" opacity=".05" />
      <path d="M150 205 L290 140 L430 205Z" fill="#c8603f" />
      <path d="M400 205 L515 120 L650 205Z" fill="#b5532f" />
      <rect x="300" y="150" width="200" height="60" fill="#f4efe6" />
      <path d="M290 152 L400 110 L510 152Z" fill="#c8603f" />
      {[200, 260, 330, 400, 470, 540].map((x) => (
        <path key={x} d={`M${x} 370 V300 a25 25 0 0 1 50 0 V370`} fill="#9cc6ec" stroke="#fff" strokeWidth="6" />
      ))}
      {[320, 380, 440].map((x) => <rect key={x} x={x} y="165" width="34" height="36" rx="3" fill="#9cc6ec" stroke="#fff" strokeWidth="4" />)}
      <rect x="170" y="292" width="460" height="8" fill="#e6ddd0" />
      {/* palms */}
      {[[110, 1], [700, -1]].map(([x, d]) => (
        <g key={x}>
          <path d={`M${x} 390 Q${x + 8 * d} 260 ${x - 4 * d} 170`} stroke="#7a5a3a" strokeWidth="10" fill="none" />
          {[-60, -25, 15, 50, 90].map((a) => (
            <path key={a} d={`M${x - 4 * d} 170 q${50 * Math.cos((a * Math.PI) / 180)} ${-30 + 50 * Math.sin((a * Math.PI) / 180)} ${95 * Math.cos((a * Math.PI) / 180)} ${30 + 60 * Math.sin((a * Math.PI) / 180)}`} stroke="#3d6b4a" strokeWidth="14" fill="none" strokeLinecap="round" />
          ))}
        </g>
      ))}
      {/* lawn + pool */}
      <rect y="370" width="800" height="130" fill="#7fae6e" />
      <rect y="370" width="800" height="14" fill="#e9e1d4" />
      <path d="M150 410 H660 L700 480 H110Z" fill="url(#vPool)" />
      <path d="M200 430 H420 M300 455 H600" stroke="#fff" strokeWidth="3" opacity=".5" strokeLinecap="round" />
    </svg>
  );
}

function TowerArt() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="tSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f86c8" /><stop offset="1" stopColor="#a9d0ef" /></linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#tSky)" />
      <path d="M0 120 Q200 60 420 110 T800 70" stroke="#fff" strokeWidth="40" opacity=".25" fill="none" strokeLinecap="round" />
      {/* back towers */}
      <rect x="90" y="230" width="130" height="270" fill="#c9d9e6" />
      <rect x="580" y="210" width="150" height="290" fill="#c9d9e6" />
      {/* main tower */}
      <path d="M330 90 L400 40 L470 90Z" fill="#8a3b2e" />
      <rect x="310" y="90" width="180" height="410" fill="#efe4d6" />
      <rect x="400" y="90" width="90" height="410" fill="#000" opacity=".07" />
      {Array.from({ length: 13 }, (_, r) => (
        <g key={r}>
          {[325, 365, 415, 455].map((x) => (
            <rect key={x} x={x} y={110 + r * 30} width="22" height="18" fill={r % 3 === 0 ? "#9cc6ec" : "#6f9fca"} />
          ))}
          <rect x="310" y={130 + r * 30} width="180" height="4" fill="#b5532f" opacity=".7" />
        </g>
      ))}
      <rect x="0" y="470" width="800" height="30" fill="#5c8a3c" />
      {[60, 260, 540, 760].map((x) => <circle key={x} cx={x} cy="465" r="38" fill="#3d6b4a" />)}
    </svg>
  );
}

const cards = [
  { label: "Interior spaces", hint: "Living rooms, bedrooms, kitchens", img: "/hero/4.webp", pick: { service: "Interior painting", home: "2 BHK" } },
  { label: "Villas / Bungalows", hint: "Inside and out, end to end", art: <VillaArt />, pick: { service: "Exterior painting", home: "Villa / Bungalow" } },
  { label: "High-rise apartments", hint: "Society and tower exteriors", art: <TowerArt />, pick: { service: "Exterior painting", home: "High-rise apartment" } },
  { label: "Commercial spaces", hint: "Offices, shops and showrooms", img: "/hero/1.webp", pick: { service: "Interior painting", home: "Office / Commercial" } },
];

export default function BookOurService() {
  function book(pick: { service: string; home: string }) {
    window.dispatchEvent(new CustomEvent("brikon:pick", { detail: pick }));
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  return (
    <section className={`${band} pb-0`} id="book-service">
      <div className={wrap}>
        <h2 className="text-center font-normal text-[clamp(34px,4.6vw,56px)] mb-[clamp(28px,4vw,56px)]">
          Book <b className="font-bold text-navy">Our Service</b>
        </h2>
        <div className="grid gap-[clamp(16px,2.4vw,36px)] sm:grid-cols-2">
          {cards.map((c) => (
            <button
              key={c.label}
              onClick={() => book(c.pick)}
              aria-label={`Book ${c.label}`}
              className="group relative block aspect-[16/10] rounded-[28px] overflow-hidden bg-sky cursor-pointer shadow-[0_16px_40px_rgb(20_47_82/.12)]"
            >
              <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-105 [&>svg]:w-full [&>svg]:h-full">
                {c.img ? <Image src={c.img} alt="" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" /> : c.art}
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgb(10_22_38/.78))]" />
              <span className="absolute z-[1] inset-x-0 bottom-[clamp(18px,3vw,40px)] text-center text-white font-semibold uppercase tracking-[.02em] text-[clamp(20px,2.4vw,30px)]">
                {c.label}
                <small className="block text-[15px] font-normal normal-case tracking-normal opacity-0 translate-y-1.5 transition duration-300 group-hover:opacity-90 group-hover:translate-y-0 group-focus-visible:opacity-90 group-focus-visible:translate-y-0">
                  {c.hint} · Book a visit
                </small>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
