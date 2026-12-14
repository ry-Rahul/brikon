"use client";
import { useEffect, useState } from "react";
import { Modal, ModalClose } from "@/components/modal";
import { PHONE } from "@/lib/data";
import { LOCAL_PAINTER_OPTIONS, OPEN_LEAD_EVENT, START_OPTIONS, sendLead, validateLead, type LeadErrors, type LeadFields } from "@/lib/lead";

const DELAY_MS = 5000; // opens 5 seconds after every page load

const empty: LeadFields & { whatsapp: boolean } = { name: "", email: "", phone: "", pin: "", start: "", localPainter: "", whatsapp: true };

const field =
  "w-full h-[42px] px-3 text-base sm:text-[14px] rounded-md border border-[#c9ccd1] bg-white text-ink placeholder:text-[#8a8f96] transition focus:border-brand focus:ring-[3px] focus:ring-brand/15";
const lbl = "block text-[13px] text-black mb-1";
const req = <span className="text-[#d0312d]"> *</span>;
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

export default function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  // Open 5 seconds after every page load / refresh
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), DELAY_MS);
    // Buttons such as "Book free consultation" open it straight away (see openLeadForm in lib/lead.ts)
    const openNow = () => {
      clearTimeout(t);
      setSent(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_LEAD_EVENT, openNow);
    return () => {
      clearTimeout(t);
      window.removeEventListener(OPEN_LEAD_EVENT, openNow);
    };
  }, []);

  function close() {
    setOpen(false);
  }

  // Update a field and clear its error message straight away
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    setErrors((e) => {
      if (!(k in e)) return e;
      const { [k as keyof LeadErrors]: _, ...rest } = e;
      return rest;
    });
  };
  const complete = Object.keys(validateLead(f)).length === 0;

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

  const radio = (name: string, value: string, checked: boolean, on: () => void) => (
    <label key={value} className="inline-flex items-center gap-2.5 cursor-pointer text-[14px] text-[#5b6068]">
      <input type="radio" name={name} value={value} checked={checked} onChange={on} className="size-[17px] accent-brand cursor-pointer" />
      {value}
    </label>
  );

  return (
    <Modal open={open} onClose={close} labelledBy="lead-title" showClose={false} size="max-w-[520px]">
      {/* Top strip */}
      <div className="bg-[#f2f2f2] text-center py-2.5 px-4 text-[13px] font-medium text-[#444]">
        Call us for Painting Services{" "}
        <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-1 font-semibold text-green-600 no-underline">
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          {PHONE}
        </a>
      </div>

      <div className="px-5 pb-5 pt-3">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h2 id="lead-title" className="text-[21px] font-semibold text-[#1c1c1c]">
            {sent ? "Thank you!" : "Let our experts help you!"}
          </h2>
          <ModalClose onClick={close} className="-mr-2 flex-none !size-8 [&>svg]:size-5" />
        </div>

        {sent ? (
          <div className="text-center py-4">
            <svg className="mx-auto" width="60" height="60" viewBox="0 0 56 56" aria-hidden>
              <circle cx="28" cy="28" r="28" fill="#1f4f86" />
              <path d="M17 29l7 7 15-16" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
            <p className="mt-4 text-mute">Our expert will call you on {f.phone} to fix your free site visit.</p>
            <button onClick={close} className="mt-5 w-full h-[44px] rounded-full bg-brand text-white text-[15px] font-semibold cursor-pointer">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-3">
            <div>
              <label htmlFor="p-name" className={lbl}>Name{req}</label>
              <input id="p-name" className={field} value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" placeholder="Your Full Name" />
              {errors.name && <span className={err}>{errors.name}</span>}
            </div>

            <div>
              <label htmlFor="p-email" className={lbl}>Email{req}</label>
              <input id="p-email" type="email" className={field} value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="Eg: myname@gmail.com" />
              {errors.email && <span className={err}>{errors.email}</span>}
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-3">
              <div>
                <label htmlFor="p-phone" className={lbl}>Mobile Number{req}</label>
                <div className="flex h-[42px] rounded-md border border-[#c9ccd1] overflow-hidden focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15">
                  <span className="flex items-center gap-2 px-2 bg-[#f4f4f4] border-r border-[#c9ccd1] text-[14px] text-ink">
                    <IndiaFlag />+91
                  </span>
                  <input
                    id="p-phone"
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
                <label htmlFor="p-pin" className={lbl}>PIN Code{req}</label>
                <input id="p-pin" className={field} value={f.pin} onChange={(e) => set("pin", e.target.value.replace(/\D/g, ""))} inputMode="numeric" maxLength={6} autoComplete="postal-code" placeholder="6 digit PIN code" />
                {errors.pin && <span className={err}>{errors.pin}</span>}
              </div>
            </div>

            <fieldset>
              <legend className="text-[13px] font-semibold text-black mb-1">When do you plan to start with the painting?{req}</legend>
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                {START_OPTIONS.map((v) => radio("p-start", v, f.start === v, () => set("start", v)))}
              </div>
              {errors.start && <span className={err}>{errors.start}</span>}
            </fieldset>

            <fieldset>
              <legend className="text-[13px] font-semibold text-black mb-1">Is there a local painter hired?{req}</legend>
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                {LOCAL_PAINTER_OPTIONS.map((v) => radio("p-local", v, f.localPainter === v, () => set("localPainter", v)))}
              </div>
              {errors.localPainter && <span className={err}>{errors.localPainter}</span>}
            </fieldset>

            {/* <label className="inline-flex items-center gap-2 cursor-pointer text-[13px] text-ink">
              <input type="checkbox" checked={f.whatsapp} onChange={(e) => set("whatsapp", e.target.checked)} className="size-[17px] accent-[#6b7079] cursor-pointer" />
              Get updates on WhatsApp
            </label> */}

            <p className="text-[11.5px] leading-snug text-[#4b5058]">
              By proceeding, I authorise Brikon Paints and its partners to contact me via WhatsApp, phone calls, SMS and e-mail, and I
              agree to the <a href="#" className="text-[#1a0dab] underline">Terms &amp; Conditions</a> and{" "}
              <a href="#" className="text-[#1a0dab] underline">Privacy Policy</a>.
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
              className={`w-full disabled:opacity-70 disabled:cursor-wait h-[44px] rounded-full text-[15px] font-semibold tracking-wide cursor-pointer transition ${
                complete
                  ? "bg-[linear-gradient(90deg,#1f4f86,#2f6db0)] text-white shadow-[0_10px_24px_rgb(31_79_134/.3)] hover:-translate-y-px"
                  : "bg-[#e3e3e3] text-[#2a2a2a]"
              }`}
            >
              {sending ? "Sending…" : "Book free site visit"}
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
}
