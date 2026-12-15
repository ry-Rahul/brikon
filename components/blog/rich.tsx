import type { ReactNode } from "react";
import Link from "next/link";

/** Text with [link text](/path) links and **bold** parts turned into elements. */
export function rich(s: string): ReactNode[] {
  return s.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <Link key={i} href={link[2]} className="font-medium text-brand underline underline-offset-2 hover:text-navy">
          {link[1]}
        </Link>
      );
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold)
      return (
        <strong key={i} className="font-semibold text-ink">
          {bold[1]}
        </strong>
      );
    return part;
  });
}
