import Link from "next/link";
import { CATALOGUE, FAMILIES, familyHref } from "@/lib/colours";
import { SHADE_CARDS, shadeCardHref } from "@/lib/shadeCards";

type Item = { name: string; href: string; isNew?: boolean; soon?: boolean };

// Other columns of the menu. Only links to pages that exist on the site.
const COLUMNS: { title: string; items: Item[] }[] = [
  {
    // Brand shade cards (moved here from the header). A brand without its shades yet is greyed out.
    title: "Shade Cards",
    items: SHADE_CARDS.map((b) => ({ name: `${b.name}`, href: shadeCardHref(b), soon: !b.shades })),
  },
  {
    title: "Colour Tools",
    items: [
      { name: "Colour Catalogue", href: CATALOGUE },
      { name: "Painting Quotation", href: "/resources/tools/paint-quotation", isNew: true },
      { name: "Colour Consultation", href: "/#book" },
    ],
  },
  {
    title: "Inspirations",
    items: [
      { name: "How we transform homes", href: "/#process" },
      { name: "Why choose Brikon", href: "/#why" },
      { name: "Painting FAQs", href: "/#faq" },
    ],
  },
];

const title = "text-[16px] font-medium text-mute mb-5";
const link = "inline-flex items-center gap-1.5 whitespace-nowrap text-[16px] text-ink no-underline";
// Hover / keyboard focus: the name turns brand blue, slides right a little and gets an underline that grows from the left
const hover =
  "group/ml transition-[color,translate] duration-200 hover:translate-x-1 hover:text-brand focus-visible:translate-x-1 focus-visible:text-brand motion-reduce:transition-none motion-reduce:hover:translate-x-0";
const underline =
  "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_100%] bg-[length:0%_1.5px] pb-0.5 transition-[background-size] duration-300 group-hover/ml:bg-[length:100%_1.5px] group-focus-visible/ml:bg-[length:100%_1.5px]";

function MenuLink({ item, onNavigate }: { item: Item; onNavigate?: () => void }) {
  if (item.soon)
    return (
      <span className={`${link} cursor-default text-mute hover:text-mute`} aria-disabled="true">
        {item.name}
        <span className="text-[12px]">(soon)</span>
      </span>
    );
  return (
    <Link href={item.href} onClick={onNavigate} className={`${link} ${hover}`}>
      <span className={underline}>{item.name}</span>
      {item.isNew && <span className="rounded-[3px] bg-[#1fa83b] px-1.5 py-px text-[11px] font-semibold leading-4 text-white">New</span>}
    </Link>
  );
}

/**
 * White dropdown shown under "Colours" in the header on large screens:
 * colour family names in two columns, then tools and inspiration links.
 * `onNavigate` lets the header close it once a link is clicked.
 */
export default function ColourMegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  const families: Item[] = [{ name: "All Colours", href: CATALOGUE }, ...FAMILIES.map((f) => ({ name: f.name, href: familyHref(f) }))];
  const half = Math.ceil(families.length / 2);

  return (
    <div className="flex gap-16 rounded-b-2xl bg-white px-12 py-9 shadow-[0_24px_48px_rgb(15_20_28/.16)]">
      <div>
        <h4 className={title}>Colour by family</h4>
        <div className="flex gap-14">
          {[families.slice(0, half), families.slice(half)].map((col, i) => (
            <ul key={i} className="grid content-start gap-5">
              {col.map((it) => (
                <li key={it.href}>
                  <MenuLink item={it} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      {COLUMNS.map((c) => (
        <div key={c.title}>
          <h4 className={title}>{c.title}</h4>
          <ul className="grid content-start gap-5">
            {c.items.map((it) => (
              <li key={it.href}>
                <MenuLink item={it} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
