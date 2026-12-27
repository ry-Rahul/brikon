"use client";
import Image from "next/image";
import { useState } from "react";
import { wrap } from "@/lib/ui";

// "See how we transform your home": three tabs, five steps each.
// To show a photo on a card, put it in public/process/ and set `img`, e.g. img: "/process/pre-1.webp".
// `pos` sets which part of the photo stays in view when it is cropped to the card (CSS object-position).
type Step = { title: string; text: string; img?: string; pos?: string };

const tabs: { name: string; steps: Step[] }[] = [
  {
    name: "Pre-Painting Process",
    steps: [
      { title: "Visit & Site Scheduling", text: "Book your painting service and pick a time that suits you for our supervisor's visit.", img: "/misc/process-visit-scheduling.png", pos: "50% 25%" },
      { title: "Requirement Discussion", text: "We understand your needs, preferences and expectations in detail.", img: "/misc/process-requirement-discussion.webp" },
      { title: "Site Measurement", text: "Walls are measured precisely so the plan and quote are accurate.", img: "/misc/process-site-measurement.webp" },
      { title: "Colour Consultation", text: "Get personalised colour suggestions to match your style and space.", img: "/misc/process-colour-consultation.webp" },
      { title: "Quotation & Schedule", text: "You receive a clear, itemised quote along with a project schedule.", img: "/misc/process-quotation-schedule.webp" },
    ],
  },
  {
    name: "Work in Process",
    steps: [
      { title: "Site Inspection", text: "A trained supervisor inspects the site to choose the right solutions.", img: "/misc/process-site-inspection.jpg" },
      { title: "Masking & Covering", text: "Furniture, floors and fittings are covered and protected before work starts.", img: "/misc/process-masking-covering.jpg" },
      { title: "Surface Preparation", text: "Walls are cleaned, repaired and primed for a smooth, long-lasting finish.", img: "/misc/process-surface-preparation.jpg" },
      { title: "Painting", text: "Skilled painters apply each coat cleanly, evenly and precisely.", img: "/misc/process-painting.jpg" },
      { title: "Quality Check", text: "Our experts review every detail and keep you updated at each stage.", img: "/misc/process-quality-check.jpg" },
    ],
  },
  {
    name: "Post Painting Process",
    steps: [
      { title: "Final Walkthrough", text: "We walk you through the finished work to make sure it meets your expectations.", img: "/misc/process-final-walkthrough.jpg" },
      { title: "Site Completion Card", text: "A completion card with the key details of your project is shared with you.", img: "/misc/process-completion-card.jpg" },
      { title: "Documents & Sign-off", text: "You receive your project documents, with the products and shades used, and sign off the work.", img: "/misc/process-documents-sign-off.jpg" },
      { title: "Site Handover", text: "The site is formally handed over after final checks are complete.", img: "/misc/process-site-handover.jpg" },
      { title: "Project Completed", text: "Your home is freshly painted and ready to enjoy.", img: "/misc/process-project-completed.jpg" },
    ],
  },
];

// Soft colour for the placeholder art on each tab
const tint = ["from-[#ece8f8] to-[#d9d2f0]", "from-[#e5eef8] to-[#cfe0f2]", "from-[#f6efe3] to-[#ecdcc2]"];

export default function TransformProcess() {
  const [tab, setTab] = useState(0);

  return (
    <section className="py-[clamp(40px,6vw,80px)]" id="process">
      <div className={wrap}>
        <div className="text-center">
          <h2 className="text-[clamp(26px,2.8vw,38px)] font-semibold">See how we transform your home</h2>
          <p className="mt-2 text-[clamp(15px,1.2vw,18px)] text-mute">Watch every stage of your home transformation</p>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Painting stages"
          className="flex gap-6 sm:gap-10 justify-start sm:justify-center overflow-x-auto mt-7 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((t, i) => {
            const on = i === tab;
            return (
              <button
                key={t.name}
                role="tab"
                id={`tp-tab-${i}`}
                aria-selected={on}
                aria-controls="tp-panel"
                onClick={() => setTab(i)}
                className={`relative flex-none pb-3 text-[15px] sm:text-[16px] cursor-pointer transition ${
                  on ? "font-semibold text-ink" : "text-mute hover:text-ink"
                }`}
              >
                {t.name}
                <span
                  aria-hidden
                  className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-[3px] rounded-full bg-ink transition-all duration-300 ${on ? "w-10" : "w-0"}`}
                />
              </button>
            );
          })}
        </div>

        {/* Steps: swipe row on phones, grid from tablets up */}
        <ol
          key={tab}
          id="tp-panel"
          role="tabpanel"
          aria-labelledby={`tp-tab-${tab}`}
          className="animate-fade-in mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-6 sm:overflow-visible sm:mx-0 sm:px-0"
        >
          {tabs[tab].steps.map((s, n) => (
            <li key={s.title} className="flex-none basis-[72%] snap-start sm:basis-auto">
              <div className={`relative aspect-[16/10] overflow-hidden rounded-xl bg-gradient-to-br ${tint[tab]}`}>
                {s.img ? (
                  <Image src={s.img} alt={s.title} fill sizes="(max-width: 640px) 72vw, (max-width: 1024px) 33vw, 20vw" className="object-cover" style={s.pos ? { objectPosition: s.pos } : undefined} />
                ) : (
                  <span aria-hidden className="absolute inset-0 grid place-items-center font-display text-[44px] font-semibold text-ink/15">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                )}
              </div>
              <p className="mt-3.5 text-[13px] text-mute">Step {String(n + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-sans text-[17px] font-semibold leading-snug">{s.title}</h3>
              <p className="mt-1.5 text-[14px] leading-snug text-mute">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
