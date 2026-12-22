"use client";
import { useEffect, useState } from "react";
import { btn } from "@/lib/ui";
import { sendLead, validateLead } from "@/lib/lead";

type Form = {
  name: string;
  email: string;
  phone: string;
  pin: string;
  whatsapp: boolean;
  start: string;
  localPainter: string;
  // Set by the "Book our service" cards and the colour tools; shown as chips.
  service: string;
  home: string;
  shade: string;
};
const empty: Form = { name: "", email: "", phone: "", pin: "", whatsapp: true, start: "", localPainter: "", service: "", home: "", shade: "" };

const field =
  "w-full h-[46px] lg:h-[clamp(44px,calc(11.54svh_-_34.5px),56px)] px-3.5 text-base sm:text-[14px] rounded-[10px] border border-[#9a9ea4] bg-white text-ink placeholder:text-[#8a939c] placeholder:tracking-wide transition focus:border-brand focus:ring-[3px] focus:ring-brand/15";
const err = "block text-[12px] text-[#c0392b] mt-1";
const q = "text-[14px] lg:text-[15px] font-semibold text-black";

function Radio({ name, value, checked, onChange }: { name: string; value: string; checked: boolean; onChange: (v: string) => void }) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer text-[15px] text-[#4b5058]">
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="size-[18px] accent-brand cursor-pointer" />
      {value}
    </label>
  );
}

/** `onSent`: called after the lead is saved, instead of showing the "Thanks" card (the home hero shows a video then). */
export default function BookingForm({ onSent }: { onSent?: (lead: { name: string; phone: string }) => void } = {}) {
  const [f, setF] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const onShade = (e: Event) => setF((p) => ({ ...p, shade: (e as CustomEvent<string>).detail }));
    const onPick = (e: Event) => setF((p) => ({ ...p, ...(e as CustomEvent<Partial<Form>>).detail }));
    window.addEventListener("brikon:shade", onShade);
    window.addEventListener("brikon:pick", onPick);
    return () => {
      window.removeEventListener("brikon:shade", onShade);
      window.removeEventListener("brikon:pick", onPick);
    };
  }, []);

  // Update a field and clear its error message straight away
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    setErrors((e) => {
      if (!(k in e)) return e;
      const { [k]: _, ...rest } = e;
      return rest;
    });
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const er = validateLead(f);
    setErrors(er);
    if (Object.keys(er).length) return;
    // Save the lead to the Google Sheet
    setSending(true);
    setFailed(false);
    const ok = await sendLead({ ...f, whatsapp: f.whatsapp ? "Yes" : "No", source: "Site inspection form" });
    setSending(false);
    if (ok) {
      if (onSent) onSent({ name: f.name.trim(), phone: f.phone });
      else setSent(true);
    }
    else setFailed(true);
  }

  // On desktop the card is taller than the hero video, so it hangs below the video's bottom edge
  // On large screens the field and button heights and the bottom padding shrink a little on short windows
  // (under 784px tall, e.g. 15" Windows laptops), so the next section still peeks in below the form
  const box = "bg-white text-ink rounded-xl px-[clamp(18px,2.4vw,32px)] py-[clamp(20px,2.4vw,30px)] lg:pt-4 lg:pb-[clamp(20px,calc(11.54svh_-_58.5px),32px)] shadow-[0_24px_60px_rgb(20_47_82/.18)]";

  if (sent)
    return (
      <div className={box} id="book">
        <div className="text-center py-6">
          <svg className="mx-auto" width="60" height="60" viewBox="0 0 56 56" aria-hidden>
            <circle cx="28" cy="28" r="28" fill="#1f4f86" />
            <path d="M17 29l7 7 15-16" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
          <h2 className="text-[24px] font-medium mt-4 mb-2">Thanks, {f.name.split(" ")[0]}!</h2>
          <p className="text-mute text-[14px]">Our team will call you on {f.phone} to fix your free site inspection.</p>
          <button className={`${btn.ghost} mt-6`} onClick={() => { setF(empty); setSent(false); setErrors({}); }}>
            Book another inspection
          </button>
        </div>
      </div>
    );

  const chips = [f.service && `${f.service}${f.home ? ` · ${f.home}` : ""}`, f.shade && `Shade: ${f.shade}`].filter(Boolean) as string[];

  return (
    <div className={box} id="book">
      <h2 className="sm:whitespace-nowrap text-[clamp(20px,5.6vw,28px)] sm:text-[28px] lg:text-[clamp(22px,1.9vw,28px)] font-normal leading-tight tracking-tight text-[#232838] mb-3.5 lg:mb-4">Get a free site inspection</h2>

      {/* {chips.length > 0 && (
        <div className="flex flex-wrap gap-2 -mt-2 mb-4">
          {chips.map((c) => (
            <span key={c} className="text-[12px] font-medium bg-sky-2 text-navy rounded-full px-3 py-1">{c}</span>
          ))}
        </div>
      )} */}

      <form onSubmit={submit} noValidate className="grid gap-3 lg:gap-3">
        <div>
          <input id="b-name" aria-label="Full name" className={field} value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" placeholder="Enter full name" />
          {errors.name && <span className={err}>{errors.name}</span>}
        </div>
        <div>
          <input id="b-email" aria-label="Email" type="email" className={field} value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="Enter email id (optional)" />
          {errors.email && <span className={err}>{errors.email}</span>}
        </div>
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 lg:gap-4">
          <div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] text-ink/80 pointer-events-none">+91</span>
              <input id="b-phone" aria-label="Mobile number" className={`${field} pl-11`} value={f.phone} onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))} inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="Enter mobile no" />
            </div>
            {errors.phone && <span className={err}>{errors.phone}</span>}
          </div>
          <div>
            <input id="b-pin" aria-label="Pin code" className={field} value={f.pin} onChange={(e) => set("pin", e.target.value.replace(/\D/g, ""))} inputMode="numeric" maxLength={6} autoComplete="postal-code" placeholder="Pin code (optional)" />
            {errors.pin && <span className={err}>{errors.pin}</span>}
          </div>
        </div>
        {/* 
         <label className="inline-flex items-center gap-2.5 cursor-pointer text-[14px]">
          <input id="b-wa" type="checkbox" checked={f.whatsapp} onChange={(e) => set("whatsapp", e.target.checked)} className="size-[18px] accent-[#9a9ea4] cursor-pointer" />
          Get updates on WhatsApp
        </label> */}

        <fieldset>
          <legend className={q}>When do you plan to start with the painting? <span className="text-[#c0392b]">*</span></legend>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-1 lg:mt-2.5">
            {["Immediate", "Within a month", "After 1 month"].map((v) => (
              <Radio key={v} name="start" value={v} checked={f.start === v} onChange={(x) => set("start", x)} />
            ))}
          </div>
          {errors.start && <span className={err}>{errors.start}</span>}
        </fieldset>

        <fieldset>
          <legend className={q}>Is there a local painter hired? <span className="text-[#c0392b]">*</span></legend>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-1 lg:mt-2.5">
            {["Yes", "No"].map((v) => (
              <Radio key={v} name="local" value={v} checked={f.localPainter === v} onChange={(x) => set("localPainter", x)} />
            ))}
          </div>
          {errors.localPainter && <span className={err}>{errors.localPainter}</span>}
        </fieldset>

        <p className="text-[13px] lg:text-[14px] leading-snug lg:leading-relaxed text-[#4b5058]">
          By proceeding, I authorise Brikon Home Painting and its partners to contact me via WhatsApp, phone calls, SMS and e-mail, and I agree
          to the <a href="/terms-and-conditions" target="_blank" rel="noopener" className="text-[#1a0dab] underline">Terms &amp; Conditions</a> and <a href="/privacy-policy" target="_blank" rel="noopener" className="text-[#1a0dab] underline">Privacy Policy</a>.
        </p>

        {failed && (
          <p role="alert" className="text-[13px] text-[#c0392b]">
            Sorry, we couldn&apos;t send your request. Please try again or call us.
          </p>
        )}

        <button
          type="submit"
          disabled={sending}
          aria-busy={sending}
          className="group w-full disabled:opacity-70 disabled:cursor-wait h-[48px] lg:h-[clamp(44px,calc(11.54svh_-_34.5px),56px)] lg:mt-1 rounded-full bg-[#f2b046] text-[#1f1f1f] text-[15px] lg:text-[16px] font-bold tracking-wide inline-flex items-center justify-center gap-3 cursor-pointer shadow-[0_10px_24px_rgb(242_176_70/.35)] transition hover:bg-[#eaa531] hover:shadow-[0_14px_30px_rgb(242_176_70/.45)] hover:-translate-y-px"
        >
          {sending ? "Sending…" : "Book an appointment"}
          <svg className="transition-transform group-hover:translate-x-1" width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </form>
    </div>
  );
}
