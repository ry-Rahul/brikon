import { cldPoster, cldVideo } from "@/lib/cloudinary";
import { band, wrap } from "@/lib/ui";
import MediaShowcase from "./MediaShowcase";

// Line icons (stroke only), drawn in the muted accent colour
const icons = {
  survey: (
    <>
      <path d="M8 30 L30 12 L52 30" />
      <path d="M13 26 V52 H47 V26" />
      <rect x="25" y="38" width="10" height="14" />
      <rect x="34" y="6" width="9" height="12" />
      <path d="M44 32 h12 v8 h-12z M50 40 v6 h-4 v10" />
    </>
  ),
  protect: (
    <>
      <path d="M32 6 L52 13 V30 C52 43 43 52 32 57 C21 52 12 43 12 30 V13 Z" />
      <path d="M22 31 l7 7 13-14" />
    </>
  ),
  clock: (
    <>
      <circle cx="36" cy="32" r="22" />
      <path d="M36 18 V32 L45 38" />
      <path d="M4 26 H12 M2 34 H10 M6 42 H14" />
    </>
  ),
};

// Service promises shown as highlights. Replace with real figures (e.g. homes painted,
// cities served) once you have them; don't publish numbers you can't back up.
const points: { icon: keyof typeof icons; big: string; text: string }[] = [
  { icon: "survey", big: "Free", text: "Site survey and written quote" },
  { icon: "protect", big: "100%", text: "Furniture and floors covered" },
  { icon: "clock", big: "On time", text: "Schedule fixed before we start" },
];

// Videos from Cloudinary (public IDs). Order = order in the slider. Add or remove freely.
const videos = [
  { id: "video_1", title: "Colour Consultancy", text: "Expert help choosing the right shades for every room." },
  { id: "video4", title: "Expert Painting", text: "Trained painters, a smooth even finish and a clean site." },
  // { id: "dp-new-web", title: "Weather Protection", text: "Coatings that shield your home from rain, heat and damp." },
  { id: "video3", title: "Clean Handover", text: "We cover, paint and clean up, so your home is ready to live in." },
  { id: "Video_2", title: "Flawless, Hassle-Free Painting", text: "We cover, paint and clean up, so your home is ready to live in." },
];

const media = videos.map((v) => ({
  video: cldVideo(v.id),
  poster: cldPoster(v.id),
  thumb: cldPoster(v.id, 240, 240),
  title: v.title,
  text: v.text,
}));

export default function WhyChooseUs() {
  return (
    <section className={band} id="why">
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-center">
          <div>
            <h2 className="text-[clamp(34px,4.2vw,60px)] font-semibold leading-[1] tracking-tight text-[#1f2024]">
              Why
              <br />
              choose us
            </h2>
            <p className="mt-4 text-[clamp(15px,1.3vw,18px)] text-[#6b6f76] max-w-[26ch]">
              Discover what sets Brikon apart from the rest.
            </p>
          </div>

          <ul className="grid gap-5 sm:gap-8 grid-cols-1 sm:grid-cols-3">
            {points.map((p) => (
              <li key={p.big} className="flex items-center gap-4 sm:block">
                <svg
                  viewBox="0 0 64 64"
                  className="flex-none size-[clamp(48px,4.6vw,72px)] text-[#c4b7ab]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {icons[p.icon]}
                </svg>
                <div>
                  <b className="block font-display sm:mt-3 text-[clamp(26px,2.5vw,38px)] font-semibold leading-none text-[#4e4540]">{p.big}</b>
                  <span className="no-wrap block mt-2 text-[clamp(14px,1.15vw,17px)] leading-snug text-[#5e5650] sm:max-w-[16ch]">{p.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <MediaShowcase items={media} />
      </div>
    </section>
  );
}
