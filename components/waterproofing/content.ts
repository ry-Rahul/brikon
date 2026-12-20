import type { FaqItem } from "@/components/FAQ";

// Long-form content and FAQs for /services/waterproofing-solutions.
// Edit the wording here; the page layout picks it up automatically.

export type ContentBlock = { heading: string; paras: string[]; list?: string[]; after?: string };

export const WATERPROOF_CONTENT: ContentBlock[] = [
  {
    heading: "Why Choose Brikon Home Paintingainting for Waterproofing?",
    paras: [
      "Waterproofing is one of the most important things you can do to protect your home. The right treatment keeps your walls, ceilings and roof dry for years; the wrong one leads to leaks that keep coming back.",
      "Brikon Home Paintingainting looks after the whole job: inspection, diagnosis, recommendation, application and a final check. Our trained team finds where the water is really coming from before suggesting a fix, so you pay for a solution that works, not for guesswork.",
    ],
  },
  {
    heading: "Benefits of Professional Waterproofing",
    paras: [
      "Water behaves differently on a terrace, inside a bathroom wall or on an outside wall. A trained team knows how to read the signs and choose the right treatment for each surface.",
      "Professional work avoids the trial-and-error of quick fixes. We use moisture meters and a careful surface check to find the root cause of dampness or leakage, so the problem is solved the first time and you save on repeat repairs.",
      "A dry home is also a healthier home. Dampness encourages mould and fungus, which can cause allergies and bad smells. Waterproofing protects your family as well as your walls.",
    ],
  },
  {
    heading: "Signs You Need Waterproofing at Home",
    paras: [
      "Many homeowners only call for help once the damage is serious. Watch for early signs: damp patches, peeling or bubbling paint, discoloured walls, and white powdery salt on the surface (efflorescence).",
      "Cracks in walls or ceilings let water into the structure. If your terrace leaks in the rain, water drips near light fittings, or a bathroom is leaking into the next room or the floor below, it is time for waterproofing.",
      "Even a musty smell in a room can mean hidden moisture. Treating these signs early prevents far bigger repair bills later.",
    ],
  },
  {
    heading: "Types of Waterproofing Services We Offer",
    paras: ["Brikon Home Paintingainting offers waterproofing for every part of your home, including:"],
    list: [
      "Bathroom waterproofing",
      "Terrace and roof waterproofing",
      "Exterior wall waterproofing",
      "Interior wall damp proofing",
      "Crack filling and joint sealing",
      "Basement waterproofing",
      "Foundation and plinth waterproofing",
      "Water tank waterproofing (overhead and underground)",
      "Tile joint and tile adhesion repairs",
      "Window gap sealing",
      "Sunken area waterproofing",
    ],
    after: "Each service uses materials suited to that area, so every part of your home gets the right protection.",
  },
  {
    heading: "Waterproofing Methods We Use",
    paras: [
      "We use proven waterproofing systems chosen for each surface. Flexible (elastomeric) coatings stretch and contract with the surface, so fine cracks do not reopen and let water back in.",
      "For bathrooms and other wet areas, cement-based waterproof coatings form a strong barrier under tiles. For roofs and terraces, we use reinforced coating systems built to handle heavy rain and strong sun.",
      "Every system is applied over a properly cleaned and repaired surface, because good preparation is what makes waterproofing last.",
    ],
  },
  {
    heading: "Common Waterproofing Problems in Indian Homes",
    paras: [
      "Heavy monsoon rain, high humidity and big temperature swings make leaks and dampness common in Indian homes. The problems we fix most often are:",
    ],
    list: [
      "Damp interior walls during the monsoon",
      "Cracks in outside walls that let water in",
      "Leaking roofs and terraces",
      "Bathroom seepage into rooms and floors below",
      "Rising damp from the ground",
      "Water tank leaks",
      "Basement seepage",
      "Tiles coming loose due to moisture",
      "Efflorescence and fungal growth",
    ],
    after: "These problems are often linked, so they need a proper, step-by-step waterproofing plan.",
  },
  {
    heading: "Waterproofing Solutions Suited to the Indian Climate",
    paras: [
      "Waterproofing in India has to cope with heavy rain, harsh sun and changing temperatures. For terraces, flexible and heat-reflective coatings protect against both water and heat. For bathrooms, cement-based coatings stop moisture escaping through floors and walls. Outside walls need tough, weather-resistant coatings that handle rain, humidity and pollution.",
      "Inside the home, damp-proof coatings block moisture and stop fungus. Basements need heavy-duty systems, and water tanks need coatings that are safe for stored water.",
    ],
  },
  {
    heading: "Cost of Waterproofing: What to Expect",
    paras: [
      "The cost depends on the area to be treated, the condition of the surface, the system used and how serious the problem is. Extra repairs such as crack filling or replacing damaged plaster can add to the total.",
      "Basic treatments are affordable, while long-lasting systems for terraces and bathrooms cost more, but they save you from repeated damage and repairs.",
      "Brikon Home Paintingainting gives you a clear, itemised quote after a site inspection, so you know exactly what you are paying for before any work begins.",
    ],
  },
  {
    heading: "Why Brikon Home Paintingainting Waterproofing Stands Out",
    paras: [
      "Unlike a quick patch-up, Brikon starts with a proper diagnosis using moisture meters, crack checks and a surface assessment. You get a recommendation based on what is actually causing the problem, applied by a trained team and checked by a supervisor before handover.",
    ],
  },
];

export const WATERPROOF_FAQS: FaqItem[] = [
  { q: "What types of waterproofing services are there?", a: "The main types are bathroom, terrace and roof, exterior wall, interior wall (damp proofing), basement, water tank and foundation waterproofing, plus crack filling and tile joint repairs." },
  { q: "What is included in Brikon Home Paintingainting's waterproofing service?", a: "An expert inspection to find the cause, a recommended system for each problem area, surface preparation, application by our trained team, and a final check before handover." },
  { q: "Why should I hire Brikon Home Paintingainting for waterproofing?", a: "We diagnose before we treat, use proven waterproofing systems and send a trained team with a supervisor, so you get an accurate fix that lasts instead of repeated patch-ups." },
  { q: "What are the advantages of waterproofing before the monsoon?", a: "Treating your home before the rains prevents sudden leaks, dampness, fungus and structural damage, and dry weather gives the best conditions for the work." },
  { q: "How do I find a good waterproofing service near me?", a: "Book a free site visit on this page, call us, or message us on WhatsApp. Our expert will inspect your home and explain the options." },
  { q: "Who does the diagnosis, and how?", a: "A trained Brikon expert inspects your home using a moisture meter, a visual check of cracks and joints, and a surface assessment to find where the water is coming from." },
  { q: "When should I opt for waterproofing?", a: "As soon as you notice damp patches, peeling paint, mould, cracks or leaks during rain. Early treatment costs less than repairing serious damage later." },
  { q: "How long does waterproofing take?", a: "It depends on the area and the system used. Small jobs can be finished quickly, while terraces or several areas take longer. We give you a clear timeline with your quote." },
  { q: "Is waterproofing useful for a new home?", a: "Yes. Waterproofing a new home protects it from early leaks and keeps walls and finishes in good condition for longer." },
  { q: "Is waterproofing useful for an existing home?", a: "Yes. In an existing home it stops further damage, fixes problems that keep coming back and extends the life of your walls, roof and paint." },
  { q: "Why choose Brikon Home Paintingainting waterproofing solutions?", a: "Proper diagnosis, the right system for each area, a trained team and supervised work, with an itemised quote before anything starts." },
  { q: "Which waterproofing product is right for my home?", a: "It depends on the area, the surface and how serious the leakage is. Our expert recommends the right system after inspecting your home." },
  { q: "Is there a warranty on waterproofing?", a: "Warranty depends on the system and area treated. Our team explains the warranty for your chosen solution before the work starts." },
];
