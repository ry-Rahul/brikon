import Link from "next/link";
import { CATALOGUE, FAMILIES, familyHref } from "@/lib/colours";

type Item = { name: string; href: string; isNew?: boolean };

// Other columns of the menu. Only links to pages that exist on the site.
const COLUMNS: { title: string; items: Item[] }[] = [
  {
    title: "Colour Tools",
    items: [
      { name: "Shade Cards", href: CATALOGUE },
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
const link = "inline-flex items-center gap-1.5 whitespace-nowrap text-[16px] text-ink no-underline hover:text-brand";

function MenuLink({ item, onNavigate }: { item: Item; onNavigate?: () => void }) {
  return (
    <Link href={item.href} onClick={onNavigate} className={link}>
      {item.name}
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
