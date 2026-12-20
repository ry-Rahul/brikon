import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import LeadButton from "@/components/LeadButton";
import BlogBrowser from "@/components/blog/BlogBrowser";
import { BLOGS, BLOG_CATEGORIES, blogDate, readMinutes } from "@/lib/blogs";
import { btn, wrap } from "@/lib/ui";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Wall Painting Tips, Paint Guides & Colour Ideas | Brikon Home Paintingainting Blog",
  "Wall painting tips, paint price guides, colour ideas, waterproofing advice and wood finish guides from the Brikon Home Paintingainting team.",
  "/blogs"
);

export default function BlogsPage() {
  // Only what the cards need goes to the browser
  const posts = BLOGS.map((b) => ({
    slug: b.slug,
    title: b.title,
    excerpt: b.excerpt,
    category: b.category,
    author: b.author,
    date: b.date,
    dateLabel: blogDate(b.date),
    readMins: readMinutes(b),
    cover: b.cover,
  }));
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-cream-2">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-[360px] rounded-full bg-sky opacity-60 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 size-[300px] rounded-full bg-cream blur-3xl" />
          <div className={`${wrap} relative py-[clamp(44px,6vw,88px)]`}>
            <nav aria-label="Breadcrumb" className="text-[13px] text-mute">
              <Link href="/" className="text-inherit no-underline hover:text-ink">Home</Link>
              <span className="mx-1.5">/</span>
              <span className="text-ink">Blogs</span>
            </nav>
            <p className="mt-6 text-[13px] font-bold uppercase tracking-[0.16em] text-gold">The Brikon Journal</p>
            <h1 className="mt-3 max-w-[18ch] font-display text-[clamp(36px,5vw,64px)] font-bold leading-[1.05] tracking-tight text-ink">
              Ideas &amp; guides for a beautiful home
            </h1>
            <p className="mt-4 max-w-[58ch] text-[clamp(16px,1.4vw,18px)] leading-relaxed text-[#4a4f57]">
              Painting tips, colour ideas, cost guides and expert advice on waterproofing and wood finishes, written by the people who paint homes every day.
            </p>
          </div>
        </section>

        <section className={`${wrap} pb-[clamp(56px,7vw,96px)] pt-[clamp(28px,3vw,44px)]`}>
          <BlogBrowser posts={posts} categories={BLOG_CATEGORIES} />
        </section>

        {/* Call to action */}
        <section className={`${wrap} pb-[clamp(56px,7vw,96px)]`}>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-white sm:px-12 sm:py-14">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-[280px] rounded-full bg-brand opacity-70 blur-3xl" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-display text-[clamp(26px,3vw,38px)] font-bold leading-tight tracking-tight">Planning to paint your home?</h2>
                <p className="mt-2 max-w-[52ch] text-[16px] text-white/80">Get a free site visit, expert colour advice and a written, itemised quote from Brikon.</p>
              </div>
              <div className="flex flex-none flex-wrap gap-3">
                <LeadButton className={btn.light}>Book a free site visit</LeadButton>
                <Link href="/resources/tools/paint-quotation" className={`${btn.ghost} !text-white !ring-white/60 hover:!ring-white`}>
                  Estimate your cost
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
