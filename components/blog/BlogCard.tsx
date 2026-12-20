import Image from "next/image";
import Link from "next/link";

export type BlogCardData = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  dateLabel: string;
  readMins: number;
  cover: { src: string; alt: string };
};

const Clock = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden className="flex-none">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/** Date and reading time, e.g. "18 DEC 2026 · 5 min read" */
export function BlogMeta({ dateLabel, readMins, className = "" }: { dateLabel: string; readMins: number; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-mute ${className}`}>
      <span>{dateLabel}</span>
      <span aria-hidden className="size-1 rounded-full bg-current opacity-50" />
      <span className="inline-flex items-center gap-1">
        <Clock />
        {readMins} min read
      </span>
    </p>
  );
}

/** A post card for the blog grid and "More from our blog". Headings are h2 on /blogs and h3 elsewhere. */
export default function BlogCard({ p, as: H = "h3", sizes = "(min-width: 1280px) 420px, (min-width: 640px) 45vw, 100vw" }: { p: BlogCardData; as?: "h2" | "h3"; sizes?: string }) {
  return (
    <Link
      href={`/blogs/${p.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white text-ink no-underline transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_18px_40px_rgb(20_47_82/.12)]"
    >
      <span className="relative block aspect-[16/10] overflow-hidden bg-cream">
        <Image src={p.cover.src} alt={p.cover.alt} fill sizes={sizes} className="object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-navy shadow-sm backdrop-blur">{p.category}</span>
      </span>
      <span className="flex flex-1 flex-col p-5 sm:p-6">
        <BlogMeta dateLabel={p.dateLabel} readMins={p.readMins} />
        <H className="mt-2.5 font-display text-[19px] font-bold leading-snug tracking-tight transition group-hover:text-brand sm:text-[20px]">{p.title}</H>
        <span className="mt-2 line-clamp-2 block text-[15px] leading-relaxed text-[#4a4f57]">{p.excerpt}</span>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-semibold text-brand">
          Read article
          <span aria-hidden className="transition group-hover:translate-x-1">→</span>
        </span>
      </span>
    </Link>
  );
}
