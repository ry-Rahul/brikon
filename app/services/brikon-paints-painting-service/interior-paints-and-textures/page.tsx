import type { Metadata } from "next";
import PaintingServicePage from "@/components/painting/PaintingServicePage";
import { INTERIOR_CONTENT, INTERIOR_FAQS } from "@/components/painting/interior";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Interior Wall Painting Services in Noida & NCR | Brikon Home Paintingainting",
  "Interior wall painting in Noida, Greater Noida, Ghaziabad & Delhi: free site inspection and colour consultation, trained painters, masking and cleanup included. Classic, Gold and Platinum plans.",
  "/services/brikon-paints-painting-service/interior-paints-and-textures"
);

export default function InteriorPaintingPage() {
  return (
    <PaintingServicePage
      s={{
        hero: {
          id: "v1797789686/Brikon_interior_painting_banner.png",
          width: 3264,
          height: 1360,
          alt: "Living room with a freshly painted terracotta wall: professional interior wall painting by Brikon Home Paintingainting",
        },
        h1: "Professional Interior Wall Painting by Brikon Home Paintingainting",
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
