import { Logo } from "@/components/Header";
import { PHONE, services } from "@/lib/data";
import { wrap } from "@/lib/ui";
import { BUSINESS } from "@/lib/site";
import { CITIES } from "@/lib/cities";
import { WHATSAPP_ICON, WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/components/WhatsAppButton";

// Add real profile links in place of "#": entries left as "#" are hidden, so the footer never shows dead links. `bg` is each network's brand colour; icons are drawn in white.
// Footer service links open the service's own page; services without one open the booking section
const SERVICE_PAGE: Record<string, string> = {
  interior: "/services/brikon-paints-painting-service/interior-paints-and-textures",
  exterior: "/services/brikon-paints-painting-service/exterior-paints-and-textures",
  waterproof: "/services/waterproofing-solutions",
  wood: "/services/wood-solutions",
  texture: "/services/brikon-paints-painting-service/interior-paints-and-textures",
};

const SOCIAL: { name: string; href: string; bg: string; viewBox?: string; icon: React.ReactNode }[] = [
  {
    name: "Facebook",
    href: BUSINESS.facebook,
    bg: "bg-[#1877F2]",
    icon: <path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z" />,
  },
  {
    name: "Instagram",
    href: BUSINESS.instagram,
    bg: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r=".7" fill="currentColor" stroke="none" />
      </g>
    ),
  },
  {
    name: "YouTube",
    href: BUSINESS.youtube,
    bg: "bg-[#FF0000]",
    icon: (
      <>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="currentColor" />
        <path d="M10 9.2v5.6l5-2.8z" fill="#FF0000" />
      </>
    ),
  },
  {
    name: "X (Twitter)",
    href: BUSINESS.x,
    bg: "bg-black ring-1 ring-white/25",
    icon: <path fill="currentColor" d="M17.3 3.5h3l-6.6 7.6 7.8 9.4h-6.1l-4.8-5.9-5.5 5.9h-3l7.1-8.1L1.8 3.5H8l4.3 5.4zm-1 15.2h1.7L7.1 5.2H5.3z" />,
  },
  {
    name: "Pinterest",
    href: "#",
    bg: "bg-[#E60023]",
    icon: (
      <path
        fill="currentColor"
        d="M12 2.5a9.5 9.5 0 0 0-3.5 18.3c-.1-.8-.2-1.9 0-2.8l1.2-5.1s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.4-.3 1 .5 1.8 1.5 1.8 1.8 0 3.1-1.9 3.1-4.6 0-2.4-1.7-4.1-4.2-4.1-2.9 0-4.6 2.2-4.6 4.4 0 .9.3 1.8.8 2.3l.1.3-.3 1.1c0 .2-.2.3-.4.2-1.3-.6-2.1-2.5-2.1-4 0-3.2 2.4-6.2 6.8-6.2 3.6 0 6.3 2.5 6.3 5.9 0 3.6-2.2 6.4-5.4 6.4-1 0-2-.5-2.4-1.2l-.6 2.5c-.2.9-.9 2.1-1.3 2.8A9.5 9.5 0 1 0 12 2.5z"
      />
    ),
  },
  {
    name: "WhatsApp",
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    bg: "bg-[#25D366]",
    viewBox: "0 0 32 32",
    icon: <path fill="currentColor" d={WHATSAPP_ICON} />,
  },
];

const explore = [
  ["Painting quotation", "/resources/tools/paint-quotation"],
  ["Our process", "/#process"],
  ["Why choose us", "/#why"],
  ["FAQs", "/#faq"],
  ["Book a free site visit", "/#book"],
];

const heading = "text-white text-[13px] font-semibold uppercase tracking-[.12em] mb-4";
const link = "no-underline text-[#aebfd6] transition hover:text-white";

const Icon = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="flex-none mt-0.5 text-[#9cc6ec]">
    <path d={d} />
  </svg>
);

// Site footer, shared by every page. Links start with "/" so they also work from inner pages.
export default function Footer() {
  const tel = `tel:${PHONE.replace(/\s/g, "")}`;
  return (
    <footer className="bg-[#0b1a33] text-[#aebfd6] text-[15px]">
      <div className={wrap}>
        {/* Call to action strip */}
        <div className="flex flex-col gap-5 py-10 border-b border-white/10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-[clamp(22px,2.2vw,30px)] font-semibold leading-tight text-white">Ready to give your home a fresh look?</p>
            <p className="mt-1.5 text-[15px]">Book a free site visit and get an itemised quote, with no obligation.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/#book" className="inline-flex items-center h-12 px-6 rounded-full bg-white text-navy font-semibold no-underline transition hover:-translate-y-px hover:shadow-[0_10px_24px_rgb(0_0_0/.25)]">
              Book a free site visit
            </a>
            <a href={tel} className="inline-flex items-center h-12 px-6 rounded-full border border-white/30 text-white font-semibold no-underline transition hover:bg-white/10">
              Call {PHONE}
            </a>
          </div>
        </div>

        {/* Main columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Logo dark />
            <p className="mt-4 max-w-[34ch] leading-relaxed">
              Paints, colours and complete home painting services for Indian homes. Build without doubt.
            </p>
            <ul className="flex flex-wrap gap-2.5 mt-6" aria-label="Brikon Home Painting on social media">
              {SOCIAL.filter((s) => s.href !== "#").map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    aria-label={s.name}
                    title={s.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`grid place-items-center size-10 rounded-full text-white shadow-[0_6px_16px_rgb(0_0_0/.25)] transition hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_10px_22px_rgb(0_0_0/.35)] ${s.bg}`}
                  >
                    <svg width="19" height="19" viewBox={s.viewBox ?? "0 0 24 24"} aria-hidden>{s.icon}</svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Services">
            <h3 className={heading}>Services</h3>
            <ul className="grid gap-2.5">
              {services.map((s) => (
                <li key={s.id}><a href={SERVICE_PAGE[s.id] ?? "/#book-service"} className={link}>{s.name}</a></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore">
            <h3 className={heading}>Explore</h3>
            <ul className="grid gap-2.5">
              {explore.map(([t, h]) => (
                <li key={h}><a href={h} className={link}>{t}</a></li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <h3 className={heading}>Contact us</h3>
            <ul className="grid gap-3.5">
              <li className="flex gap-3">
                <Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                <a href={tel} className={`${link} text-white font-semibold`}>{PHONE}</a>
              </li>
              <li className="flex gap-3">
                <Icon d="M3 6h18v12H3zM3 7l9 6 9-6" />
                <a href={`mailto:${BUSINESS.email}`} className={link}>{BUSINESS.email}</a>
              </li>
              <li className="flex gap-3">
                <Icon d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" />
                <span>
                  Noida &amp; NCR:{" "}
                  {CITIES.map((c, i) => (
                    <span key={c.slug}>
                      {i > 0 && ", "}
                      <a href={`/${c.slug}`} className={link}>{c.name}</a>
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Icon d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" />
                <span>Mon–Sat, 9 am to 7 pm</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 py-6 border-t border-white/10 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Brikon Home Painting. All rights reserved.</span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><a href="/privacy-policy" className={link}>Privacy Policy</a></li>
            <li><a href="/terms-and-conditions" className={link}>Terms &amp; Conditions</a></li>
            <li><a href="/#top" className={link}>Back to top ↑</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
