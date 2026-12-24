// Shared fields and checks for the site-inspection lead forms (hero form and popup).

export const START_OPTIONS = ["Immediate", "Within a month", "After 1 month"] as const;
export const LOCAL_PAINTER_OPTIONS = ["Yes", "No"] as const;

export type LeadFields = {
  name: string;
  email: string;
  phone: string;
  pin: string;
  start: string;
  localPainter: string;
};

export type LeadErrors = Partial<Record<keyof LeadFields, string>>;

export function validateLead(f: LeadFields): LeadErrors {
  const er: LeadErrors = {};
  if (f.name.trim().length < 2) er.name = "Please enter your full name";
  // Email and PIN code are optional: only checked when filled in
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) er.email = "Enter a valid email id";
  if (!/^[6-9]\d{9}$/.test(f.phone)) er.phone = "Enter a valid 10-digit mobile no";
  if (f.pin && !/^\d{6}$/.test(f.pin)) er.pin = "Enter a 6-digit pin code";
  if (!f.start) er.start = "Please choose when you plan to start";
  if (!f.localPainter) er.localPainter = "Please choose Yes or No";
  return er;
}

/** Google Ads conversion action "Submit lead forms" (account AW-18651659404). */
const ADS_LEAD_CONVERSION = "AW-18651659404/mqE5CM_B2dIdEIz55r1F";

/** Sends a lead to the Google Sheet (via /api/lead). Returns true when it was saved. */
export async function sendLead(data: Record<string, string | boolean>): Promise<boolean> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, page: typeof location !== "undefined" ? location.pathname : "" }),
    });
    if (res.ok && typeof window !== "undefined") {
      const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
      // Tell Google Tag Manager a lead came in (trigger on the event "generate_lead")
      (w.dataLayer = w.dataLayer || []).push({ event: "generate_lead", lead_page: location.pathname });
      // Google Ads "Submit lead forms" conversion. Fired here, after the lead is saved,
      // so it counts real submissions only (not page views).
      w.gtag?.("event", "conversion", { send_to: ADS_LEAD_CONVERSION, value: 1.0, currency: "INR" });
    }
    return res.ok;
  } catch {
    return false;
  }
}

/** Event that opens the "Let our experts help you!" lead popup from anywhere on the page. */
export const OPEN_LEAD_EVENT = "brikon:open-lead";
/** Opens the lead popup (the page must include <LeadPopup />). */
export function openLeadForm() {
  window.dispatchEvent(new Event(OPEN_LEAD_EVENT));
}
