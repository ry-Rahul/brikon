"use client";
import Image from "next/image";
import Link from "next/link";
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
  { label: "Interior painting", hint: "Living rooms, bedrooms, kitchens", img: "/services/interior-painting.webp", href: "/services/brikon-paints-painting-service/interior-paints-and-textures", pick: { service: "Interior painting", home: "2 BHK" } },
  { label: "Exterior painting", hint: "Inside and out, end to end", img: "/services/exterior-painting.webp", href: "/services/brikon-paints-painting-service/exterior-paints-and-textures", pick: { service: "Exterior painting", home: "Villa / Bungalow" } },
  { label: "waterproofing services", hint: "Society and tower exteriors", img: "/services/waterproofing-services.webp", href: "/services/waterproofing-solutions", pick: { service: "Exterior painting", home: "High-rise apartment" } },
  { label: "wood solutions", hint: "Offices, shops and showrooms", img: "/services/wood-solutions.webp", href: "/services/wood-solutions", pick: { service: "Interior painting", home: "Office / Commercial" } },
];

export default function BookOurService() {
  function book(pick: { service: string; home: string }) {
    window.dispatchEvent(new CustomEvent("brikon:pick", { detail: pick }));
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  return (
    <section className={`${band} pb-0 pt-0 mt-4`} id="book-service">
      <div className={wrap}>
        <h2 className="text-left font-semibold text-[clamp(34px,4.6vw,56px)] ">
          Our Service
        </h2>
        <p className="font-semibold mb-4">Professional painting with personalised colour guidance & supervision.</p>
       
{/* Responsive horizontal service cards */}
<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 xl:grid-cols-4 sm:gap-5 sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0">

  {cards.map((c) => (
    c.href ? (
    // Has its own page: opens it (no full page reload)
    <Link key={c.label} href={c.href} aria-label={`${c.label}: see the service page`} className="group relative flex-none basis-[78%] snap-start sm:basis-auto aspect-[7/10] overflow-hidden rounded-[22px] bg-sky cursor-pointer text-left no-underline">
      {/* Full-card background image */}
      <Image
        src={c.img}
        alt={c.label}
        fill
        sizes="(max-width: 640px) 80vw, (max-width: 1280px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Subtle bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

    {/* Floating white label */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 rounded-[14px] bg-white px-4 py-3.5 shadow-lg transition-transform duration-300 group-hover:-translate-y-1">

        {/* Card title */}
        <h3 className="min-w-0 truncate whitespace-nowrap text-[clamp(16px,1.35vw,21px)] leading-tight font-normal text-[#222]">
          {c.label}
        </h3>

        {/* Arrow icon */}
        <span className="shrink-0 text-[#222] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 17L17 7M7 7h10v10"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Link>
    ) : (
    <button
      key={c.label}
      onClick={() => book(c.pick)}
      aria-label={`Book ${c.label}: ${c.pick.service}, ${c.pick.home}`}
      className="group relative flex-none basis-[78%] snap-start sm:basis-auto aspect-[7/10] overflow-hidden rounded-[22px] bg-sky cursor-pointer text-left"
    >
      {/* Full-card background image */}
      <Image
        src={c.img}
        alt={c.label}
        fill
        sizes="(max-width: 640px) 80vw, (max-width: 1280px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Subtle bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

    {/* Floating white label */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 rounded-[14px] bg-white px-4 py-3.5 shadow-lg transition-transform duration-300 group-hover:-translate-y-1">

        {/* Card title */}
        <h3 className="min-w-0 truncate whitespace-nowrap text-[clamp(16px,1.35vw,21px)] leading-tight font-normal text-[#222]">
          {c.label}
        </h3>

        {/* Arrow icon */}
        <span className="shrink-0 text-[#222] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 17L17 7M7 7h10v10"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </button>
    )
  ))}

</div>

      </div>
    </section>
  );
}
