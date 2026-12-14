import type { Metadata } from "next";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import { ColourCatalogue } from "@/components/colour";

export const metadata: Metadata = {
  title: "Wall Paint Colour Catalogue | Brikon Paints",
  description: "Browse Brikon wall paint colours by family, room, tone and temperature. Save favourites and book a free colour consultation in Noida & NCR.",
};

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
