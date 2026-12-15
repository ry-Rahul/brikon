import type { Metadata } from "next";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import BlogBrowser from "@/components/blog/BlogBrowser";
import { BLOGS, BLOG_CATEGORIES, blogDate } from "@/lib/blogs";
import { wrap } from "@/lib/ui";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Wall Painting Tips, Paint Guides & Colour Ideas | Brikon Paints Blog",
  "Wall painting tips, paint price guides, colour ideas, waterproofing advice and wood finish guides from the Brikon Paints team.",
  "/blogs"
);

export default function BlogsPage() {
  // Only what the cards need goes to the browser
  const posts = BLOGS.map(({ slug, title, excerpt, category, author, date, cover }) => ({ slug, title, excerpt, category, author, date, dateLabel: blogDate(date), cover }));
  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <section className={`${wrap} pb-6 pt-[clamp(40px,5vw,72px)] text-center`}>
          <h1 className="text-[clamp(34px,4vw,52px)] font-bold tracking-tight">Blogs</h1>
          <p className="mx-auto mt-3 max-w-[60ch] text-[17px] text-[#4a4f57]">
            Painting tips, colour ideas and practical guides to help you plan a beautiful, long-lasting home.
          </p>
        </section>
        <section className={`${wrap} pb-[clamp(56px,7vw,96px)] pt-8`}>
          <BlogBrowser posts={posts} categories={BLOG_CATEGORIES} />
        </section>
      </main>
      <Footer />
    </>
  );
}
