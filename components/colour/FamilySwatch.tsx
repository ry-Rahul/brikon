import { FAMILIES } from "@/lib/colours";

/** Background for a family's round swatch: solid, split in two, or a colour wheel for "all colours". */
export function swatchBg(colours?: string[]) {
  if (!colours) return `conic-gradient(${FAMILIES.map((f) => f.swatch[f.swatch.length - 1]).join(",")}, ${FAMILIES[0].swatch[0]})`;
  if (colours.length === 1) return colours[0];
  return `linear-gradient(135deg, ${colours[0]} 50%, ${colours[1]} 50%)`;
}

/** Round colour swatch. Leave `colours` out for the all-colours wheel. */
export default function FamilySwatch({ colours, className = "size-6" }: { colours?: string[]; className?: string }) {
  return <span aria-hidden className={`inline-block flex-none rounded-full ring-1 ring-black/10 ${className}`} style={{ background: swatchBg(colours) }} />;
}
