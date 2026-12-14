"use client";
import { useEffect, useRef, useState } from "react";
import type { JOB, SPACE } from "@/lib/pricing";
import { LOCAL_PAINTER_OPTIONS, START_OPTIONS, validateLead, type LeadErrors, type LeadFields } from "@/lib/lead";
import { wrap } from "@/lib/ui";

type Job = keyof typeof JOB;
type Space = keyof typeof SPACE;

const STEPS = 2; // form steps; step 3 is the thank-you message

// Left-hand title for each step: [gold line, cream line, text below]
const TITLES: Record<number, [string, string, string]> = {
  1: ["Painting Quotation", "Calculator", "Fill in your details and get a personalised quotation for Brikon painting services."],
  2: ["Your quotation", "is almost ready", "Share your details and our painting expert will prepare a quotation for your home."],
  3: ["Request", "received", "Sit back and relax. Our team will take it from here."],
};

const q = "text-[clamp(17px,1.5vw,21px)] font-medium leading-tight text-white";
const err = "block text-[13px] text-[#ffb4a8] mt-1.5";
const darkField =
  "w-full max-w-[420px] h-12 px-4 rounded-lg border border-white/50 bg-white/10 text-white text-base placeholder:text-white/70 transition focus:border-[#f0c27b] focus:ring-[3px] focus:ring-[#f0c27b]/25";
const whiteField =
  "w-full h-12 px-4 rounded-md bg-white text-ink text-base placeholder:text-[#7d8590] border border-transparent transition focus:border-[#f0c27b] focus:ring-[3px] focus:ring-[#f0c27b]/40";
const primary =
  "group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#f0c27b] text-[#2b2547] text-[15px] font-semibold cursor-pointer transition hover:-translate-y-px hover:shadow-[0_10px_24px_rgb(0_0_0/.25)]";
const back = "h-12 px-6 text-[15px] rounded-full border border-white/50 text-white font-semibold cursor-pointer transition hover:bg-white/10";

const Arrow = () => (
  <svg className="transition-transform group-hover:translate-x-1" width="20" height="20" viewBox="0 0 24 24" aria-hidden>
    <path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Radios<T extends string>({ name, opts, v, on, small = false }: { name: string; opts: readonly T[]; v: string; on: (x: T) => void; small?: boolean }) {
  return (
    <div className={`flex flex-wrap ${small ? "gap-x-7 gap-y-2 mt-2.5" : "gap-x-8 gap-y-2.5 mt-3"}`}>
      {opts.map((o) => (
        <label key={o} className={`inline-flex items-center cursor-pointer text-white ${small ? "gap-2 text-[14px]" : "gap-2.5 text-[16px]"}`}>
          <input type="radio" name={name} checked={v === o} onChange={() => on(o)} className={`${small ? "size-[18px]" : "size-5"} accent-[#f0c27b] cursor-pointer`} />
          {o}
        </label>
      ))}
    </div>
  );
}

const emptyLead: LeadFields & { whatsapp: boolean } = { name: "", email: "", phone: "", pin: "", start: "", localPainter: "", whatsapp: true };

export default function QuotationTool() {
  const [step, setStep] = useState(1);
  // Step 1
  const [job, setJob] = useState<Job | "">("");
  const [space, setSpace] = useState<Space | "">("");
  const [area, setArea] = useState("");
  const [stepErr, setStepErr] = useState<Record<string, string>>({});
  // Step 2
  const [lead, setLead] = useState(emptyLead);
  const [leadErr, setLeadErr] = useState<LeadErrors>({});
  const top = useRef<HTMLElement>(null);

  // On a new step, bring the section's top back into view if the user has scrolled past it (common on phones)
  const first = useRef(true);
  useEffect(() => {
    if (first.current) return void (first.current = false);
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth" });
  }, [step]);

  const setL = <K extends keyof typeof lead>(k: K, v: (typeof lead)[K]) => {
    setLead((p) => ({ ...p, [k]: v }));
    setLeadErr((e) => {
      if (!(k in e)) return e;
      const { [k as keyof LeadErrors]: _, ...rest } = e;
      return rest;
    });
  };

  function submitProject(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!job) e.job = "Please choose a type of project";
    if (!space) e.space = "Please choose interior or exterior";
    const a = Number(area);
    if (!a || a < 100 || a > 20000) e.area = "Enter an area between 100 and 20,000 sq ft";
    setStepErr(e);
    if (!Object.keys(e).length) setStep(2);
  }

  function submitLead(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validateLead(lead);
    setLeadErr(e);
    if (Object.keys(e).length) return;
    // TODO: send `lead` plus the project details (job, space, area) to your backend or CRM here.
    setStep(3);
  }

  function restart() {
    setStep(1);
    setStepErr({});
    setLeadErr({});
  }

  const [gold, cream, sub] = TITLES[step];

  return (
    <section ref={top} className="relative overflow-hidden scroll-mt-[72px] bg-[#35304f] bg-[radial-gradient(ellipse_at_20%_20%,#4a4370_0%,transparent_60%),radial-gradient(ellipse_at_90%_90%,#2a2542_0%,transparent_55%)]">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16 items-center py-[clamp(36px,5vw,72px)]`}>
        {/* Left: title changes with each step */}
        <div key={step} className="animate-fade-in">
          <h1 className="text-[clamp(30px,3.2vw,46px)] font-semibold leading-[1.1] tracking-tight">
            <span className="text-[#f0c27b]">{gold}</span>
            <br />
            <span className="text-[#fbe6c2]">{cream}</span>
          </h1>
          <p className="mt-4 text-[clamp(15px,1.2vw,18px)] leading-snug text-white/85 max-w-[34ch]">{sub}</p>
        </div>

        {/* Right: current step */}
        <div aria-live="polite">
          {step <= STEPS && (
            <p className="text-[14px] text-white/80 mb-5">
              Step {String(step).padStart(2, "0")} of {String(STEPS).padStart(2, "0")}
            </p>
          )}

          {step === 1 && (
            <form onSubmit={submitProject} noValidate className="grid gap-7">
              <fieldset>
                <legend className={q}>Select your type of project *</legend>
                <Radios name="job" opts={["Fresh paint", "Repaint"] as Job[]} v={job} on={setJob} />
                {stepErr.job && <span className={err}>{stepErr.job}</span>}
              </fieldset>
              <fieldset>
                <legend className={q}>Select the space *</legend>
                <Radios name="space" opts={["Interior", "Exterior"] as Space[]} v={space} on={setSpace} />
                {stepErr.space && <span className={err}>{stepErr.space}</span>}
              </fieldset>
              <div>
                <label htmlFor="qt-area" className={`${q} block`}>Enter carpet area in SQFT *</label>
                <input id="qt-area" className={`${darkField} mt-3`} inputMode="numeric" placeholder="Area in square foot" value={area} onChange={(e) => setArea(e.target.value.replace(/\D/g, "").slice(0, 5))} />
                {stepErr.area && <span className={err}>{stepErr.area}</span>}
              </div>
              <div>
                <button type="submit" className={primary}>Calculate now <Arrow /></button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={submitLead} noValidate className="grid gap-5 animate-fade-in">
              <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                <div>
                  <input aria-label="Full name" className={whiteField} placeholder="Your Full Name" autoComplete="name" value={lead.name} onChange={(e) => setL("name", e.target.value)} />
                  {leadErr.name && <span className={err}>{leadErr.name}</span>}
                </div>
                <div>
                  <input aria-label="Email" type="email" className={whiteField} placeholder="Eg: myname@gmail.com" autoComplete="email" value={lead.email} onChange={(e) => setL("email", e.target.value)} />
                  {leadErr.email && <span className={err}>{leadErr.email}</span>}
                </div>
                <div>
                  <div className="flex h-12 rounded-md bg-white border border-transparent focus-within:border-[#f0c27b] focus-within:ring-[3px] focus-within:ring-[#f0c27b]/40">
                    <span className="flex items-center pl-4 pr-3 my-3 border-r border-line text-ink">+91</span>
                    <input aria-label="Mobile number" className="min-w-0 flex-1 px-3 bg-transparent text-ink text-base placeholder:text-[#7d8590] outline-none" placeholder="10 digits" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={lead.phone} onChange={(e) => setL("phone", e.target.value.replace(/\D/g, ""))} />
                  </div>
                  {leadErr.phone && <span className={err}>{leadErr.phone}</span>}
                </div>
                <div>
                  <input aria-label="Pin code" className={whiteField} placeholder="6 digit PIN code" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={lead.pin} onChange={(e) => setL("pin", e.target.value.replace(/\D/g, ""))} />
                  {leadErr.pin && <span className={err}>{leadErr.pin}</span>}
                </div>
              </div>

              <label className="inline-flex items-center gap-3 cursor-pointer text-[14px] text-white">
                <input type="checkbox" checked={lead.whatsapp} onChange={(e) => setL("whatsapp", e.target.checked)} className="size-5 accent-[#f0c27b] cursor-pointer" />
                Get updates on WhatsApp
              </label>

              <div className="grid gap-5 sm:grid-cols-[auto_auto] sm:justify-start sm:gap-x-12">
                <fieldset>
                  <legend className="text-[15px] font-semibold text-white">When do you plan to start with the painting? <span className="text-[#ff8a7a]">*</span></legend>
                  <Radios small name="qt-start" opts={START_OPTIONS} v={lead.start} on={(x) => setL("start", x)} />
                  {leadErr.start && <span className={err}>{leadErr.start}</span>}
                </fieldset>
                <fieldset>
                  <legend className="text-[15px] font-semibold text-white">Is there a local painter hired? <span className="text-[#ff8a7a]">*</span></legend>
                  <Radios small name="qt-local" opts={LOCAL_PAINTER_OPTIONS} v={lead.localPainter} on={(x) => setL("localPainter", x)} />
                  {leadErr.localPainter && <span className={err}>{leadErr.localPainter}</span>}
                </fieldset>
              </div>

              <p className="text-[12.5px] leading-snug text-white/75">
                By proceeding, I authorise Brikon Paints and its partners to contact me via WhatsApp, phone calls, SMS and e-mail, and I agree
                to the <a href="#" className="text-[#cbbcff] underline">Terms &amp; Conditions</a> and <a href="#" className="text-[#cbbcff] underline">Privacy Policy</a>.
              </p>

              <div className="flex flex-col-reverse gap-3 mt-2 sm:flex-row sm:justify-between sm:items-center">
                <button type="button" onClick={() => setStep(1)} className={back}>Back</button>
                <button type="submit" className={primary}>Submit <Arrow /></button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-white animate-fade-in">
              <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden>
                <circle cx="28" cy="28" r="28" fill="#f0c27b" />
                <path d="M17 29l7 7 15-16" stroke="#2b2547" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h2 className="mt-5 text-[clamp(22px,2vw,28px)] font-semibold">Thank you, {lead.name.trim().split(" ")[0]}!</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/85 max-w-[54ch]">
                We have received your request. One of our painting executives will call you shortly on{" "}
                <b className="text-white">+91 {lead.phone}</b> to understand your requirements, answer your questions and schedule a{" "}
                <b className="text-white">free site visit</b> at a time that suits you.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-white/85 max-w-[54ch]">
                During the visit, our expert will measure your walls, check their condition and share an exact, itemised quotation. There is
                no obligation to go ahead.
              </p>

              {/* {lead.whatsapp && <p className="mt-4 text-[13px] text-white/70">We will also send updates to you on WhatsApp.</p>} */}

              {/* <div className="flex flex-wrap gap-3 mt-7">
                <a href="/" className={`${primary} no-underline`}>Back to home <Arrow /></a>
                <button type="button" onClick={restart} className={back}>Submit another request</button>
              </div> */}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
