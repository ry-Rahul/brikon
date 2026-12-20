import Link from "next/link";
import type { FaqItem } from "@/components/FAQ";
import { wrap } from "@/lib/ui";

// Long-form guide shown under the products on each wood finish page (/services/wood-solutions/[type]).
// Written for Brikon: keep it original rather than copying text from brand websites,
// because Google ranks copied text lower than the page it came from.

const h2 = "mt-14 text-[clamp(26px,2.8vw,40px)] font-semibold leading-tight tracking-tight text-[#1f1f1f] first:mt-0";
const h3 = "text-[clamp(19px,1.6vw,24px)] font-semibold leading-snug text-[#232323]";
const p = "mt-3 text-[16px] leading-relaxed text-[#3d3d3d] sm:text-[17px]";
const a = "text-[#1a0dab] underline underline-offset-2 hover:text-brand";

const BENEFITS = [
  {
    title: "Protection Against Moisture and Decay",
    text: "Wood soaks up moisture from humid air, mopping and spills. Over time that makes it swell, warp and rot. A good finish seals the pores so water stays out. This matters most on main doors, windows, balcony furniture and anything near a kitchen or bathroom.",
  },
  {
    title: "Enhancing the Look of Furniture and Surfaces",
    text: "A clear coat brings out the grain and gives wood a rich, even tone. A coloured finish lets you move past plain brown altogether, from a deep matt charcoal on a modern console to a soft pastel on a child's study table.",
  },
  {
    title: "Improving Durability and Life of Wood",
    text: "Keys, shoes, hot mugs and daily cleaning all leave their mark. A hard PU or polyester coat takes that wear instead of the wood, so your furniture, doors and panelling look good for many more years and need replacing far less often.",
  },
  {
    title: "Easy Maintenance and Cleaning",
    text: "Bare wood holds dust and stains easily. A finished surface can simply be wiped with a damp cloth, which makes a real difference on kitchen shutters, wardrobes, railings and doors that are touched every day.",
  },
];

const FACTORS = [
  {
    title: "Wood type",
    text: "Teak, sheesham, plywood, MDF and veneer all take finishes differently. Softer and more porous woods need extra sealing so the top coat sits evenly.",
  },
  {
    title: "Where the piece is used",
    text: "Dining tables, kitchen counters and floors need tough, scratch-resistant finishes. A photo frame or a shelf ornament can use a lighter polish.",
  },
  {
    title: "Your budget",
    text: (
      <>
        Melamine and basic polishes cost less, while PU and polyester finishes cost more and last longer. Use our{" "}
        <Link href="/resources/tools/paint-quotation" className={a}>
          paint quotation tool
        </Link>{" "}
        for a quick estimate, or book a free visit for an exact quote.
      </>
    ),
  },
  {
    title: "Indoor or outdoor",
    text: "Main doors, windows and garden furniture face sun and rain, so they need a finish with UV and weather resistance. Interior finishes focus more on looks and feel.",
  },
  {
    title: "Sheen you like",
    text: "High gloss gives a mirror-like shine, gloss and satin give a soft glow, and matt looks natural and modern. Higher sheens also show scratches more.",
  },
  {
    title: "Drying time and smell",
    text: "Water-based PU dries faster and has very little smell, so you can keep using the room. Solvent-based finishes take longer and need the room aired out.",
  },
  {
    title: "Health and environment",
    text: "For bedrooms, kids' rooms and homes with elderly family members, choose low-VOC, water-based finishes that keep indoor air cleaner.",
  },
];

const TYPES = [
  {
    title: "Enamels",
    text: "A hard, opaque coat for wood and metal that resists moisture and stains. Available in gloss and satin, enamels suit doors, windows, grills and budget furniture that is cleaned often.",
  },
  {
    title: "PU (Polyurethane) Finishes",
    text: "The go-to choice for premium furniture. PU forms a tough, clear or coloured layer that resists scratches, heat and stains while keeping the grain visible. Ideal for tables, wardrobes, panelling and kitchen shutters.",
  },
  {
    title: "Polyester and Decorative Finishes",
    text: "Polyester gives a deep, mirror-like high gloss for statement furniture. Decorative finishes such as metallic, textured or distressed looks turn a sideboard or accent piece into the highlight of a room.",
  },
];

const STEPS = [
  { title: "Sand the surface", text: "Light sanding removes old, flaky polish and gives the new coat something to grip. We start with a coarse grit on rough wood and finish with a fine grit for smoothness." },
  { title: "Clean off all dust", text: "Every bit of sanding dust is wiped away before coating. Dust left behind gets trapped in the finish and makes it feel gritty." },
  { title: "Fill and seal", text: "Gaps and grain are filled, then a sealer or primer is applied. This gives an even base, especially on new wood or when the colour is changing a lot." },
  { title: "Apply thin coats", text: "Two or three thin coats cure harder and look smoother than one thick coat, which tends to drip and stay soft for longer." },
  { title: "Let each coat dry fully", text: "Coating over a tacky layer can cause wrinkles and peeling later. We follow the drying time for each product before the next coat." },
  { title: "Use the right tool", text: "Brushes for carvings and corners, and spray application for large flat surfaces like doors and shutters, for the smoothest finish without brush marks." },
];

export const WOOD_TYPE_FAQS: FaqItem[] = [
  { q: "What is the best type of wood paint or polish?", a: "It depends on where the wood is used. PU is the best all-rounder for furniture and doors, polyester gives the highest gloss, melamine suits smaller budgets, and water-based PU is best when you want low smell. Our expert recommends one after seeing your wood." },
  { q: "Can wood paint be applied directly to wood?", a: "It can, but the result lasts longer with proper preparation. Sanding, filling and a sealer or primer first give a smoother, more even finish and stop stains bleeding through." },
  { q: "Is it necessary to prime or seal wood before painting?", a: "Yes for new or bare wood, uneven surfaces and big colour changes, such as going from dark wood to a light colour. On wood that already has a sound finish, a light sanding is often enough." },
  { q: "What does wood polishing cost in Noida?", a: "Cost depends on the finish (melamine, PU or polyester), the area or number of pieces, and how much repair the wood needs. Book a free site visit and we will give you an itemised quote, or try the [paint quotation tool](/resources/tools/paint-quotation) for a quick estimate." },
  { q: "What is the first coat applied on wood?", a: "Usually a sealer or primer. It soaks into the porous wood so the top coats sit evenly and need less material." },
  { q: "Can wood finishes be used on all wooden surfaces?", a: "Yes, as long as the product suits the place. Outdoor wood such as main doors, windows and garden furniture needs a finish with UV and weather protection, while indoor pieces can use interior finishes." },
  { q: "Do you need to sand wood before polishing?", a: "Almost always. Light sanding helps the new finish stick and gives a smoother result. Our team sands, cleans and covers the area before any coat goes on." },
  { q: "Which is better for wood: brush, roller or spray?", a: "Brushes are best for carvings and edges, rollers are quick on flat surfaces, and spray gives the smoothest, most professional finish on doors, shutters and furniture. Brikon uses spray application wherever it suits the job." },
  { q: "How long does wood polishing take?", a: "A few pieces of furniture usually take 2–4 days, including drying time between coats. Full-home jobs with doors, wardrobes and panelling take longer. You get a timeline with your quote." },
];

/** "Introduction to wood paint" guide: headings, paragraphs, a bulleted list and numbered steps. */
export default function WoodGuideContent() {
  return (
    <section aria-label="Wood paint and polish guide" className="bg-white py-[clamp(48px,6vw,88px)]">
      <div className={`${wrap} max-w-[1200px]`}>
        <h2 className={h2}>Introduction to Wood Paint and Polish</h2>
        <p className={p}>
          The right wood finish adds colour, protection and character to wooden surfaces. Whether you want to bring tired furniture back to life or give
          your home a fresh new look, a well-chosen paint or polish can completely change how the wood looks and how long it lasts.
        </p>
        <p className={p}>
          Options range from traditional French polish and melamine to modern PU, polyester and decorative finishes. A good finish is not only about looks:
          it seals the wood and protects it from moisture, scratches and daily wear. This guide covers what you need to know before you choose.
        </p>

        <h2 className={h2}>Benefits of Wood Finishes for Interiors and Exteriors</h2>
        <p className={p}>A finish does much more than change the colour of wood. It adds a protective layer that indoor and outdoor wood both need.</p>
        <div className="mt-8 grid gap-8">
          {BENEFITS.map((b) => (
            <div key={b.title}>
              <h3 className={h3}>{b.title}</h3>
              <p className={p}>{b.text}</p>
            </div>
          ))}
        </div>

        <h2 className={h2}>What Factors Should You Consider When Choosing a Wood Finish?</h2>
        <p className={p}>With so many products available, choosing can feel confusing. Keep these points in mind to pick the right finish for your wood.</p>
        <ul className="mt-6 grid list-disc gap-6 pl-6 marker:text-[#232323]">
          {FACTORS.map((f) => (
            <li key={f.title}>
              <h3 className={h3}>{f.title}:</h3>
              <p className={p}>{f.text}</p>
            </li>
          ))}
        </ul>
        <p className={`${p} mt-6`}>
          Still not sure? Read our guide on{" "}
          <Link href="/blogs/pu-vs-melamine-wood-finish" className={a}>
            PU vs melamine wood finish
          </Link>
          , or book a free visit and our expert will recommend a finish after seeing your wood.
        </p>

        <h2 className={h2}>Types of Wood Finishes We Apply</h2>
        <p className={p}>Brikon works with a full range of wood finishes, so there is a right option for every surface and budget.</p>
        <div className="mt-8 grid gap-8">
          {TYPES.map((t) => (
            <div key={t.title}>
              <h3 className={h3}>{t.title}</h3>
              <p className={p}>{t.text}</p>
            </div>
          ))}
        </div>

        <h2 className={h2}>How We Apply Wood Finishes for the Best Result</h2>
        <p className={p}>A professional result comes from the process as much as the product. These are the steps our team follows on every job.</p>
        <ol className="mt-6 grid list-decimal gap-3 pl-6 text-[16px] leading-relaxed text-[#3d3d3d] sm:text-[18px]">
          {STEPS.map((s) => (
            <li key={s.title} className="pl-1">
              <strong className="font-semibold text-[#232323]">{s.title}:</strong> {s.text}
            </li>
          ))}
        </ol>

        <h2 className={h2}>How Can Brikon Home Paintingainting Help With Wood Finishing in Your Home?</h2>
        <p className={p}>
          A wood finishing job takes time, the right tools and practice, but you don&apos;t have to do it yourself. Brikon Home Paintingainting offers complete{" "}
          <Link href="/services/wood-solutions" className={a}>
            wood polish and finishing services
          </Link>{" "}
          in Noida, Greater Noida, Ghaziabad and Delhi, from PU and melamine on furniture to weather-proof coatings on main doors.
        </p>
        <p className={p}>
          Our trained team covers your furniture and floors, prepares the wood properly, applies the finish neatly and cleans up afterwards. During the free
          site visit, our expert shows you finish samples on real wood, so you can see the result before any work starts. Want walls painted too? See our{" "}
          <Link href="/wall-painting-services-noida" className={a}>
            wall painting services in Noida
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
