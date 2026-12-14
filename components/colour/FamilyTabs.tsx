import Link from "next/link";
import { CATALOGUE, FAMILIES, familyHref } from "@/lib/colours";
import FamilySwatch from "./FamilySwatch";

/** Row of round family swatches. `active` is the current family slug (none = all colours). */
export default function FamilyTabs({ active }: { active?: string }) {
  const tabs = [{ slug: undefined, tab: "ALL COLOURS", href: CATALOGUE, swatch: undefined as string[] | undefined }, ...FAMILIES.map((f) => ({ slug: f.slug, tab: f.tab, href: familyHref(f), swatch: f.swatch }))];
  return (
    <nav aria-label="Colour families" className="border-b border-line">
      <ul className="flex gap-1 sm:gap-3 overflow-x-auto [scrollbar-width:none] lg:justify-between -mb-px">
        {tabs.map((t) => {
          const on = t.slug === active;
          return (
            <li key={t.tab} className="flex-none">
              <Link
                href={t.href}
                aria-current={on ? "page" : undefined}
                className={`group flex w-[84px] sm:w-[100px] flex-col items-center gap-2.5 px-1 pt-2 pb-3 no-underline border-b-[3px] transition ${
                  on ? "border-ink" : "border-transparent hover:border-line"
                }`}
              >
                <span className="relative">
                  <FamilySwatch colours={t.swatch} className="size-12 sm:size-14 transition group-hover:scale-105" />
                  {on && (
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid place-items-center size-6 rounded-full bg-white shadow">
                        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
                          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </span>
                  )}
                </span>
                <span className={`text-center text-[11px] sm:text-[12px] leading-tight tracking-wide ${on ? "font-bold text-ink" : "font-semibold text-mute group-hover:text-ink"}`}>{t.tab}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
