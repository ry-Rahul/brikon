import type { Metadata } from "next";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import WaterproofHero from "@/components/waterproofing/WaterproofHero";
import ProblemExplorer from "@/components/waterproofing/ProblemExplorer";
import WaterproofLeadForm from "@/components/waterproofing/WaterproofLeadForm";
import WaterproofContent from "@/components/waterproofing/WaterproofContent";
import FAQ from "@/components/FAQ";
import { WATERPROOF_FAQS } from "@/components/waterproofing/content";

export const metadata: Metadata = {
  title: "Waterproofing Solutions | Brikon Paints",
  description:
    "Damp proof solutions for leak-free homes: terrace, roof, wall, bathroom and balcony waterproofing in Noida & NCR. Book a free consultation with Brikon Paints.",
};

export default function WaterproofingPage() {
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <WaterproofHero />
        <ProblemExplorer />
        <WaterproofLeadForm />
        <WaterproofContent />
        <FAQ items={WATERPROOF_FAQS} title="Waterproofing FAQs" openFirst />
      </main>
      <Footer />
    </>
  );
}
