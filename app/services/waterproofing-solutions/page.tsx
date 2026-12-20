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
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Waterproofing Services in Noida & NCR | Terrace, Roof & Wall | Brikon Home Paintingainting",
  "Damp proof solutions for leak-free homes: terrace, roof, wall, bathroom and balcony waterproofing in Noida & NCR. Book a free consultation with Brikon Home Paintingainting.",
  "/services/waterproofing-solutions"
);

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
