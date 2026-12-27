import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import LeadButton from "@/components/LeadButton";
import type { Facility, FacilityGroup } from "@/lib/facilities";
import { btn, card, h2, lead, note, wrap } from "@/lib/ui";
import { facilityImgAlt } from "@/lib/facility-images";

export type ServeContent = {
  /** Last part of the breadcrumb */
  crumb: string;
  title: string;
  intro: string;
  /** Banner photo in public/ */
  bg: string;
  /** Alt text describing the banner photo */
  bgAlt: string;
  /** Jump buttons in the banner: a group id and its label */
  jumps: { id: string; label: string }[];
  groups: FacilityGroup[];
  cta: string;
};

function FacilityCard({ f }: { f: Facility }) {
  const linked = !!f.href;
  return (
    <li
      className={`${card} relative flex flex-col overflow-hidden ${
        linked ? "group/fc transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(0_0_0/.12)] focus-within:ring-2 focus-within:ring-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0" : ""
      }`}
    >
      {/* The picture only illustrates the type of site, so its alt says "representative" */}
      <div className="overflow-hidden">
        <Image src={`/facilities/${f.img}.webp`} alt={facilityImgAlt(f.img)} width={640} height={360} sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw" className={`aspect-[2/1] w-full object-cover ${linked ? "transition duration-500 group-hover/fc:scale-105 motion-reduce:transition-none motion-reduce:group-hover/fc:scale-100" : ""}`} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[13px] font-semibold text-brand">{f.type}</p>
        <h3 className="mt-1.5 text-[18px] font-bold leading-snug text-ink">
          {f.href ? (
            // The link covers the whole card (after:inset-0), so the card is one click target
            <Link href={f.href} className="text-inherit no-underline outline-none after:absolute after:inset-0 group-hover/fc:text-brand">
              {f.name}
            </Link>
          ) : (
            f.name
          )}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-mute">{f.address}</p>
        {(f.size || f.temp || f.rooms || f.beds) && (
          <dl className="mt-auto grid gap-1 pt-4 text-[14px]">
            {f.size && (
              <div className="flex gap-2">
                <dt className="text-mute">Size:</dt>
                <dd className="font-semibold">{f.size}</dd>
              </div>
            )}
            {f.rooms && (
              <div className="flex gap-2">
                <dt className="text-mute">Rooms:</dt>
                <dd className="font-semibold">{f.rooms}</dd>
              </div>
            )}
            {f.beds && (
              <div className="flex gap-2">
                <dt className="text-mute">Beds:</dt>
                <dd className="font-semibold">{f.beds}</dd>
              </div>
            )}
            {f.temp && (
              <div className="flex gap-2">
                <dt className="text-mute">Temperature:</dt>
                <dd className="font-semibold">{f.temp}</dd>
              </div>
            )}
          </dl>
        )}
        {f.served && <p className="mt-4 w-fit rounded-full bg-sky px-3 py-1 text-[13px] font-semibold text-navy">Served by Brikon</p>}
        {linked && (
          <p aria-hidden className="mt-auto flex items-center gap-1.5 pt-4 text-[14px] font-bold text-brand">
            View details
            <span className="transition group-hover/fc:translate-x-1 motion-reduce:transition-none">&rarr;</span>
          </p>
        )}
      </div>
    </li>
  );
}

/** Page layout shared by everything under "We Serve": photo banner, groups of cards and a call to action. */
export default function ServePage({ crumb, title, intro, bg, bgAlt, jumps, groups, cta }: ServeContent) {
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <section className="relative isolate overflow-hidden bg-[#2b2b2b] text-white">
          {/* Small, light file on purpose: it is only a backdrop */}
          <Image src={bg} alt={bgAlt} fill priority sizes="100vw" className="-z-10 object-cover object-[75%_50%] lg:object-center" />
          {/* Neutral shadow behind the text only, so it stays readable and the photo keeps its own colours */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/55 to-black/30 lg:from-black/65 lg:via-black/45 lg:via-45% lg:to-transparent lg:to-75%" />
          <div className={`${wrap} py-[clamp(40px,5vw,76px)]`}>
            <nav aria-label="Breadcrumb" className="text-[13px] text-white/80">
              <Link href="/" className="text-inherit no-underline hover:text-white">Home</Link>
              <span className="mx-1.5">/</span>
              <span className="text-white">{crumb}</span>
            </nav>
            <h1 className="mt-5 max-w-[22ch] text-[clamp(34px,4.6vw,58px)] font-bold tracking-tight [text-shadow:0_2px_14px_rgb(0_0_0/.55)]">
              {title}
            </h1>
            <p className="mt-4 max-w-[62ch] text-lg text-white [text-shadow:0_1px_8px_rgb(0_0_0/.7)]">
              {intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LeadButton className={btn.light}>Book a free site visit</LeadButton>
              {jumps.map((j) => (
                <a key={j.id} href={`#${j.id}`} className={`${btn.ghost} !text-white !ring-white/60 hover:!ring-white`}>{j.label}</a>
              ))}
            </div>
          </div>
        </section>

        <div className={`${wrap} grid gap-[clamp(44px,5vw,72px)] py-[clamp(44px,5vw,76px)]`}>
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-24">
              <h2 id={`${g.id}-title`} className={h2}>{g.title}</h2>
              <p className={lead}>{g.text}</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((f) => (
                  <FacilityCard key={f.name} f={f} />
                ))}
              </ul>
            </section>
          ))}
          <p className={`${note} max-w-[80ch]`}>
            This is a directory of places in and around our service area. A listing does not mean the place is a Brikon client or partner unless it is marked &ldquo;Served by Brikon&rdquo;. Pictures are illustrations, not photos of the actual sites. Names belong to their owners, and sizes, room and bed counts are approximate.
          </p>
        </div>

        <section className={`${wrap} pb-[clamp(56px,7vw,96px)]`}>
          <div className="flex flex-col gap-6 rounded-3xl bg-navy px-6 py-12 text-white sm:px-12 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-[clamp(26px,3vw,38px)] font-bold">{cta}</h2>
              <p className="mt-3 max-w-[52ch] text-white/80">Tell us where it is and what needs doing. The site visit is free.</p>
            </div>
            <LeadButton className={`${btn.light} flex-none`}>Book a free site visit</LeadButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
