import Image from "next/image";
import Link from "next/link";
import { CATALOGUE, FAMILIES, type Family } from "@/lib/colours";
import { shadesOf } from "@/lib/colour-shades";
import { wrap } from "@/lib/ui";

// For the all-colours hero: one mid shade from each family
const FAMILIES_PREVIEW = FAMILIES.map((f) => shadesOf(f.slug)).map((s) => s[Math.floor(s.length / 2)]);

const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
};

/** Top banner: shade-card photo in the background, with breadcrumb and title on the left. */
export default function CatalogueHero({ family }: { family?: Family }) {
  const title = family ? `${family.name} Wall Paint Colours` : "Wall Paint Colours for Every Room";
  const text = family ? family.blurb : "Browse the full Brikon colour catalogue, from soft whites to deep, dramatic hues.";
  // Stripes of a few shades from the family, light to dark
  // Sorted light to dark so the stripes form a gradient
  const pool = family ? [...shadesOf(family.slug)].sort((a, b) => lum(b.hex) - lum(a.hex)) : FAMILIES_PREVIEW;
  const stripes = [0.1, 0.3, 0.5, 0.7, 0.9].map((p) => pool[Math.floor(p * (pool.length - 1))].hex);

  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Image
        src="/misc/colour-swatch-fan-in-hands.webp"
        alt="Hands holding a fan of paint colour swatches"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[70%_50%] lg:object-center"
      />
      {/* Darkens the left side so the text stays readable over the photo */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/10 lg:via-black/35 lg:to-transparent" />

      <div className={`${wrap} flex min-h-[300px] sm:min-h-[340px] lg:min-h-[420px] flex-col justify-center py-10 lg:py-14`}>
        <nav aria-label="Breadcrumb" className="text-[13px] text-white/75">
          <Link href="/" className="text-inherit no-underline hover:text-white">Home</Link>
          <span className="mx-1.5">/</span>
          {family ? (
            <>
              <Link href={CATALOGUE} className="text-inherit no-underline hover:text-white">Colour catalogue</Link>
              <span className="mx-1.5">/</span>
              <span className="text-white">{family.name}</span>
            </>
          ) : (
            <span className="text-white">Colour catalogue</span>
          )}
        </nav>
        <p className="mt-6 text-[12px] font-bold tracking-[.18em] text-gold">COLOUR IDEAS FOR YOUR HOME</p>
        <h1 className="mt-2 max-w-[16ch] text-[clamp(28px,3.4vw,46px)] font-semibold leading-tight">{title}</h1>
        <p className="mt-3 max-w-[46ch] text-[15px] sm:text-base text-white/85">{text}</p>
        <div className="mt-6 flex h-3 w-full max-w-[280px] overflow-hidden rounded-full ring-1 ring-white/30" aria-hidden>
          {stripes.map((c, i) => (
            <span key={i} className="flex-1" style={{ background: c }} />
          ))}
        </div>
      </div>
    </section>
  );
}
