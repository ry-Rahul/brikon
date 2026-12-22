// Floating WhatsApp chat button (bottom-right on every page).
// Number is in international format without "+" or spaces: 91 = India.
export const WHATSAPP_NUMBER = "919560766704";
export const WHATSAPP_MESSAGE = "Hi Brikon Home Painting, I would like to know more about your painting services.";

// WhatsApp logo (32×32 viewBox), also used in the footer
export const WHATSAPP_ICON =
  "M16.02 3C8.84 3 3 8.8 3 15.94c0 2.29.6 4.52 1.75 6.49L3 29l6.76-1.73a13.08 13.08 0 0 0 6.26 1.59h.01C23.2 28.86 29 23.06 29 15.93 29 8.8 23.2 3 16.02 3Zm0 23.68h-.01a10.86 10.86 0 0 1-5.53-1.51l-.4-.24-4.01 1.03 1.07-3.9-.26-.4a10.7 10.7 0 0 1-1.66-5.72c0-5.93 4.85-10.76 10.81-10.76 5.95 0 10.8 4.83 10.8 10.76 0 5.94-4.85 10.74-10.81 10.74Zm5.93-8.05c-.32-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.16-.22.32-.84 1.06-1.03 1.27-.19.22-.38.24-.7.08-.33-.16-1.38-.5-2.62-1.6a9.8 9.8 0 0 1-1.81-2.25c-.19-.32-.02-.5.14-.66.15-.14.33-.38.49-.56.16-.19.21-.32.32-.54.11-.21.06-.4-.03-.56-.08-.16-.72-1.74-1-2.38-.26-.62-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7 0 1.6 1.17 3.14 1.33 3.35.16.21 2.3 3.5 5.56 4.9.78.34 1.39.54 1.86.69.78.25 1.5.21 2.06.13.63-.09 1.93-.79 2.2-1.55.27-.77.27-1.42.19-1.56-.08-.13-.3-.21-.62-.37Z";

export default function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="group fixed z-40 right-4 bottom-4 sm:right-6 sm:bottom-6 grid place-items-center size-14 sm:size-[60px] rounded-[18px] bg-[linear-gradient(180deg,#5cbd5f,#3d9f42)] text-white shadow-[0_10px_28px_rgb(0_0_0/.22)] transition hover:scale-105 hover:shadow-[0_14px_34px_rgb(0_0_0/.28)]"
    >
      {/* Chat bubble with three dots (opens WhatsApp) */}
      <svg className="size-8 sm:size-[34px]" viewBox="0 0 32 32" aria-hidden>
        <path d="M16 4C8.82 4 3 8.93 3 15c0 3.13 1.55 5.95 4.04 7.95L5.5 28.2a.6.6 0 0 0 .86.68l5.62-2.87c1.27.33 2.62.5 4.02.5 7.18 0 13-4.93 13-11S23.18 4 16 4Z" fill="currentColor" />
        <circle cx="10.5" cy="15" r="2" fill="#46a64a" />
        <circle cx="16" cy="15" r="2" fill="#46a64a" />
        <circle cx="21.5" cy="15" r="2" fill="#46a64a" />
      </svg>
    </a>
  );
}
