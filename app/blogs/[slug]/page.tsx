import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import { LeadFormCard } from "@/components/LeadForm";
import BlogToc from "@/components/blog/BlogToc";
import { rich } from "@/components/blog/rich";
import { pageMeta } from "@/lib/site";
import { BLOGS, blogDate, getBlog, sectionId, type BlogSection } from "@/lib/blogs";
import { wrap } from "@/lib/ui";

type Props = { params: Promise<{ slug: string }> };

// One page per post, built ahead of time; other slugs show the 404 page
export const dynamicParams = false;
export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = getBlog((await params).slug);
  if (!b) return {};
  const m = pageMeta(`${b.title} | Brikon Paints Blog`, b.excerpt, `/blogs/${b.slug}`);
  return { ...m, openGraph: { ...m.openGraph, title: b.title, images: [b.cover.src], type: "article", publishedTime: b.date } };
}

const para = "text-[16px] leading-[1.75] text-[#3d4148] sm:text-[17px]";

function Section({ s }: { s: BlogSection }) {
  const id = sectionId(s.heading);
  const [first, ...rest] = s.paras;
  const heading = <h2 className="text-[clamp(24px,2.6vw,34px)] font-bold leading-tight tracking-tight text-ink">{s.heading}</h2>;
  return (
    <section id={id} className="scroll-mt-[96px]">
      {s.image ? (
        // Image beside the heading and first paragraph
        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-cream">
            <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            {heading}
            {first && <p className={`mt-4 ${para}`}>{rich(first)}</p>}
          </div>
        </div>
      ) : (
        <>
          {heading}
          {first && <p className={`mt-4 ${para}`}>{rich(first)}</p>}
        </>
      )}
      {rest.map((p) => (
        <p key={p} className={`mt-4 ${para}`}>
          {rich(p)}
        </p>
      ))}
      {s.list && (
        <ul className="mt-4 grid gap-2.5">
          {s.list.map((li) => (
            <li key={li} className={`flex gap-3 ${para}`}>
              <span aria-hidden className="mt-[11px] size-1.5 flex-none rounded-full bg-brand" />
              <span>{rich(li)}</span>
            </li>
          ))}
        </ul>
      )}
      {s.items?.map((it, i) => (
        <div key={it.title} className="mt-7">
          <h3 className="text-[clamp(20px,2vw,26px)] font-bold leading-snug text-ink">
            {i + 1}. {it.title}
          </h3>
          {it.paras.map((p) => (
            <p key={p} className={`mt-2.5 ${para}`}>
              {rich(p)}
            </p>
          ))}
        </div>
      ))}
    </section>
  );
}

export default async function BlogPage({ params }: Props) {
  const b = getBlog((await params).slug);
  if (!b) notFound();

  const toc = [...b.sections.map((s) => ({ id: sectionId(s.heading), heading: s.heading })), ...(b.faqs.length ? [{ id: "faq", heading: "Frequently Asked Questions" }] : [])];
  const related = [...BLOGS.filter((x) => x.slug !== b.slug && x.category === b.category), ...BLOGS.filter((x) => x.slug !== b.slug && x.category !== b.category)].slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: b.title,
    description: b.excerpt,
    image: b.cover.src,
    datePublished: b.date,
    author: { "@type": "Organization", name: "Brikon Paints" },
    publisher: { "@type": "Organization", name: "Brikon Paints" },
  };
  const chip = "inline-block rounded-md border border-[#d9d4f0] bg-[#f5f3ff] px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-wide text-[#3b2c86]";

  return (
    <>
      <Header />
      <LeadPopup />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        {/* Cover */}
        <div className="relative h-[clamp(240px,36vw,560px)] bg-cream">
          <Image src={b.cover.src} alt={b.cover.alt} fill priority sizes="100vw" className="object-cover" />
        </div>

        <div className={`${wrap} grid gap-10 py-[clamp(32px,4vw,56px)] lg:grid-cols-[170px_minmax(0,1fr)_340px] xl:grid-cols-[200px_minmax(0,1fr)_360px] lg:gap-12`}>
          {/* Trending tags (large screens) */}
          <aside className="hidden text-right lg:block">
            <div className="sticky top-[110px]">
              <p className="text-[15px] font-semibold uppercase tracking-[0.1em] text-ink">Trending</p>
              <ul className="mt-4 grid justify-items-end gap-3">
                {b.tags.map((t) => (
                  <li key={t}>
                    <span className={chip}>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Article */}
          <article className="min-w-0">
            <nav aria-label="Breadcrumb" className="mb-4 text-[13px] text-mute">
              <Link href="/" className="text-inherit no-underline hover:text-ink">Home</Link>
              <span className="mx-1.5">/</span>
              <Link href="/blogs" className="text-inherit no-underline hover:text-ink">Blogs</Link>
              <span className="mx-1.5">/</span>
              <Link href={`/blogs?category=${encodeURIComponent(b.category)}`} className="text-inherit no-underline hover:text-ink">{b.category}</Link>
            </nav>
            <h1 className="text-[clamp(32px,4.4vw,60px)] font-bold leading-[1.08] tracking-tight text-ink">{b.title}</h1>
            <p className="mt-4 text-[14px] text-mute">
              {b.author} | {blogDate(b.date)}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2 lg:hidden">
              {b.tags.map((t) => (
                <li key={t}>
                  <span className={chip}>{t}</span>
                </li>
              ))}
            </ul>
            <p className={`mt-6 ${para}`}>{rich(b.intro)}</p>

            <div className="mt-8">
              <BlogToc items={toc} />
            </div>

            <div className="mt-12 grid gap-14">
              {b.sections.map((s) => (
                <Section key={s.heading} s={s} />
              ))}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="grid content-start gap-8">
            <Link
              href="/resources/tools/paint-quotation"
              aria-label="Painting Quotation Calculator: find out your painting cost with a quick estimate"
              className="block overflow-hidden rounded-xl transition duration-300 hover:-translate-y-1"
            >
              <Image src="/services/Brikon_Quotation_Calculator.png" alt="" width={2400} height={2006} sizes="360px" className="h-auto w-full" />
            </Link>
            <div className="lg:sticky lg:top-[96px]">
              <h2 className="mb-2 text-[24px] font-bold leading-tight text-ink">Need help with your painting needs?</h2>
              <p className="mb-4 text-[15px] text-mute">Fill in the form and our expert will call you to book a free site visit.</p>
              <LeadFormCard idPrefix="bl" className="!shadow-[0_12px_32px_rgb(15_20_28/.12)]" />
            </div>
          </aside>
        </div>

        {b.faqs.length > 0 && <FAQ items={b.faqs} title="Frequently Asked Questions" openFirst />}

        {/* More articles */}
        <section className={`${wrap} pb-[clamp(56px,7vw,96px)]`}>
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="text-[clamp(24px,2.6vw,34px)] font-bold tracking-tight">More from our blog</h2>
            <Link href="/blogs" className="text-[15px] font-semibold text-brand no-underline hover:underline">
              See all blogs →
            </Link>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/blogs/${p.slug}`} className="group block text-ink no-underline">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-cream">
                    <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 1024px) 440px, (min-width: 640px) 45vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  </span>
                  <h3 className="mt-4 text-[19px] font-bold leading-snug group-hover:text-brand">{p.title}</h3>
                  <p className="mt-1.5 text-[14px] text-mute">
                    {p.author} | {blogDate(p.date)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
