// Shared Tailwind class strings, so repeated pieces stay consistent.

// No side padding on wide screens; a 16px edge only below 1280px so text never touches the screen edge.
export const wrap = "mx-auto w-full max-w-[1360px] px-4 xl:px-0";
export const band = "py-[clamp(48px,7vw,96px)]";
export const h2 = "text-[clamp(30px,3.6vw,44px)] font-semibold mb-3";
export const lead = "text-lg text-mute max-w-[62ch]";
export const note = "text-[13px] text-mute";

const btnBase =
  "inline-flex items-center justify-center gap-2 min-h-[46px] px-[22px] rounded-full font-semibold text-base no-underline cursor-pointer transition hover:-translate-y-px hover:shadow-[0_6px_18px_rgb(31_79_134/.22)]";
export const btn = {
  primary: `${btnBase} bg-brand text-white`,
  soft: `${btnBase} bg-sky text-navy`,
  light: `${btnBase} bg-white text-navy`,
  ghost: `${btnBase} bg-transparent text-ink ring-2 ring-inset ring-ink`,
  outline: `${btnBase} min-h-[54px] px-[26px] text-[17px] bg-transparent text-ink ring-2 ring-inset ring-ink hover:bg-ink hover:text-white`,
};

export const input =
  "w-full min-h-[46px] px-3.5 py-2.5 text-base rounded-[10px] border-[1.5px] border-line bg-white text-ink focus:border-brand focus:ring-[3px] focus:ring-brand/15";
export const label = "grid gap-1.5 text-sm font-semibold";

// Pill toggle buttons (tabs, filters). Pass `true` for the selected state.
export const pill = (on: boolean) =>
  `flex-none min-h-[44px] px-[18px] rounded-full border-[1.5px] font-semibold text-[15px] cursor-pointer transition ${
    on ? "bg-ink text-white border-ink" : "bg-white text-ink border-line hover:border-mute"
  }`;

export const card = "bg-white border border-line rounded-2xl";
