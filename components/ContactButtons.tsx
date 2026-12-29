import LeadButton from "@/components/LeadButton";
import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/components/WhatsAppButton";
import { PHONE } from "@/lib/data";
import { btn } from "@/lib/ui";

/**
 * Call, WhatsApp and "Book Free Site Visit" buttons. `light` is for dark backgrounds.
 * On phones: the booking button full width, with Call and WhatsApp side by side under it.
 */
export default function ContactButtons({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const ghost = `${light ? `${btn.ghost} !text-white !ring-white/60 hover:!ring-white` : btn.ghost} max-sm:!px-3`;
  return (
    <div className={`grid grid-cols-2 gap-3 sm:flex sm:flex-wrap ${className}`}>
      <LeadButton className={`${light ? btn.light : btn.primary} col-span-2`}>Book Free Site Visit</LeadButton>
      <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={ghost} aria-label={`Call ${PHONE}`}>
        <span className="sm:hidden">Call now</span>
        <span className="max-sm:hidden">Call {PHONE}</span>
      </a>
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={ghost}
      >
        WhatsApp us
      </a>
    </div>
  );
}
