"use client";
import { cldPoster, cldVideo } from "@/lib/cloudinary";
import { openLeadForm } from "@/lib/lead";

const VIDEO_ID = "dp-new-web"; // Cloudinary: Weather Protection video

/** Full-width video banner: Brikon logo, title in a house outline, and two buttons. */
export default function WaterproofHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#06122b] text-white">
      <video
        className="absolute inset-0 -z-20 size-full object-cover"
        src={cldVideo(VIDEO_ID)}
        poster={cldPoster(VIDEO_ID)}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      />
      {/* Darkens the video so the text stays readable */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(6_18_43/.45),rgb(6_18_43/.85))]" />

      <div className="mx-auto flex min-h-[560px] sm:min-h-[640px] lg:min-h-[720px] max-w-[900px] flex-col items-center justify-center px-4 py-16 text-center">
        {/* Title framed by a house outline */}
        <div className="relative w-full max-w-[640px] px-6 pb-8 pt-16 sm:px-12 sm:pb-10 sm:pt-20">
          <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 640 340" preserveAspectRatio="none" fill="none">
            <path d="M8 332V78L320 8l312 70v254z" stroke="white" strokeWidth="6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG logo */}
          <img src="/svgs/logo.svg" alt="Brikon Home Paintingainting" width={884} height={360} className="relative mx-auto h-[56px] sm:h-[72px] w-auto -my-2 brightness-0 invert" />
          {/* Decorative title artwork; the page's real heading (H1) is the line below the frame */}
          <div aria-hidden className="relative mt-3 font-sans font-bold leading-[1.02] tracking-tight">
            <span className="block text-[clamp(34px,7vw,72px)]">
              DAMP PR
              <span className="relative inline-block">
                O
                {/* water drop inside the O */}
                <svg aria-hidden viewBox="0 0 24 24" className="absolute left-1/2 top-1/2 size-[0.32em] -translate-x-1/2 -translate-y-1/2 text-[#7cc4f5]" fill="currentColor">
                  <path d="M12 2s7 8.2 7 13a7 7 0 1 1-14 0c0-4.8 7-13 7-13z" />
                </svg>
              </span>
              OF
            </span>
            <span className="block text-[clamp(32px,6.4vw,66px)] font-medium tracking-wide">SOLUTIONS</span>
          </div>
        </div>

        <h1 className="mt-8 text-[clamp(22px,3vw,34px)] font-semibold">Waterproofing Services in Noida</h1>
        <p className="mt-2 text-[clamp(16px,2vw,22px)] font-medium">One stop solution for leak free homes</p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <a
            href="#identify"
            className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-[#f2b53c] px-8 text-[17px] font-semibold text-ink no-underline transition hover:-translate-y-px hover:brightness-105"
          >
            Explore solutions
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />
              <path d="M8.5 12l2.5 2.5 4.5-5" strokeLinecap="round" />
            </svg>
          </a>
          <button
            type="button"
            onClick={openLeadForm}
            className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full border-2 border-white/80 px-8 text-[17px] font-semibold text-white cursor-pointer transition hover:bg-white hover:text-ink"
          >
            Book free consultation
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
              <path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
