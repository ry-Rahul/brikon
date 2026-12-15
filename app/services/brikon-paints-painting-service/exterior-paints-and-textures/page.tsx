import type { Metadata } from "next";
import PaintingServicePage from "@/components/painting/PaintingServicePage";
import { EXTERIOR_CONTENT, EXTERIOR_FAQS } from "@/components/painting/exterior";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Exterior House Painting Services in Noida & NCR | Brikon Paints",
  "Weatherproof exterior wall painting and textures for homes in Noida & NCR. Crack filling, damp-proof primers and long-life exterior paints, with a free site inspection and cleanup.",
  "/services/brikon-paints-painting-service/exterior-paints-and-textures"
);

export default function ExteriorPaintingPage() {
  return (
    <PaintingServicePage
      s={{
        hero: {
          id: "v1797315777/b_remove_this_beautifu.webp",
          width: 1575,
          height: 656,
          alt: "Freshly painted two-storey house: protect your home exteriors with Brikon Paints",
        },
        h1: "Exterior Wall Painting Services by Brikon Paints",
        beforeAfter: {
          src: "/services/exteriorBeforeAfter.webp",
          width: 1312,
          height: 1364,
          alt: "The same house before painting, with peeling walls, and after, with fresh cream and red exterior paint",
        },
        idPrefix: "ep",
        contentLabel: "About Brikon exterior painting services",
        content: EXTERIOR_CONTENT,
        faqTitle: "Frequently Asked Questions on Exterior Painting Service",
        faqs: EXTERIOR_FAQS,
      }}
    />
  );
}
