import { cldPoster, cldVideo } from "@/lib/cloudinary";

const VIDEO_ID = "woodBackground"; // Cloudinary: wood kitchen video

/** Full-width video banner with a centred title and an "Explore Now" button. */
export default function WoodHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1d2a22] text-white">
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
      {/* Soft shade behind the text so it reads on light parts of the video */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/.38),rgb(0_0_0/.12)_70%)]" />

      <div className="mx-auto flex min-h-[460px] max-w-[900px] flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[600px] lg:min-h-[min(calc(100svh-108px),820px)]">
        <h1 className="font-semibold leading-[1.05] tracking-tight text-[clamp(38px,6.4vw,84px)] [text-shadow:0_4px_24px_rgb(0_0_0/.35)]">
          Wood Polish Services
          <br />
          in Noida
        </h1>
        <a
          href="#wood-finishes"
          className="mt-10 inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full border-2 border-white/90 px-8 text-[17px] font-semibold text-white no-underline backdrop-blur-[2px] transition hover:bg-white hover:text-ink"
        >
          Explore Now
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
            <path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
