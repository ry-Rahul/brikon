import Image from "next/image";
import Link from "next/link";

// Full-width promo banner for the painting quotation tool. The heading, text and "Calculate now"
// button are part of the image, so the whole banner is one link.
export default function PaintingCalculator() {
  return (
    <section className="py-0 my-0" id="quotation">
      <Link
        href="/resources/tools/paint-quotation"
        aria-label="Painting Quotation Calculator: get a tailored painting estimate in minutes. Calculate now"
        className="group relative block w-full overflow-hidden bg-[#4f8a76] aspect-[3/2] sm:aspect-[2992/816]"
      >
        <Image
          src="/misc/paint-quotation-calculator-banner.webp"
          alt="Painting Quotation Calculator banner: get a painting cost estimate in minutes, with a Calculate now button"
          fill
          sizes="(max-width: 640px) 260vw, 100vw"
          // Phones: crop to the text and button on the right so they stay readable
          className="object-cover object-[93%_50%] sm:object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      </Link>
    </section>
  );
}
