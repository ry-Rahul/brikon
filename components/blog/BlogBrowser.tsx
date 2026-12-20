"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BlogCard, { BlogMeta, type BlogCardData } from "./BlogCard";

/** Search, category pills, sort, a featured latest post and the grid of cards on /blogs. Open with ?category=Waterproofing to pre-select one. */
export default function BlogBrowser({ posts, categories }: { posts: BlogCardData[]; categories: readonly string[] }) {
  const [chosen, setChosen] = useState<string | null>(null);
  const [sort, setSort] = useState<"new" | "old">("new");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const c = new URLSearchParams(location.search).get("category");
    if (c && categories.includes(c)) setChosen(c);
  }, [categories]);

  // Keep ?category= in the address bar so a filtered list can be shared
  const choose = (c: string | null) => {
    setChosen(c);
    const url = new URL(location.href);
    if (c) url.searchParams.set("category", c);
    else url.searchParams.delete("category");
    history.replaceState(null, "", url);
  };

  const q = query.trim().toLowerCase();
  const list = useMemo(() => {
    const xs = posts.filter((p) => (!chosen || p.category === chosen) && (!q || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(q)));
    return [...xs].sort((a, b) => (sort === "new" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  }, [posts, chosen, sort, q]);

  // The newest post gets a large card when nothing is filtered
  const showFeatured = !chosen && !q && sort === "new" && list.length > 3;
  const [featured, ...rest] = list;
  const grid = showFeatured ? rest : list;

  const pill = (on: boolean) =>
    `flex-none inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition cursor-pointer ${
      on ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-brand hover:text-brand"
    }`;
  const count = (c: string) => posts.filter((p) => p.category === c).length;

  return (
    <div>
      {/* Search, categories and sort */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0">
          <button type="button" aria-pressed={!chosen} onClick={() => choose(null)} className={pill(!chosen)}>
            All <span className="opacity-60">{posts.length}</span>
          </button>
          {categories
            .filter((c) => count(c) > 0)
            .map((c) => (
              <button key={c} type="button" aria-pressed={chosen === c} onClick={() => choose(chosen === c ? null : c)} className={pill(chosen === c)}>
                {c} <span className="opacity-60">{count(c)}</span>
              </button>
            ))}
        </div>
        <div className="flex flex-none items-center gap-3">
          <label className="relative flex-1 lg:w-[260px] lg:flex-none">
            <span className="sr-only">Search articles</span>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="min-h-[44px] w-full rounded-full border border-line bg-white pl-10 pr-4 text-[15px] text-ink outline-none transition focus:border-brand focus:ring-[3px] focus:ring-brand/15"
            />
          </label>
          <label className="flex-none">
            <span className="sr-only">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as "new" | "old")}
              className="min-h-[44px] cursor-pointer rounded-full border border-line bg-white px-4 text-[14px] font-semibold text-ink outline-none focus:border-brand"
            >
              <option value="new">Newest first</option>
              <option value="old">Oldest first</option>
            </select>
          </label>
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-[14px] text-mute">
        {list.length} {list.length === 1 ? "article" : "articles"}
        {chosen && ` in ${chosen}`}
        {q && ` matching “${query.trim()}”`}
      </p>

      {/* Featured */}
      {showFeatured && featured && (
        <Link
          href={`/blogs/${featured.slug}`}
          className="group mt-5 grid overflow-hidden rounded-3xl border border-line bg-white text-ink no-underline transition duration-300 hover:border-transparent hover:shadow-[0_24px_60px_rgb(20_47_82/.14)] md:grid-cols-[1.25fr_1fr]"
        >
          <span className="relative block aspect-[16/10] overflow-hidden bg-cream md:aspect-auto md:min-h-[380px]">
            <Image src={featured.cover.src} alt={featured.cover.alt} fill priority sizes="(min-width: 768px) 55vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
          </span>
          <span className="flex flex-col justify-center p-6 sm:p-10">
            <span className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-gold/15 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.08em] text-[#7a5e30]">Latest</span>
              <span className="rounded-full bg-sky-2 px-3 py-1 text-[12px] font-semibold text-navy">{featured.category}</span>
            </span>
            <h2 className="mt-4 font-display text-[clamp(24px,2.6vw,34px)] font-bold leading-[1.15] tracking-tight transition group-hover:text-brand">{featured.title}</h2>
            <span className="mt-3 line-clamp-3 block text-[16px] leading-relaxed text-[#4a4f57]">{featured.excerpt}</span>
            <BlogMeta dateLabel={featured.dateLabel} readMins={featured.readMins} className="mt-5" />
            <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-[15px] font-semibold text-white transition group-hover:bg-navy">
              Read article <span aria-hidden className="transition group-hover:translate-x-1">→</span>
            </span>
          </span>
        </Link>
      )}

      {/* Grid */}
      {grid.length > 0 ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {grid.map((p) => (
            <li key={p.slug}>
              <BlogCard p={p} as="h2" />
            </li>
          ))}
        </ul>
      ) : (
        list.length === 0 && (
          <div className="mt-8 rounded-3xl border border-dashed border-line bg-cream-2 px-6 py-16 text-center">
            <p className="font-display text-[22px] font-bold text-ink">No articles found</p>
            <p className="mt-2 text-[15px] text-mute">Try another word or category.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                choose(null);
              }}
              className="mt-5 cursor-pointer rounded-full bg-brand px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-navy"
            >
              Show all articles
            </button>
          </div>
        )
      )}
    </div>
  );
}
