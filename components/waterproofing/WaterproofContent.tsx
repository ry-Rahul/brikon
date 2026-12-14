import { WATERPROOF_CONTENT } from "./content";

/** Long-form information about waterproofing (headings, paragraphs and lists). */
export default function WaterproofContent() {
  return (
    <section aria-label="About Brikon waterproofing services" className="bg-white pb-6 pt-4 sm:pt-8">
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-4 sm:gap-14">
        {WATERPROOF_CONTENT.map((b) => (
          <article key={b.heading}>
            <h2 className="font-sans text-[clamp(26px,3vw,40px)] font-bold leading-tight tracking-tight text-ink">{b.heading}</h2>
            <div className="mt-4 grid gap-3 text-[16px] sm:text-[17px] leading-relaxed text-[#3d4148]">
              {b.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {b.list && (
                <ul className="my-1 grid gap-2 sm:grid-cols-2 sm:gap-x-10">
                  {b.list.map((li) => (
                    <li key={li} className="flex gap-3">
                      <span aria-hidden className="mt-[9px] size-1.5 flex-none rounded-full bg-ink" />
                      {li}
                    </li>
                  ))}
                </ul>
              )}
              {b.after && <p>{b.after}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
