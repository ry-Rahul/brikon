import Image from "next/image";
import Link from "next/link";
import { wrap } from "@/lib/ui";
import cardGuide from "@/public/wood/card-guide.webp";
import cardPalette from "@/public/wood/card-palette.webp";

const Arrow = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
    <path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GUIDES = [
  {
    href: "/blogs/pu-vs-melamine-wood-finish",
    img: cardGuide,
    alt: "Living room with a carved wood sculpture, wood wall art and a teak armchair",
    big: "Wood",
    small: "Finish Guide",
    text: "PU or melamine? Gloss or matt? Read our simple guide to picking the right finish for every piece of wood in your home.",
  },
  {
    href: "/colour-catalogue/brown-wall-colours",
    img: cardPalette,
    alt: "A fan of wood stain swatches from light oak to deep walnut",
    big: "Wood Tone",
    small: "Palette",
    text: "From pale oak to rich walnut and modern greens and blues, browse warm wood-friendly shades and find the tone you love.",
  },
];

// Sections far down the page skip rendering work until they are scrolled near.
const lazySection = "[content-visibility:auto] [contain-intrinsic-size:auto_900px]";

/** "Wood Finish Guide" and "Wood Tone Palette" cards, used on the wood solutions page and its finish pages. */
export default function WoodGuides() {
  return (
    <section aria-label="Wood finish guides" className={`bg-white pb-[clamp(40px,5vw,72px)] ${lazySection}`}>
      <ul className={`${wrap} grid gap-8 md:grid-cols-2`}>
        {GUIDES.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className="group block text-ink no-underline">
              <div className="relative aspect-[1070/856] overflow-hidden rounded-[20px] bg-[#2a150c]">
                <Image src={g.img} alt={g.alt} placeholder="blur" sizes="(min-width: 768px) 50vw, 100vw" className="size-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <p className="absolute bottom-[8%] left-[6%] leading-[.95] text-white [text-shadow:0_2px_16px_rgb(0_0_0/.35)]">
                  <span className="block font-display text-[clamp(40px,6vw,88px)] font-extrabold tracking-tight">{g.big}</span>
                  <span className="block text-[clamp(34px,5vw,74px)] font-normal tracking-tight">{g.small}</span>
                </p>
              </div>
              <p className="mt-5 text-[clamp(17px,1.5vw,21px)] leading-relaxed text-[#3b3f45]">{g.text}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-[16px] font-semibold text-brand group-hover:underline">
                Explore <Arrow size={18} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
