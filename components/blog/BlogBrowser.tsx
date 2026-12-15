"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type BlogCard = { slug: string; title: string; excerpt: string; category: string; author: string; date: string; dateLabel: string; cover: { src: string; alt: string } };

/** Category filters, sort and the grid of blog cards on /blogs. Open with ?category=Waterproofing to pre-select one. */
export default function BlogBrowser({ posts, categories }: { posts: BlogCard[]; categories: readonly string[] }) {
  const [chosen, setChosen] = useState<string[]>([]);
  const [sort, setSort] = useState<"new" | "old">("new");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const c = new URLSearchParams(location.search).get("category");
    if (c && categories.includes(c)) setChosen([c]);
  }, [categories]);

  const list = useMemo(() => {
    const xs = posts.filter((p) => !chosen.length || chosen.includes(p.category));
    return [...xs].sort((a, b) => (sort === "new" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  }, [posts, chosen, sort]);

  const toggle = (c: string) => setChosen((xs) => (xs.includes(c) ? xs.filter((x) => x !== c) : [...xs, c]));

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
      {/* Filters */}
      <aside>
        <button
          type="button"
          onClick={() => setFiltersOpen(!filtersOpen)}
          aria-expanded={filtersOpen}
          className="flex w-full items-center justify-between border-b border-line pb-4 text-[15px] font-semibold uppercase tracking-[0.08em] text-ink lg:pointer-events-none"
        >
          Filters {chosen.length > 0 && `(${chosen.length})`}
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden className={`transition lg:hidden ${filtersOpen ? "rotate-180" : ""}`}>
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
        <fieldset className={`${filtersOpen ? "block" : "hidden"} pt-5 lg:block`}>
          <legend className="sr-only">Category</legend>
          <p className="mb-4 text-[15px] font-semibold uppercase tracking-[0.08em] text-ink">Category</p>
          <ul className="grid gap-3.5">
            {categories.map((c) => {
              const count = posts.filter((p) => p.category === c).length;
              const on = chosen.includes(c);
              return (
                <li key={c}>
                  <label className={`flex items-center gap-3.5 text-[16px] ${count ? "cursor-pointer" : "opacity-50"}`}>
                    <input type="checkbox" checked={on} disabled={!count} onChange={() => toggle(c)} className="peer sr-only" />
                    <span
                      aria-hidden
                      className={`grid size-6 flex-none place-items-center rounded-full border-2 transition peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2 ${
                        on ? "border-brand bg-brand" : "border-[#c4c7cc] bg-white"
                      }`}
                    >
                      {on && <span className="size-2 rounded-full bg-white" />}
                    </span>
                    {c} ({count})
                  </label>
                </li>
              );
            })}
          </ul>
          {chosen.length > 0 && (
            <button type="button" onClick={() => setChosen([])} className="mt-5 cursor-pointer text-[14px] font-semibold text-brand underline">
              Clear filters
            </button>
          )}
        </fieldset>
      </aside>

      {/* Posts */}
      <div>
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="text-[14px] text-mute">
            {list.length} {list.length === 1 ? "article" : "articles"}
          </p>
          <label className="flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.06em] text-ink">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as "new" | "old")}
              className="cursor-pointer rounded-lg border border-line bg-white px-3 py-1.5 text-[15px] font-bold normal-case tracking-normal"
            >
              <option value="new">Newest</option>
              <option value="old">Oldest</option>
            </select>
          </label>
        </div>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((p) => (
            <li key={p.slug}>
              <Link href={`/blogs/${p.slug}`} className="group block text-ink no-underline">
                <span className="relative block aspect-square overflow-hidden rounded-xl bg-cream">
                  <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 1280px) 360px, (min-width: 640px) 45vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold text-ink shadow">{p.category}</span>
                </span>
                <h2 className="mt-4 text-[20px] font-bold leading-snug group-hover:text-brand">{p.title}</h2>
                <p className="mt-1.5 text-[14px] text-mute">
                  {p.author} | {p.dateLabel}
                </p>
                <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-[#4a4f57]">{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
