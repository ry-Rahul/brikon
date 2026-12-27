import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import LeadButton from "@/components/LeadButton";
import { LeadFormCard } from "@/components/LeadForm";
import { btn, card, note, wrap } from "@/lib/ui";
import { facilityImgAlt } from "@/lib/facility-images";

export type Service = { name: string; text: string; href?: string };
export type Step = { title: string; text: string };

/** What differs between the "We Serve" categories (societies, hotels, offices, hospitals, warehouses) */
export type PlaceKind = {
  listPath: string;
  /** Breadcrumb label for the list page, e.g. "Hotels" */
  listLabel: string;
  /** Painting text used when a place has no `paint` of its own */
  paint: string;
  /** Heading above the painting text, e.g. "Painting your hotel" */
  paintTitle: string;
  services: Service[];
  steps: Step[];
  formTitle: string;
  ctaTitle: string;
  ctaText: string;
};

export type DetailPlace = {
  name: string;
  img: string;
  type: string;
  address: string;
  about: string;
  paint?: string;
  /** Rows for "Quick facts", already in display order; empty values are skipped */
  facts: [string, string | undefined][];
};

/** Extra blocks for society pages. Every field is optional and hidden when empty, except the budget links. */
export type PlaceExtras = {
  flatSizes?: string[];
  repaintCost?: string;
  workRules?: string[];
  photos?: { src: string; alt: string; caption?: string }[];
  /** The city page for this area, linked with the price calculator */
  city: { name: string; href: string };
};

const SERVICE_ICON = (
  <span aria-hidden className="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-brand/10 text-brand">
    <svg width="13" height="13" viewBox="0 0 24 24">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

function ServiceCard({ v }: { v: Service }) {
  const body = (
    <>
      {SERVICE_ICON}
      <span>
        <span className="block font-bold text-ink group-hover/sv:text-brand">{v.name}</span>
        <span className="mt-0.5 block text-[14px] leading-snug text-mute">{v.text}</span>
      </span>
    </>
  );
  const cls = `${card} group/sv flex h-full items-start gap-3 p-4 text-inherit no-underline`;
  return v.href ? (
    <Link href={v.href} className={`${cls} transition hover:border-brand/40 hover:shadow-[0_10px_24px_rgb(0_0_0/.08)]`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

const h2 = "text-[clamp(26px,3vw,36px)] font-bold tracking-tight text-ink";

/** Flat sizes, repaint cost, work rules and job photos (each only when filled in), then budget links */
function SocietyExtras({ x, name }: { x: PlaceExtras; name: string }) {
  return (
    <>
      {(x.flatSizes?.length || x.repaintCost) && (
        <section aria-labelledby="flats-title">
          <h2 id="flats-title" className={h2}>Flats and painting cost in {name}</h2>
          {!!x.flatSizes?.length && (
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {x.flatSizes.map((f) => (
                <li key={f} className={`${card} px-4 py-3 text-[15px] font-semibold text-ink`}>{f}</li>
              ))}
            </ul>
          )}
          {x.repaintCost && (
            <p className="mt-5 max-w-[68ch] text-[17px] leading-[1.75] text-[#3d4148]">
              <strong className="text-ink">Estimated repaint cost:</strong> {x.repaintCost}
            </p>
          )}
        </section>
      )}

      {!!x.workRules?.length && (
        <section aria-labelledby="rules-title">
          <h2 id="rules-title" className={h2}>Society rules for painting work</h2>
          <ul className="mt-5 grid gap-2.5">
            {x.workRules.map((r) => (
              <li key={r} className="flex items-start gap-3 text-[16px] leading-relaxed text-[#3d4148]">
                {SERVICE_ICON}
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!!x.photos?.length && (
        <section aria-labelledby="photos-title">
          <h2 id="photos-title" className={h2}>Our work in {name}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {x.photos.map((ph) => (
              <li key={ph.src}>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  {ph.caption && <figcaption className="mt-2 text-[14px] text-mute">{ph.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="budget-title" className="rounded-2xl bg-cream-2 p-6">
        <h2 id="budget-title" className="text-[22px] font-bold text-ink">Plan your painting budget</h2>
        <p className="mt-2 max-w-[62ch] text-[16px] leading-relaxed text-[#3d4148]">
          See our per sq ft rates and typical costs for 2, 3 and 4 BHK flats on the{" "}
          <Link href={x.city.href} className="font-semibold text-brand underline underline-offset-2">house painting in {x.city.name}</Link> page,
          or work out your own estimate with the{" "}
          <Link href="/resources/tools/paint-quotation" className="font-semibold text-brand underline underline-offset-2">painting cost calculator</Link>.
        </p>
      </section>
    </>
  );
}

/**
 * The page of one place under "We Serve": banner, about + quick facts, painting notes, services, how it works,
 * a lead form, other places nearby and a call to action. Used by every /noida-<category>/<slug> route.
 */
export default function PlaceDetailPage({
  kind,
  place: p,
  others,
  extras,
}: {
  kind: PlaceKind;
  place: DetailPlace;
  others: { name: string; address: string; href: string }[];
  extras?: PlaceExtras;
}) {
  const facts = p.facts.filter((r): r is [string, string] => !!r[1]);
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <section className="relative isolate overflow-hidden bg-[#2b2b2b] text-white">
          {/* An illustration of this kind of place, not a photo of the real one (see the note further down) */}
          <Image src={`/facilities/${p.img}.webp`} alt={facilityImgAlt(p.img)} fill priority sizes="100vw" className="-z-10 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/55 to-black/30" />
          <div className={`${wrap} py-[clamp(40px,5vw,76px)]`}>
            <nav aria-label="Breadcrumb" className="text-[13px] text-white/80">
              <Link href="/" className="text-inherit no-underline hover:text-white">Home</Link>
              <span className="mx-1.5">/</span>
              <Link href={kind.listPath} className="text-inherit no-underline hover:text-white">{kind.listLabel}</Link>
              <span className="mx-1.5">/</span>
              <span className="text-white">{p.name}</span>
            </nav>
            <p className="mt-5 w-fit rounded-full bg-white/15 px-3 py-1 text-[13px] font-semibold backdrop-blur">{p.type}</p>
            <h1 className="mt-3 max-w-[24ch] text-[clamp(32px,4.4vw,56px)] font-bold leading-[1.1] tracking-tight [text-shadow:0_2px_14px_rgb(0_0_0/.55)]">
              {p.name}
            </h1>
            <p className="mt-3 flex items-start gap-2 text-lg text-white [text-shadow:0_1px_8px_rgb(0_0_0/.7)]">
              <svg aria-hidden className="mt-1.5 flex-none" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {p.address}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LeadButton className={btn.light}>Book a free site visit</LeadButton>
              <Link href={kind.listPath} className={`${btn.ghost} !text-white !ring-white/60 hover:!ring-white`}>All {kind.listLabel.toLowerCase()}</Link>
            </div>
          </div>
        </section>

        <div className={`${wrap} grid gap-10 py-[clamp(44px,5vw,76px)] lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14`}>
          <div className="grid min-w-0 content-start gap-[clamp(36px,4vw,56px)]">
            <section aria-labelledby="about-title">
              <h2 id="about-title" className="text-[clamp(26px,3vw,36px)] font-bold tracking-tight text-ink">About {p.name}</h2>
              <p className="mt-4 max-w-[68ch] text-[17px] leading-[1.75] text-[#3d4148]">{p.about}</p>
              {facts.length > 0 && (
                <dl className={`${card} mt-6 divide-y divide-line`}>
                  {facts.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[minmax(110px,36%)_1fr] gap-3 px-5 py-3.5 text-[15px]">
                      <dt className="text-mute">{k}</dt>
                      <dd className="font-semibold text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>

            {extras && <SocietyExtras x={extras} name={p.name} />}

            <section aria-labelledby="paint-title">
              <h2 id="paint-title" className="text-[clamp(26px,3vw,36px)] font-bold tracking-tight text-ink">{kind.paintTitle}</h2>
              <p className="mt-4 max-w-[68ch] text-[17px] leading-[1.75] text-[#3d4148]">{p.paint ?? kind.paint}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {kind.services.map((v) => (
                  <li key={v.name}>
                    <ServiceCard v={v} />
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="how-title">
              <h2 id="how-title" className="text-[clamp(26px,3vw,36px)] font-bold tracking-tight text-ink">How it works</h2>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                {kind.steps.map((st, i) => (
                  <li key={st.title} className="rounded-2xl bg-cream p-5">
                    <p className="text-[13px] font-bold tabular-nums tracking-[0.14em] text-gold">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-[18px] font-bold text-ink">{st.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{st.text}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="lg:sticky lg:top-[84px] lg:self-start">
            <h2 className="mb-3 text-[20px] font-bold text-ink">{kind.formTitle}</h2>
            <LeadFormCard idPrefix="place" className="border border-line !shadow-[0_18px_40px_rgb(0_0_0/.10)]" />
          </aside>
        </div>

        {others.length > 0 && (
          <section aria-labelledby="others-title" className={`${wrap} pb-[clamp(44px,5vw,72px)]`}>
            <h2 id="others-title" className="text-[clamp(24px,2.6vw,32px)] font-bold tracking-tight text-ink">More {kind.listLabel.toLowerCase()} nearby</h2>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {others.map((o) => (
                <li key={o.href}>
                  <Link
                    href={o.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[14px] font-semibold text-ink no-underline transition hover:border-brand hover:text-brand"
                  >
                    {o.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={`${wrap} pb-[clamp(56px,7vw,96px)]`}>
          <p className={`${note} mb-6 max-w-[80ch]`}>
            Facts about {p.name} come from public sources such as its own website, news reports and listings, and figures are approximate. Listing it here does not mean it is a Brikon client or partner. The picture is an illustration, not a photo of the actual place. Names belong to their owners.
          </p>
          <div className="flex flex-col gap-6 rounded-3xl bg-navy px-6 py-12 text-white sm:px-12 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-[clamp(26px,3vw,38px)] font-bold">{kind.ctaTitle}</h2>
              <p className="mt-3 max-w-[52ch] text-white/80">{kind.ctaText}</p>
            </div>
            <LeadButton className={`${btn.light} flex-none`}>Book a free site visit</LeadButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
