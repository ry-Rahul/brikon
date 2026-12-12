"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

// Background slideshow for the hero. Add photos to public/hero and list them here.
// The banner is sized to 2000×833 (about 2.4:1); use images of that shape so nothing is cropped.
const slides = [
  { src: "/hero/4.webp", alt: "Warm minimal living room with cream walls" },
  { src: "/hero/3.webp", alt: "Lounge with a charcoal feature wall" },
  { src: "/hero/1.webp", alt: "Bright modern office interior" },
  { src: "/hero/2.webp", alt: "Industrial style workspace" },
];

const ease = "ease-[cubic-bezier(.4,0,.2,1)] duration-[400ms]";

export default function HeroCarousel() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [i]); // restarting on change gives a full 5s after a manual pick

  return (
    <>
      <div className="absolute inset-0" aria-hidden>
        {slides.map((s, n) => (
          <Image
            key={s.src}
            src={s.src}
            alt={s.alt}
            fill
            sizes="100vw"
            priority={n === 0}
            className={`object-cover transition-opacity duration-[1200ms] ease-in-out ${n === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>

      <div
        role="group"
        aria-label="Background photos"
        className="absolute z-[3] left-1/2 -translate-x-1/2 bottom-[22px] flex items-center gap-0.5 bg-white rounded-full px-3 py-0.5 shadow-[0_10px_30px_rgb(0_0_0/.18)]"
      >
        {slides.map((s, n) => (
          <button
            key={s.src}
            aria-label={`Show photo ${n + 1}`}
            aria-current={n === i}
            onClick={() => setI(n)}
            className={`group h-8 grid place-items-center cursor-pointer transition-[width] ${ease} ${n === i ? "w-10" : "w-5"}`}
          >
            <span
              className={`block h-2.5 rounded-full transition-all ${ease} ${
                n === i ? "w-[30px] bg-[#4a4a50]" : "w-2.5 bg-[#c9c9cc] group-hover:bg-[#9a9aa0]"
              }`}
            />
          </button>
        ))}
      </div>
    </>
  );
}
