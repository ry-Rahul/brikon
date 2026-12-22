"use client";
import { useState } from "react";
import { PHONE } from "@/lib/data";
import { LOCAL_PAINTER_OPTIONS, START_OPTIONS, sendLead, validateLead, type LeadErrors, type LeadFields } from "@/lib/lead";

const empty: LeadFields & { whatsapp: boolean } = { name: "", email: "", phone: "", pin: "", start: "", localPainter: "", whatsapp: true };

// Outlined field with its label sitting on the border
const box = (bad: boolean) =>
  `relative rounded-lg border transition focus-within:ring-[3px] ${bad ? "border-[#d0312d] focus-within:ring-[#d0312d]/15" : "border-[#b9bec6] focus-within:border-brand focus-within:ring-brand/15"}`;
const floating = "absolute -top-2.5 left-3 bg-white px-1.5 text-[13px] text-mute";
const inputCls = "w-full h-[54px] rounded-lg bg-transparent px-4 text-base outline-none placeholder:text-[#9aa0a8]";
const err = "mt-1 block text-[13px] text-[#d0312d]";

/** "Waterproofing, made easy" booking form. Leads go to the Google Sheet like the other forms. */
export default function WaterproofLeadForm() {
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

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
    setSending(true);
    setFailed(false);
    const ok = await sendLead({ name: f.name, email: f.email, phone: f.phone, pin: f.pin, start: f.start, localPainter: f.localPainter });
    setSending(false);
    if (ok) setSent(true);
    else setFailed(true);
  }

  const field = (k: "name" | "phone" | "pin" | "email", label: string, placeholder: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}, optional = false) => (
    <div>
      <div className={box(!!errors[k])}>
        <label htmlFor={`wp-${k}`} className={floating}>
          {label}
          {optional ? <span className="font-normal opacity-70"> (optional)</span> : <span className="text-[#d0312d]"> *</span>}
        </label>
        <input
          id={`wp-${k}`}
          className={inputCls}
          placeholder={placeholder}
          value={f[k]}
          aria-invalid={!!errors[k]}
          onChange={(e) => set(k, k === "phone" || k === "pin" ? e.target.value.replace(/\D/g, "") : e.target.value)}
          {...extra}
        />
      </div>
      {errors[k] && <span className={err}>{errors[k]}</span>}
    </div>
  );

  const radios = (name: string, options: readonly string[], value: string, on: (v: string) => void) => (
    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
      {options.map((o) => (
        <label key={o} className="inline-flex cursor-pointer items-center gap-2 text-[15px] text-[#4b5058]">
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => on(o)} className="size-[18px] cursor-pointer accent-[#f2b53c]" />
          {o}
        </label>
      ))}
    </div>
  );

  return (
    <section id="book-waterproofing" className="scroll-mt-[90px] bg-white py-10 sm:py-16">
      <div className="mx-auto w-full  px-3 sm:px-4">
        <div className="grid items-center gap-8 rounded-[24px] border border-line px-5 py-8 sm:px-10 sm:py-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-14">
          <div>
            <h2 className="font-sans text-[clamp(38px,5vw,68px)] font-bold leading-[1.02] tracking-tight text-brand">
              Waterproofing, made easy
            </h2>
            <p className="mt-4 max-w-[34ch] text-[17px] sm:text-[20px] text-mute">Get a free waterproofing evaluation by a Brikon Home Painting expert.</p>
          </div>

          {sent ? (
            <div className="rounded-2xl bg-sky-2 p-8 text-center" role="status">
              <svg className="mx-auto" width="56" height="56" viewBox="0 0 56 56" aria-hidden>
                <circle cx="28" cy="28" r="28" fill="#1f4f86" />
                <path d="M17 29l7 7 15-16" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
              <p className="mt-4 text-[22px] font-semibold">Thank you, {f.name.split(" ")[0]}!</p>
              <p className="mt-2 text-mute">Our waterproofing expert will call you on +91 {f.phone} to fix your free site visit.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {field("name", "Name", "Enter your name", { autoComplete: "name" })}
              {field("phone", "Mobile Number", "Enter mobile number", { inputMode: "numeric", maxLength: 10, autoComplete: "tel-national" })}
              {field("pin", "PIN Code", "Enter your PIN code", { inputMode: "numeric", maxLength: 6, autoComplete: "postal-code" }, true)}
              {field("email", "Email", "Enter your email", { type: "email", autoComplete: "email" }, true)}

              <label className="inline-flex cursor-pointer items-center gap-2.5 text-[15px] sm:col-span-2 -mt-1">
                <input type="checkbox" checked={f.whatsapp} onChange={(e) => set("whatsapp", e.target.checked)} className="size-[18px] cursor-pointer accent-[#f2b53c]" />
                Get updates on WhatsApp
              </label>

              <fieldset>
                <legend className="text-[15px] font-semibold">
                  When do you plan to start the work?<span className="text-[#d0312d]"> *</span>
                </legend>
                {radios("wp-start", START_OPTIONS, f.start, (v) => set("start", v))}
                {errors.start && <span className={err}>{errors.start}</span>}
              </fieldset>
              <fieldset>
                <legend className="text-[15px] font-semibold">
                  Is there a local contractor hired?<span className="text-[#d0312d]"> *</span>
                </legend>
                {radios("wp-local", LOCAL_PAINTER_OPTIONS, f.localPainter, (v) => set("localPainter", v))}
                {errors.localPainter && <span className={err}>{errors.localPainter}</span>}
              </fieldset>

              <p className="text-[13px] leading-snug text-[#4b5058]">
                By proceeding, I authorise Brikon Home Painting and its partners to contact me via WhatsApp, phone calls, SMS and e-mail, and I agree to the{" "}
                <a href="/terms-and-conditions" target="_blank" rel="noopener" className="text-[#1a0dab] underline">Terms &amp; Conditions</a> and <a href="/privacy-policy" target="_blank" rel="noopener" className="text-[#1a0dab] underline">Privacy Policy</a>.
              </p>
              <div className="flex flex-col items-stretch sm:items-end justify-center gap-2">
                <button
                  type="submit"
                  disabled={sending}
                  aria-busy={sending}
                  className="inline-flex min-h-[56px] items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#f2b53c] px-7 text-[17px] font-semibold text-ink cursor-pointer transition hover:brightness-105 disabled:opacity-70 disabled:cursor-wait"
                >
                  {sending ? "Sending…" : "Book FREE Site Visit"}
                  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
                    <path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {failed && (
                  <p role="alert" className="text-[13px] text-[#d0312d]">
                    Sorry, we couldn&apos;t send your request. Please try again or call {PHONE}.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
