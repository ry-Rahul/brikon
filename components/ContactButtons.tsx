import LeadButton from "@/components/LeadButton";
import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/components/WhatsAppButton";
import { PHONE } from "@/lib/data";
import { btn } from "@/lib/ui";

/** Call, WhatsApp and "Book Free Site Visit" buttons. `light` is for dark backgrounds. */
export default function ContactButtons({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const ghost = light ? `${btn.ghost} !text-white !ring-white/60 hover:!ring-white` : btn.ghost;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <LeadButton className={light ? btn.light : btn.primary}>Book Free Site Visit</LeadButton>
      <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={ghost}>
        Call {PHONE}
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
