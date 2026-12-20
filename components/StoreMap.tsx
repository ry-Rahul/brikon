import { wrap } from "@/lib/ui";

// The store shown on the map. Change these to update the "Find a store" section.
export const STORE = {
  name: "Amit Traders - Paints & Hardware",
  address: "Opposite Metro Pillar No. 232, Gali No. 7, Main Rd, beside Chevron banquet hall, Hoshiyarpur, Sector 51, Noida, Uttar Pradesh 201303",
  lat: 28.5847617761187,
  lng: 77.36938946959432,
  embed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d875.8750965790198!2d77.36938946959432!3d28.5847617761187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce584672b748b%3A0x4fe77c270e12a2de!2sAmit%20Traders%20-%20Paints%20%26%20Hardware!5e0!3m2!1sen!2sin!4v1797226301457!5m2!1sen!2sin",
};

const directions = `https://www.google.com/maps/dir/?api=1&destination=${STORE.lat},${STORE.lng}`;
// Opens the exact business listing (its id comes from the embed link)
const viewOnMaps = "https://maps.google.com/?cid=5757707155798139614";

/** "Find a store" section with a Google map. The header's "Find a store" link scrolls here (/#stores). */
export default function StoreMap() {
  return (
    <section id="stores" className="scroll-mt-[90px] bg-cream py-12 sm:py-16">
      <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12`}>
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-brand">Find a store</p>
          <h2 className="mt-2 text-[clamp(28px,3.4vw,44px)] font-bold leading-tight">{STORE.name}</h2>
          <p className="mt-3 text-[16px] text-mute">See shade cards, get colour advice and buy Brikon Home Painting.</p>
          <p className="mt-4 flex gap-2.5 text-[16px] text-ink">
            <svg className="mt-1 flex-none text-brand" width="20" height="20" viewBox="0 0 24 24" aria-hidden>
              <path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="10" r="2.5" fill="currentColor" />
            </svg>
            <span>{STORE.address}</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-white no-underline transition hover:brightness-110"
            >
              Get directions
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                <path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href={viewOnMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full border border-line bg-white px-6 font-semibold text-ink no-underline transition hover:bg-sky-2"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-sky-2 shadow-[0_20px_50px_rgb(15_20_28/.1)]">
          <iframe
            src={STORE.embed}
            title={`Map showing ${STORE.name}`}
            className="absolute inset-0 size-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  );
}
