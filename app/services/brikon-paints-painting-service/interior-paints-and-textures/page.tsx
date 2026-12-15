import type { Metadata } from "next";
import PaintingServicePage from "@/components/painting/PaintingServicePage";
import { INTERIOR_CONTENT, INTERIOR_FAQS } from "@/components/painting/interior";

export const metadata: Metadata = {
  title: "Interior Wall Painting Services | Paints & Textures | Brikon Paints",
  description:
    "Professional interior wall painting with Brikon Paints: free site inspection and colour consultation, trained painters, masking and cleanup included. Choose Classic, Gold or Platinum.",
};

export default function InteriorPaintingPage() {
  return (
    <PaintingServicePage
      s={{
        hero: {
          id: "v1797313451/interiorPaints.webp",
          width: 3264,
          height: 1360,
          alt: "Living room with a freshly painted terracotta wall: professional interior wall painting by Brikon Paints",
        },
        h1: "Professional Interior Wall Painting by Brikon Paints",
        beforeAfter: {
          src: "/services/before-after.webp",
          width: 440,
          height: 450,
          alt: "The same room before painting, with peeling walls, and after, with fresh cream and navy blue walls",
        },
        idPrefix: "ip",
        contentLabel: "About Brikon interior painting services",
        content: INTERIOR_CONTENT,
        faqTitle: "Frequently Asked Questions on Interior Painting Service",
        faqs: INTERIOR_FAQS,
      }}
    />
  );
}
