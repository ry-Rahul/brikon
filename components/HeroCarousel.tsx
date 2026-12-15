"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

// Background slideshow for the hero. Add photos to public/hero and list them here.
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

<div className="absolute inset-0 border border-red" aria-hidden>
  {slides.map((s, n) => (
    <Image
      key={s.src}
      src={s.src}
      alt={s.alt}
      fill
      priority={n === 0}
      className={`object-contain [transition:opacity_1.2s_ease-in-out,transform_6.5s_ease-out] ${
        n === i ? "opacity-100 scale-100" : "opacity-0 scale-100"
      }`}
    />
  ))}
</div>

      <div
        role="group"
        aria-label="Background photos"
        className="absolute z-[3] left-1/2 -translate-x-1/2 bottom-3 sm:bottom-[22px] flex items-center gap-0 sm:gap-0.5 bg-white rounded-full px-1.5 sm:px-3 py-0 sm:py-0.5 shadow-[0_10px_30px_rgb(0_0_0/.18)]"
      >
        {slides.map((s, n) => (
          <button
            key={s.src}
            aria-label={`Show photo ${n + 1}`}
            aria-current={n === i}
            onClick={() => setI(n)}
            className={`group h-4 sm:h-6 grid place-items-center cursor-pointer transition-[width] ${ease} ${n === i ? "w-6 sm:w-10" : "w-3 sm:w-5"}`}
          >
            <span
              className={`block h-1.5 sm:h-2.5 rounded-full transition-all ${ease} ${
                n === i ? "w-4 sm:w-[30px] bg-[#4a4a50]" : "w-1.5 sm:w-2.5 bg-[#c9c9cc] group-hover:bg-[#9a9aa0]"
              }`}
            />
          </button>
        ))}
      </div>
    </>
  );
}
