import { wrap } from "@/lib/ui";

// Long-form content about Brikon's services, shown below the FAQ. Wrap words in **double stars** for bold.
type Item = { title: string; text: string };
type Block = { id: string; heading: string; intro: string[]; items?: Item[] };

const blocks: Block[] = [
  {
    id: "brikon-home-painting-service",
    heading: "Brikon Home Paintingainting Service in Noida & NCR",
    intro: [
      "Painting a home is more than picking a colour. It takes the right surface preparation, the right paint for each wall, and a team that turns up on time and finishes the job properly. Brikon Home Paintingainting handles all of it for you: a site visit and wall check before we quote, colour guidance, quality paints, a supervisor on every job, and a full cleanup when the work is done. You get a clear, itemised quote up front, so you know what you are paying for before a single wall is touched.",
      "Beyond regular wall painting, Brikon can help with every surface in your home:",
    ],
    items: [
      { title: "Interior & Exterior Painting", text: "From bedrooms and living rooms to building exteriors, we match the paint to the wall. Interior emulsions stay washable and smooth, and exterior paints hold up to sun and monsoon rain. Our painters prepare every surface before painting, so the finish looks good and lasts." },
      { title: "Waterproofing", text: "Damp walls and leaking roofs ruin even the best paint job. We waterproof terraces, roofs, bathrooms and external walls, and treat seepage at the source before we paint over it." },
      { title: "Metal Painting", text: "Grills, gates, railings and shutters get rust treatment and a tough enamel finish that keeps them looking new and protects them from corrosion." },
      { title: "Texture Painting", text: "Want a feature wall that stands out? Our texture finishes add depth and character to living rooms, bedrooms and exteriors, from subtle patterns to bold, modern effects." },
      { title: "Wood Finishing", text: "Give doors, windows and furniture a fresh look with polish, stain or paint finishes that bring out the grain and protect the wood for years." },
      { title: "Wallpapers & Wall Designs", text: "For something beyond paint, choose from wallpapers, stencil designs and decorative finishes. We handle the full job, from selection to installation." },
    ],
  },
  {
    id: "painting-tips-and-guides",
    heading: "Painting tips and guides",
    intro: [
      "A fresh coat of paint can change how a home feels and add to its value. Whether you're painting one room or the whole house, these tips will help you get a clean, professional finish.",
    ],
    items: [
      { title: "Start with Preparation", text: "Most paint problems start with a poorly prepared wall. Clean the surface, scrape off loose paint, fill cracks and holes with putty, and apply primer so the paint grips evenly." },
      { title: "Use Good Tools", text: "Good brushes and rollers give a smoother finish with fewer marks. Pick rollers suited to your paint type, and use masking tape for clean, straight edges." },
      { title: "Don't Skip the Second Coat", text: "One coat rarely gives full, even colour, especially when going from a dark shade to a light one. Two coats is the standard for a proper finish." },
      { title: "Keep the Room Ventilated", text: "Open windows and run fans while painting. Fresh air helps paint dry faster and clears the smell sooner." },
      { title: "Pick the Right Paint for Each Room", text: "Washable emulsions work well for most interior walls. For kitchens and bathrooms, choose paints that resist moisture and fungus." },
      { title: "Paint One Section at a Time", text: "Cut in the edges and corners with a brush first, then fill the larger area with a roller. Working wall by wall keeps the coverage even and avoids patchy marks." },
      { title: "Think About Shade and Finish", text: "Light shades make small rooms feel bigger; deeper shades make large rooms feel cosy. Matt finishes hide small flaws, while sheen finishes are easier to wipe but show every bump." },
      { title: "Finish Clean", text: "Wash brushes and rollers right after use so they last. Peel off masking tape while the paint is still slightly wet to get a sharp line without lifting the paint." },
    ],
  },
  {
    id: "colour-consultation-services",
    heading: "Colour consultation services",
    intro: [
      "The wrong colour is the most expensive mistake in home painting, because you live with it every day. Brikon's colour experts look at your room size, natural light, flooring and furniture, and suggest shades and finishes that work together across your home. You can make the choice with confidence, not guesswork.",
    ],
  },
  {
    id: "why-choose-brikon-paints",
    heading: "Why choose Brikon Home Paintingainting for your home?",
    intro: [
      "Brikon is built on one promise: **build without doubt**. Our rates are open and every quote is itemised, so there are no surprises on the final bill. A supervisor oversees your job from wall preparation to cleanup, our trained painters take care of your home and furniture, and we stick to the timeline we agree with you. Good paint, honest pricing and work done right the first time.",
    ],
  },
];

const rich = (s: string) => s.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-ink">{part}</strong> : part));

export default function SeoContent() {
  return (
    <section className="pb-[clamp(48px,6vw,88px)]" aria-label="About Brikon painting services">
      <div className={wrap}>
        <div className="max-w-[900px] mx-auto grid gap-[clamp(40px,5vw,64px)]">
          {blocks.map((b) => (
            <article key={b.id} aria-labelledby={b.id}>
              <h2 id={b.id} className="text-center text-[clamp(22px,2.2vw,30px)] font-semibold">{b.heading}</h2>
              <div className="mt-5 grid gap-3 text-[15px] sm:text-[16px] leading-relaxed text-[#444]">
                {b.intro.map((p) => <p key={p.slice(0, 32)}>{rich(p)}</p>)}
              </div>
              {b.items && (
                <div className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
                  {b.items.map((it) => (
                    <section key={it.title}>
                      <h3 className="font-sans text-[17px] sm:text-[19px] font-semibold text-[#232323]">{it.title}</h3>
                      <p className="mt-2 text-[15px] sm:text-[16px] leading-relaxed text-[#555]">{it.text}</p>
                    </section>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
