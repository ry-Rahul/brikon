import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import { PHONE } from "@/lib/data";
import { BUSINESS } from "@/lib/site";
import { GRIEVANCE_OFFICER, PRIVACY, PRIVACY_PATH, TERMS_PATH, type LegalDoc } from "@/lib/legal";
import { wrap } from "@/lib/ui";

// "a **b** [c](/d)" -> ["a ", <strong>b</strong>, " ", <Link>c</Link>]
const rich = (s: string) =>
  s.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <Link key={i} href={link[2]} className="font-medium text-brand underline underline-offset-2 hover:text-navy">
          {link[1]}
        </Link>
      );
    const bold = part.match(/^\*\*(.+?)\*\*$/);
    return bold ? <strong key={i} className="font-semibold text-ink">{bold[1]}</strong> : part;
  });

const longDate = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/** Terms & Conditions and Privacy Policy: title band, contents list, numbered sections and a contact box. */
export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const isPrivacy = doc === PRIVACY;
  const other = isPrivacy ? { href: TERMS_PATH, label: "Terms & Conditions" } : { href: PRIVACY_PATH, label: "Privacy Policy" };
  const tel = PHONE.replace(/\s/g, "");

  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <section className="relative isolate overflow-hidden bg-[#2b2b2b] text-white">
          {/* Small, low-quality webp (about 40 KB): only a backdrop behind the title */}
          <Image src={doc.bg} alt={doc.bgAlt} fill priority sizes="100vw" className="-z-10 object-cover object-[70%_50%] lg:object-center" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/60 to-black/35 lg:from-black/70 lg:via-black/50 lg:via-45% lg:to-transparent lg:to-80%" />
          <div className={`${wrap} py-[clamp(44px,6vw,96px)]`}>
            <nav aria-label="Breadcrumb" className="text-[13px] text-white/80">
              <Link href="/" className="text-inherit no-underline hover:text-white">Home</Link>
              <span className="mx-1.5">/</span>
              <span className="text-white">{doc.title}</span>
            </nav>
            <h1 className="mt-5 text-[clamp(34px,4.6vw,56px)] font-bold tracking-tight [text-shadow:0_2px_14px_rgb(0_0_0/.55)]">{doc.title}</h1>
            <p className="mt-3 text-[14px] font-semibold text-[#f3d9a4] [text-shadow:0_1px_8px_rgb(0_0_0/.7)]">Last updated: {longDate(doc.updated)}</p>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-white [text-shadow:0_1px_8px_rgb(0_0_0/.7)]">{doc.intro}</p>
          </div>
        </section>

        <div className={`${wrap} grid gap-10 py-[clamp(40px,5vw,72px)] lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16`}>
          {/* Contents: a box above the text on phones, a sticky list beside it on large screens */}
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-line bg-cream-2 p-5 lg:border-0 lg:bg-transparent lg:p-0">
              <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-mute">On this page</p>
              <ol className="mt-3 grid gap-1.5 text-[15px]">
                {doc.sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="flex gap-2 text-ink no-underline hover:text-brand">
                      <span className="w-6 flex-none text-mute">{i + 1}.</span>
                      {s.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#contact-us" className="flex gap-2 text-ink no-underline hover:text-brand">
                    <span className="w-6 flex-none text-mute">{doc.sections.length + 1}.</span>
                    {isPrivacy ? "Grievance Officer & contact" : "Contact us"}
                  </a>
                </li>
              </ol>
            </div>
          </nav>

          <article className="max-w-[78ch]">
            {doc.sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 border-b border-line py-7 first:pt-0">
                <h2 className="text-[clamp(21px,2vw,26px)] font-bold">
                  <span className="mr-2 text-brand">{i + 1}.</span>
                  {s.title}
                </h2>
                <div className="mt-3 grid gap-3 text-[16.5px] leading-[1.75] text-[#3d4652]">
                  {s.body.map((b, j) =>
                    Array.isArray(b) ? (
                      <ul key={j} className="grid list-disc gap-2 pl-6 marker:text-brand">
                        {b.map((li, k) => (
                          <li key={k}>{rich(li)}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={j}>{rich(b)}</p>
                    )
                  )}
                </div>
              </section>
            ))}

            <section id="contact-us" className="scroll-mt-28 pt-8">
              <h2 className="text-[clamp(21px,2vw,26px)] font-bold">
                <span className="mr-2 text-brand">{doc.sections.length + 1}.</span>
                {isPrivacy ? "Grievance Officer & contact" : "Contact us"}
              </h2>
              <p className="mt-3 text-[16.5px] leading-[1.75] text-[#3d4652]">
                {isPrivacy
                  ? "For questions about this policy, to use your rights, or to make a complaint about how your information is handled, contact our Grievance Officer. We aim to reply within 30 days."
                  : "If you have a question about these terms or a complaint about our work, please get in touch."}
              </p>
              <address className="mt-5 grid gap-1.5 rounded-2xl border border-line bg-cream-2 p-6 text-[16px] not-italic leading-relaxed">
                <strong className="text-ink">
                  {isPrivacy ? (GRIEVANCE_OFFICER.name ? `${GRIEVANCE_OFFICER.name}, Grievance Officer` : "Grievance Officer") : "Brikon Home Painting"}
                </strong>
                {isPrivacy && <span>Brikon Home Painting</span>}
                <span>
                  {BUSINESS.street}, {BUSINESS.city}, {BUSINESS.region} {BUSINESS.postalCode}
                </span>
                <span>
                  Email:{" "}
                  <a href={`mailto:${isPrivacy ? GRIEVANCE_OFFICER.email : BUSINESS.email}`} className="text-brand underline underline-offset-2">
                    {isPrivacy ? GRIEVANCE_OFFICER.email : BUSINESS.email}
                  </a>
                </span>
                <span>
                  Phone:{" "}
                  <a href={`tel:${tel}`} className="text-brand underline underline-offset-2">
                    {PHONE}
                  </a>{" "}
                  (Mon–Sat, 9 am to 7 pm)
                </span>
              </address>
              <p className="mt-6 text-[15px] text-mute">
                See also our{" "}
                <Link href={other.href} className="font-medium text-brand underline underline-offset-2 hover:text-navy">
                  {other.label}
                </Link>
                .
              </p>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
