import Image from "next/image";

export type BeforeAfterItem = {
  /** Real photos from a Brikon job, in public/ */
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  /** e.g. "2 BHK repaint, Sector 76" */
  caption: string;
};

/** Before/after photo pairs. Renders nothing until real job photos are added. */
export default function BeforeAfter({ items, title }: { items?: BeforeAfterItem[]; title: string }) {
  if (!items?.length) return null;
  return (
    <section className="py-[clamp(40px,5vw,72px)]">
      <div className="mx-auto w-full max-w-[1360px] px-4 xl:px-0">
        <h2 className="text-[clamp(26px,2.8vw,38px)] font-semibold">{title}</h2>
        <ul className="mt-8 grid gap-8 lg:grid-cols-2">
          {items.map((it) => (
            <li key={it.caption}>
              <figure>
                <div className="grid grid-cols-2 gap-2">
                  {[["Before", it.before], ["After", it.after]].map(([label, img]) => {
                    const i = img as BeforeAfterItem["before"];
                    return (
                      <div key={label as string} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-cream">
                        <Image src={i.src} alt={i.alt} fill sizes="(min-width: 1024px) 330px, 50vw" className="object-cover" />
                        <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[12px] font-semibold text-white">{label as string}</span>
                      </div>
                    );
                  })}
                </div>
                <figcaption className="mt-2 text-[15px] text-mute">{it.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
