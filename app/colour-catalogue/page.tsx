import type { Metadata } from "next";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import { ColourCatalogue } from "@/components/colour";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Wall Paint Colours Catalogue: 2,200+ Shades | Brikon Home Paintingainting",
  "Browse 2,200+ wall paint colours by family, room, tone and temperature. See each shade on a wall, save favourites and book a free colour consultation in Noida & NCR.",
  "/colour-catalogue"
);

export default function ColourCataloguePage() {
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <ColourCatalogue />
      </main>
      <Footer />
    </>
  );
}
