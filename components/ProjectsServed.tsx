import Image from "next/image";
import { COMMERCIAL_CLIENTS, HAPPY_CUSTOMERS, RESIDENTIAL_CLIENTS, type Client } from "@/lib/projects";

const LABEL = "bg-gradient-to-r from-[#e0705c] to-[#ec8a5f] text-white shadow-[0_14px_34px_rgb(224_112_92/.35)]";

function Logo({ c }: { c: Client }) {
  return (
    <li className="flex h-[96px] w-[200px] flex-none items-center justify-center px-4 sm:h-[120px] sm:w-[240px]">
      {c.logo ? (
        <span className="relative block size-full">
          <Image src={c.logo} alt={c.name} fill sizes="240px" className="object-contain transition duration-300 hover:scale-105" />
        </span>
      ) : (
        <span className="grid size-full place-items-center rounded-2xl border border-line bg-cream-2 px-4 text-center font-display text-[17px] font-bold leading-tight text-navy">{c.name}</span>
      )}
    </li>
  );
}

/** One endlessly scrolling row of logos. The list is drawn twice so it loops without a gap; the copy is hidden from screen readers. */
function Row({ clients, reverse = false }: { clients: Client[]; reverse?: boolean }) {
  // Repeat short lists so one copy is wider than the screen
  const base = clients.length ? Array.from({ length: Math.max(1, Math.ceil(8 / clients.length)) }, () => clients).flat() : [];
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]">
      <div className={`flex w-max gap-6 ${reverse ? "animate-marquee-rev" : "animate-marquee"} group-hover:[animation-play-state:paused] motion-reduce:animate-none`}>
        <ul className="flex gap-6">
          {base.map((c, i) => (
            <Logo key={`a-${c.name}-${i}`} c={c} />
          ))}
        </ul>
        <ul aria-hidden className="flex gap-6">
          {base.map((c, i) => (
            <Logo key={`b-${c.name}-${i}`} c={c} />
          ))}
        </ul>
      </div>
    </div>
  );
}

/** "Projects We Served In": two rows of client logos (residential and commercial) with coloured labels. Data lives in lib/projects.ts. */
export default function ProjectsServed() {
  if (!RESIDENTIAL_CLIENTS.length && !COMMERCIAL_CLIENTS.length) return null;
  return (
    <section aria-labelledby="projects-served" className="overflow-hidden py-[clamp(40px,6vw,80px)]">
      <h2 id="projects-served" className="sr-only">
        Projects we have served
      </h2>
      <div className="grid grid-cols-1 gap-[clamp(28px,5vw,72px)]">
        {RESIDENTIAL_CLIENTS.length > 0 && (
          <div className="relative grid min-w-0 grid-cols-1 gap-4 lg:block">
            <div className={`relative z-10 w-fit rounded-r-2xl px-6 py-5 sm:px-9 sm:py-7 lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 ${LABEL}`}>
              <p className="font-display text-[clamp(22px,2.6vw,38px)] font-bold leading-tight">Projects We Served In</p>
              {HAPPY_CUSTOMERS && <p className="mt-1 font-display text-[clamp(17px,1.9vw,28px)] font-semibold">{HAPPY_CUSTOMERS} Happy Customers</p>}
            </div>
            <div className="lg:pl-[clamp(320px,30vw,460px)]">
              <Row clients={RESIDENTIAL_CLIENTS} />
            </div>
          </div>
        )}

        {COMMERCIAL_CLIENTS.length > 0 && (
          <div className="relative grid min-w-0 grid-cols-1 gap-4 lg:block">
            <div className={`relative z-10 ml-auto w-fit rounded-l-2xl px-6 py-5 sm:px-9 sm:py-6 lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 ${LABEL}`}>
              <p className="font-display text-[clamp(22px,2.6vw,38px)] font-bold leading-tight">Commercial Projects</p>
            </div>
            <div className="lg:pr-[clamp(300px,26vw,420px)]">
              <Row clients={COMMERCIAL_CLIENTS} reverse />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
