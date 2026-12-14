"use client";
import { useEffect, useState } from "react";
import { Modal } from "@/components/modal";
import LeadForm, { useLeadForm } from "@/components/LeadForm";
import { PHONE } from "@/lib/data";
import { OPEN_LEAD_EVENT } from "@/lib/lead";

const DELAY_MS = 5000; // opens 5 seconds after every page load

export default function LeadPopup() {
  const [open, setOpen] = useState(false);
  // Form state lives here, so closing and reopening the popup keeps what was typed
  const lead = useLeadForm();
  const { setSent } = lead;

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
  }, [setSent]);

  const close = () => setOpen(false);

  return (
    <Modal open={open} onClose={close} labelledBy="p-title" showClose={false} size="max-w-[520px]">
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
        <LeadForm lead={lead} idPrefix="p" onClose={close} />
      </div>
    </Modal>
  );
}
