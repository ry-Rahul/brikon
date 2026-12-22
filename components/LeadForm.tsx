"use client";
import { useState } from "react";
import { ModalClose } from "@/components/modal";
import { PHONE } from "@/lib/data";
import { LOCAL_PAINTER_OPTIONS, START_OPTIONS, sendLead, validateLead, type LeadErrors, type LeadFields } from "@/lib/lead";

const empty: LeadFields & { whatsapp: boolean } = { name: "", email: "", phone: "", pin: "", start: "", localPainter: "", whatsapp: true };

const field =
  "w-full h-[42px] px-3 text-base sm:text-[14px] rounded-md border border-[#c9ccd1] bg-white text-ink placeholder:text-[#8a8f96] transition focus:border-brand focus:ring-[3px] focus:ring-brand/15";
const lbl = "block text-[13px] text-black mb-1";
const req = <span className="text-[#d0312d]"> *</span>;
const opt = <span className="font-normal text-[#8a8f96]"> (optional)</span>;
const err = "block text-[11px] text-[#d0312d] mt-0.5";

function IndiaFlag() {
  return (
    <svg width="22" height="15" viewBox="0 0 30 20" aria-hidden className="rounded-[2px]">
      <rect width="30" height="6.67" fill="#ff9933" />
      <rect y="6.67" width="30" height="6.67" fill="#fff" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.4" fill="none" stroke="#000080" strokeWidth=".8" />
    </svg>
  );
}

/**
 * State of the "Let our experts help you!" lead form. Kept in the parent (not in <LeadForm />)
 * so a popup can close and reopen without losing what was typed.
 */
export function useLeadForm() {
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  // Update a field and clear its error message straight away
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    setErrors((e) => {
      if (!(k in e)) return e;
      const { [k as keyof LeadErrors]: _, ...rest } = e;
      return rest;
    });
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const er = validateLead(f);
    setErrors(er);
    if (Object.keys(er).length) return;
    // Save the lead to the Google Sheet (same API as the site inspection form)
    setSending(true);
    setFailed(false);
    const ok = await sendLead({ name: f.name, email: f.email, phone: f.phone, pin: f.pin, start: f.start, localPainter: f.localPainter });
    setSending(false);
    if (ok) setSent(true);
    else setFailed(true);
  }

  return { f, set, errors, sent, setSent, sending, failed, submit, complete: Object.keys(validateLead(f)).length === 0 };
}

/**
 * The lead form itself: heading, fields and the "Book free site visit" button, or a thank-you note once sent.
 * Used in the popup (LeadPopup) and inline on pages. `idPrefix` keeps field ids unique when both are on a page.
 * `onClose` adds a ✕ next to the heading and a Close button after sending (for the popup).
 */
export default function LeadForm({
  lead,
  idPrefix,
  onClose,
}: {
  lead: ReturnType<typeof useLeadForm>;
  idPrefix: string;
  onClose?: () => void;
}) {
  const { f, set, errors, sent, sending, failed, submit, complete } = lead;
  const id = (k: string) => `${idPrefix}-${k}`;

  const radio = (name: string, value: string, checked: boolean, on: () => void) => (
    <label key={value} className="inline-flex items-center gap-2.5 cursor-pointer text-[14px] text-[#5b6068]">
      <input type="radio" name={name} value={value} checked={checked} onChange={on} className="size-[17px] accent-brand cursor-pointer" />
      {value}
    </label>
  );

  return (
    <>
      <div className="flex items-center justify-between gap-3 mb-3">
        <h2 id={id("title")} className="text-[21px] font-semibold text-[#1c1c1c]">
          {sent ? "Thank you!" : "Let our experts help you!"}
        </h2>
        {onClose && <ModalClose onClick={onClose} className="-mr-2 flex-none !size-8 [&>svg]:size-5" />}
      </div>

      {sent ? (
        <div className="text-center py-4">
          <svg className="mx-auto" width="60" height="60" viewBox="0 0 56 56" aria-hidden>
            <circle cx="28" cy="28" r="28" fill="#1f4f86" />
            <path d="M17 29l7 7 15-16" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
          <p className="mt-4 text-mute">Our expert will call you on {f.phone} to fix your free site visit.</p>
          {onClose && (
            <button onClick={onClose} className="mt-5 w-full h-[44px] rounded-full bg-brand text-white text-[15px] font-semibold cursor-pointer">
              Close
            </button>
          )}
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-3">
          <div>
            <label htmlFor={id("name")} className={lbl}>Name{req}</label>
            <input id={id("name")} className={field} value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" placeholder="Your Full Name" />
            {errors.name && <span className={err}>{errors.name}</span>}
          </div>

          <div>
            <label htmlFor={id("email")} className={lbl}>Email{opt}</label>
            <input id={id("email")} type="email" className={field} value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="Eg: myname@gmail.com" />
            {errors.email && <span className={err}>{errors.email}</span>}
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-3">
            <div>
              <label htmlFor={id("phone")} className={lbl}>Mobile Number{req}</label>
              <div className="flex h-[42px] rounded-md border border-[#c9ccd1] overflow-hidden focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15">
                <span className="flex items-center gap-2 px-2 bg-[#f4f4f4] border-r border-[#c9ccd1] text-[14px] text-ink">
                  <IndiaFlag />+91
                </span>
                <input
                  id={id("phone")}
                  className="min-w-0 flex-1 px-2.5 text-base sm:text-[14px] bg-white placeholder:text-[#8a8f96] outline-none"
                  value={f.phone}
                  onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))}
                  inputMode="numeric"
                  maxLength={10}
                  autoComplete="tel-national"
                  placeholder="10 digits"
                />
              </div>
              {errors.phone && <span className={err}>{errors.phone}</span>}
            </div>
            <div>
              <label htmlFor={id("pin")} className={lbl}>PIN Code{opt}</label>
              <input id={id("pin")} className={field} value={f.pin} onChange={(e) => set("pin", e.target.value.replace(/\D/g, ""))} inputMode="numeric" maxLength={6} autoComplete="postal-code" placeholder="6 digit PIN code" />
              {errors.pin && <span className={err}>{errors.pin}</span>}
            </div>
          </div>

          <fieldset>
            <legend className="text-[13px] font-semibold text-black mb-1">When do you plan to start with the painting?{req}</legend>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {START_OPTIONS.map((v) => radio(id("start"), v, f.start === v, () => set("start", v)))}
            </div>
            {errors.start && <span className={err}>{errors.start}</span>}
          </fieldset>

          <fieldset>
            <legend className="text-[13px] font-semibold text-black mb-1">Is there a local painter hired?{req}</legend>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {LOCAL_PAINTER_OPTIONS.map((v) => radio(id("local"), v, f.localPainter === v, () => set("localPainter", v)))}
            </div>
            {errors.localPainter && <span className={err}>{errors.localPainter}</span>}
          </fieldset>

          <p className="text-[11.5px] leading-snug text-[#4b5058]">
            By proceeding, I authorise Brikon Home Painting and its partners to contact me via WhatsApp, phone calls, SMS and e-mail, and I
            agree to the <a href="/terms-and-conditions" target="_blank" rel="noopener" className="text-[#1a0dab] underline">Terms &amp; Conditions</a> and{" "}
            <a href="/privacy-policy" target="_blank" rel="noopener" className="text-[#1a0dab] underline">Privacy Policy</a>.
          </p>

          {failed && (
            <p role="alert" className="text-[12px] text-[#d0312d]">
              Sorry, we couldn&apos;t send your request. Please try again or call us on {PHONE}.
            </p>
          )}

          {/* Grey until every required field is valid, then Brikon blue */}
          <button
            type="submit"
            disabled={sending}
            aria-busy={sending}
            className={`w-full disabled:opacity-70 disabled:cursor-wait h-[44px] rounded-full text-[15px] font-semibold tracking-wide cursor-pointer transition ${complete
              ? "bg-[linear-gradient(90deg,#1f4f86,#2f6db0)] text-white shadow-[0_10px_24px_rgb(31_79_134/.3)] hover:-translate-y-px"
              : "bg-[#e3e3e3] text-[#2a2a2a]"
              }`}
          >
            {sending ? "Sending…" : "Book free site visit"}
          </button>
        </form>
      )}
    </>
  );
}

/** The lead form in a white card, for placing on a page (e.g. beside a hero). */
export function LeadFormCard({ idPrefix = "lf", className = "" }: { idPrefix?: string; className?: string }) {
  const lead = useLeadForm();
  return (
    <div className={`rounded-2xl bg-white p-5 sm:p-6 text-ink shadow-[0_24px_48px_rgb(0_0_0/.25)] ${className}`}>
      <LeadForm lead={lead} idPrefix={idPrefix} />
    </div>
  );
}
