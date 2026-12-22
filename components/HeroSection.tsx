"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import BookingForm from "@/components/BookingForm";
import HeroVideo from "@/components/HeroVideo";
import { cldVideo } from "@/lib/cloudinary";
import { wrap } from "@/lib/ui";

const THANKS_VIDEO_ID = "Brikon_Experience_16s_normal_speed_1080p"; // Cloudinary: shown after the hero form is sent

// Height follows the screen width, but on large screens never more than the window height minus 184px
// (header + a strip of the next section), so wide but short laptop screens look like a 13" MacBook
const heroH = "lg:aspect-auto lg:h-[min(41.65vw,max(calc(100svh-184px),380px))]";

type Lead = { name: string; phone: string };

/**
 * Home page hero: looping video banner with the site-inspection form overlapping its bottom edge on desktop.
 * Once the form is sent, both are replaced by a thank-you screen (message + muted video); its close
 * button (or Esc) brings back the banner and an empty form.
 */
export default function HeroSection() {
  const [lead, setLead] = useState<Lead | null>(null);
  // Changing the key gives a fresh, empty form after the thank-you screen is closed
  const [formKey, setFormKey] = useState(0);
  const box = useRef<HTMLElement>(null);

  const close = useCallback(() => {
    setLead(null);
    setFormKey((k) => k + 1);
  }, []);

  if (lead) return <ThankYou lead={lead} onClose={close} />;

  return (
    <section ref={box} className="relative">
      <div className={`absolute inset-x-0 top-0 aspect-[2000/833] ${heroH} overflow-hidden bg-navy`}>
        <HeroVideo />
      </div>

      <div className={`${wrap} relative z-[2] grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-12`}>
        {/* Empty column: keeps the photo visible beside the form */}
        <div aria-hidden className={`aspect-[2000/833] -mx-4 lg:mx-0 ${heroH}`} />

        {/* Space above the form: 56px, less on short windows (see BookingForm) */}
        <div className="lg:pt-[clamp(24px,calc(30.77svh_-_185.2px),56px)] pb-4">
          <BookingForm key={formKey} onSent={setLead} />
        </div>
      </div>
    </section>
  );
}

/** Shown in place of the hero after the form is sent: a short message beside the thank-you video (always muted). */
function ThankYou({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const box = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const first = lead.name.split(/\s+/)[0];

  useEffect(() => {
    box.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    closeBtn.current?.focus({ preventScroll: true });
    const v = video.current;
    if (v) {
      v.muted = true; // never any sound
      v.play().catch(() => {});
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <section
      ref={box}
      aria-labelledby="ty-title"
      className="relative isolate scroll-mt-[61px] overflow-hidden bg-[radial-gradient(120%_90%_at_75%_40%,#c9a477_0%,#8a6440_45%,#3a2716_100%)] text-white"
    >
      {/* Soft light and texture so the backdrop feels like a warm painted wall */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_15%_20%,rgb(255_236_205/.22),transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/35 to-transparent" />

      <div className={`${wrap} grid items-center gap-6 py-6 sm:py-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12 lg:py-0 ${heroH} motion-safe:animate-[ty-in_.6s_ease-out]`}>
        <div className="order-2 lg:order-1">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[13px] font-semibold tracking-wide ring-1 ring-white/30 backdrop-blur-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
              <circle cx="12" cy="12" r="11" fill="#f2b046" />
              <path d="M7 12.5l3.2 3.2L17 9" stroke="#1f1f1f" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Request received
          </p>
          <h2 id="ty-title" className="mt-4 text-[clamp(30px,3.6vw,52px)] font-bold leading-[1.05] tracking-tight [text-shadow:0_2px_18px_rgb(0_0_0/.25)]">
            Thank you{first ? `, ${first}` : ""}!
          </h2>
          <p className="mt-4 max-w-[42ch] text-[clamp(16px,1.25vw,19px)] leading-relaxed text-white/90">
            Our painting expert will call you on <strong className="font-semibold text-white">+91 {lead.phone}</strong> shortly to fix your free site
            inspection.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f2b046] px-6 py-3 text-[15px] font-bold text-[#1f1f1f] shadow-[0_10px_24px_rgb(0_0_0/.25)] transition hover:-translate-y-px hover:bg-[#eaa531]"
          >
            Back to home
          </button>
        </div>

        <div className="order-1 lg:order-2 lg:flex lg:h-full lg:items-center lg:py-8">
          <video
            ref={video}
            className="aspect-video w-full rounded-2xl bg-[#3a2716] object-cover shadow-[0_30px_70px_rgb(0_0_0/.45)] ring-1 ring-white/25 lg:max-h-full lg:w-auto lg:max-w-full"
            src={cldVideo(THANKS_VIDEO_ID, 1280)}
            muted
            playsInline
            autoPlay
            preload="auto"
            aria-label="Thank you for choosing Brikon"
          />
        </div>
      </div>

      <button
        ref={closeBtn}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-3 top-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/40 backdrop-blur-md transition hover:rotate-90 hover:bg-white/25 sm:right-5 sm:top-5 sm:size-11"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </button>
    </section>
  );
}
