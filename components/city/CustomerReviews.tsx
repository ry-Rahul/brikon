export type CustomerReview = {
  /** As the customer agreed to be named, e.g. "Priya S." */
  name: string;
  /** e.g. "Sector 137, Noida" */
  area: string;
  text: string;
  /** Where the review was posted, e.g. "Google" */
  source?: string;
  /** YYYY-MM */
  date?: string;
};

/**
 * Real customer reviews for a city. Renders nothing until reviews are added. Only add genuine reviews
 * that the customer wrote, with their permission. No review structured data is added on purpose: Google
 * does not show review stars for a business's own reviews of itself.
 */
export default function CustomerReviews({ items, title }: { items?: CustomerReview[]; title: string }) {
  if (!items?.length) return null;
  return (
    <section className="bg-cream-2 py-[clamp(40px,5vw,72px)]">
      <div className="mx-auto w-full max-w-[1360px] px-4 xl:px-0">
        <h2 className="text-[clamp(26px,2.8vw,38px)] font-semibold">{title}</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <li key={r.name + r.text.slice(0, 20)} className="rounded-2xl border border-line bg-white p-6">
              <blockquote className="text-[16px] leading-relaxed text-[#3d4148]">“{r.text}”</blockquote>
              <p className="mt-4 text-[15px] font-semibold text-ink">
                {r.name} <span className="font-normal text-mute">· {r.area}</span>
              </p>
              {(r.source || r.date) && <p className="text-[13px] text-mute">{[r.source, r.date].filter(Boolean).join(", ")}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
