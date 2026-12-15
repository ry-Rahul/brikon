import type { Metadata } from "next";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import { LeadFormCard } from "@/components/LeadForm";
import FAQ from "@/components/FAQ";
import WoodHero from "@/components/wood/WoodHero";
import WoodContent from "@/components/wood/WoodContent";
import { WOOD_FAQS } from "@/components/wood/content";
import { wrap } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Wood Finishes & Wood Polishing Services | Brikon Paints",
  description:
    "Explore the world of wood with Brikon Paints: PU, melamine, polish and stain finishes for doors, furniture, kitchens and outdoor wood. Book a free site visit.",
};

const FINISHES = [
  { name: "PU Finish", text: "A tough, scratch-resistant coat in high gloss or matt that keeps its clarity for years. Ideal for furniture, doors and kitchen shutters.", hex: "#5a3e30" },
  { name: "Melamine Finish", text: "A smooth satin finish that brings out the natural grain and dries fast. A good value choice for furniture and doors.", hex: "#7c4a2d" },
  { name: "Polish & Stain", text: "Change or deepen the tone of your wood, from light oak to rich walnut, while keeping the grain visible.", hex: "#9a6a3f" },
  { name: "Exterior Wood Coating", text: "Weatherproof protection for main doors, windows, pergolas and decks against sun, rain and termites.", hex: "#3f5a3a" },
];

export default function WoodSolutionsPage() {
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <WoodHero />

        <section id="wood-finishes" className="scroll-mt-[96px] bg-cream-2 py-[clamp(48px,6vw,88px)]">
          <div className={`${wrap} grid items-start gap-10 lg:grid-cols-[1fr_460px] lg:gap-14`}>
            <div>
              <h2 className="text-[clamp(28px,3.2vw,44px)] font-bold leading-tight tracking-tight text-ink">Wood finishes for every corner of your home</h2>
              <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-[#4a4f57]">
                From doors and wardrobes to kitchen shutters and outdoor decks, our trained team sands, fills, stains and coats your wood for a rich,
                lasting finish, with furniture and floors covered and the site cleaned afterwards.
              </p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {FINISHES.map((f) => (
                  <li key={f.name} className="overflow-hidden rounded-2xl border border-line bg-white">
                    <span aria-hidden className="block h-2" style={{ background: f.hex }} />
                    <div className="p-6">
                      <h3 className="text-[19px] font-semibold text-ink">{f.name}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#4a4f57]">{f.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <LeadFormCard idPrefix="wd" className="lg:sticky lg:top-[96px]" />
          </div>
        </section>

        <WoodContent />
        <FAQ items={WOOD_FAQS} title="Wood Finish FAQs" openFirst initial={5} />
      </main>
      <Footer />
    </>
  );
}
