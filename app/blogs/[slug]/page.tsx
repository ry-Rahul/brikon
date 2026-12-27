import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import LeadButton from "@/components/LeadButton";
import { LeadFormCard } from "@/components/LeadForm";
import BlogToc, { BlogTocRail } from "@/components/blog/BlogToc";
import BlogCard, { BlogMeta } from "@/components/blog/BlogCard";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ShareButtons from "@/components/blog/ShareButtons";
import { rich } from "@/components/blog/rich";
import { pageMeta, SITE_URL } from "@/lib/site";
import { BLOGS, blogDate, getBlog, readMinutes, sectionId, type Blog, type BlogSection } from "@/lib/blogs";
import { btn, wrap } from "@/lib/ui";

type Props = { params: Promise<{ slug: string }> };

// One page per post, built ahead of time; other slugs show the 404 page
export const dynamicParams = false;
export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = getBlog((await params).slug);
  if (!b) return {};
  const m = pageMeta(`${b.title} | Brikon Home Painting Blog`, b.excerpt, `/blogs/${b.slug}`);
  return { ...m, openGraph: { ...m.openGraph, title: b.title, images: [b.cover.src], type: "article", publishedTime: b.date, modifiedTime: b.updated ?? b.date } };
}

const para = "text-[16.5px] leading-[1.8] text-[#3d4148] sm:text-[17.5px]";

const Check = () => (
  <span aria-hidden className="mt-[5px] grid size-5 flex-none place-items-center rounded-full bg-brand/10 text-brand">
    <svg width="12" height="12" viewBox="0 0 24 24">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

function Section({ s, n }: { s: BlogSection; n: number }) {
  const id = sectionId(s.heading);
  return (
    <section id={id} className="scroll-mt-[100px]">
      <p className="text-[13px] font-bold tabular-nums tracking-[0.14em] text-gold">{String(n).padStart(2, "0")}</p>
      <h2 className="mt-1 font-display text-[clamp(24px,2.6vw,32px)] font-bold leading-tight tracking-tight text-ink">{s.heading}</h2>
      {s.swatch && (
        <p className="mt-3 inline-flex items-center gap-2.5 rounded-full border border-line bg-white py-1 pl-1 pr-3.5 text-[13px] font-semibold text-ink">
          <span aria-hidden className="size-6 rounded-full ring-1 ring-black/10" style={{ background: s.swatch.hex }} />
          {s.swatch.label}
        </p>
      )}
      {s.image && (
        <figure className="relative mt-5 aspect-[16/10] overflow-hidden rounded-2xl bg-cream">
          <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1280px) 720px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </figure>
      )}
      {s.paras.map((p) => (
        <p key={p} className={`mt-4 ${para}`}>
          {rich(p)}
        </p>
      ))}
      {s.table && (
        <div className="mt-6">
          {/* Phones: one card per row */}
          <ul className="grid gap-3 sm:hidden">
            {s.table.rows.map((r) => (
              <li key={r[0]} className="rounded-2xl border border-line bg-white p-4">
                <p className="text-[17px] font-bold text-ink">{rich(r[0])}</p>
                <dl className="mt-2 grid gap-1.5">
                  {r.slice(1).map((cell, i) => (
                    <div key={i} className="grid grid-cols-[42%_1fr] gap-2 text-[15px]">
                      <dt className="text-mute">{s.table!.head[i + 1]}</dt>
                      <dd className="text-[#3d4148]">{rich(cell)}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <div className="hidden overflow-x-auto rounded-2xl border border-line bg-white sm:block">
            <table className="w-full min-w-[620px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-line bg-cream-2">
                  {s.table.head.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 text-[13px] font-semibold uppercase tracking-wide text-mute">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.table.rows.map((r) => (
                  <tr key={r[0]} className="border-b border-line align-top last:border-0">
                    {r.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="px-4 py-3 font-semibold text-ink">{rich(cell)}</th>
                      ) : (
                        <td key={i} className="px-4 py-3 leading-relaxed text-[#3d4148]">{rich(cell)}</td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {s.table.note && <p className="mt-3 text-[14px] text-mute">{rich(s.table.note)}</p>}
        </div>
      )}
      {s.list && (
        <ul className="mt-5 grid gap-3 rounded-2xl bg-cream-2 p-5 sm:p-6">
          {s.list.map((li) => (
            <li key={li} className="flex gap-3 text-[16px] leading-[1.65] text-[#3d4148]">
              <Check />
              <span>{rich(li)}</span>
            </li>
          ))}
        </ul>
      )}
      {s.items && (
        <ol className="mt-6 grid gap-4">
          {s.items.map((it, i) => (
            <li key={it.title} className="flex gap-4 rounded-2xl border border-line bg-white p-5 sm:p-6">
              <span aria-hidden className="grid size-9 flex-none place-items-center rounded-full bg-navy font-display text-[15px] font-bold text-white">
                {i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[18px] font-bold leading-snug text-ink sm:text-[19px]">{it.title}</h3>
                {it.paras.map((p) => (
                  <p key={p} className="mt-1.5 text-[16px] leading-[1.7] text-[#3d4148]">
                    {rich(p)}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function card(b: Blog) {
  return { slug: b.slug, title: b.title, excerpt: b.excerpt, category: b.category, author: b.author, date: b.date, dateLabel: blogDate(b.date), readMins: readMinutes(b), cover: b.cover };
}

export default async function BlogPage({ params }: Props) {
  const b = getBlog((await params).slug);
  if (!b) notFound();

  const url = `${SITE_URL}/blogs/${b.slug}`;
  const mins = readMinutes(b);
  const toc = [...b.sections.map((s) => ({ id: sectionId(s.heading), heading: s.heading })), ...(b.faqs.length ? [{ id: "faq", heading: "Frequently Asked Questions" }] : [])];
  const related = [...BLOGS.filter((x) => x.slug !== b.slug && x.category === b.category), ...BLOGS.filter((x) => x.slug !== b.slug && x.category !== b.category)].slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: b.title,
    description: b.excerpt,
    image: `${SITE_URL}${b.cover.src}`,
    datePublished: b.date,
    dateModified: b.updated ?? b.date,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Brikon Home Painting" },
    publisher: { "@type": "Organization", name: "Brikon Home Painting" },
  };

  return (
    <>
      <Header />
      <LeadPopup />
      <ReadingProgress targetId="article-body" />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        {/* Title band */}
        <header className="bg-cream-2 pb-[clamp(120px,16vw,220px)] pt-[clamp(28px,4vw,56px)]">
          <div className={`${wrap} max-w-[980px] text-center xl:px-4`}>
            <nav aria-label="Breadcrumb" className="text-[13px] text-mute">
              <Link href="/" className="text-inherit no-underline hover:text-ink">Home</Link>
              <span className="mx-1.5">/</span>
              <Link href="/blogs" className="text-inherit no-underline hover:text-ink">Blogs</Link>
              <span className="mx-1.5">/</span>
              <Link href={`/blogs?category=${encodeURIComponent(b.category)}`} className="text-inherit no-underline hover:text-ink">{b.category}</Link>
            </nav>
            <Link
              href={`/blogs?category=${encodeURIComponent(b.category)}`}
              className="mt-6 inline-block rounded-full bg-sky-2 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-navy no-underline hover:bg-sky"
            >
              {b.category}
            </Link>
            <h1 className="mx-auto mt-4 max-w-[22ch] font-display text-[clamp(32px,4.6vw,58px)] font-bold leading-[1.08] tracking-tight text-ink">{b.title}</h1>
            <p className="mx-auto mt-4 max-w-[60ch] text-[clamp(16px,1.4vw,19px)] leading-relaxed text-[#4a4f57]">{b.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
              <span className="flex items-center gap-2.5">
                <span aria-hidden className="grid size-9 place-items-center rounded-full bg-navy font-display text-[15px] font-bold text-white">B</span>
                <span className="text-[14px] font-semibold text-ink">{b.author}</span>
              </span>
              <span aria-hidden className="hidden h-5 w-px bg-line sm:block" />
              <BlogMeta dateLabel={b.updated ? `Updated ${blogDate(b.updated)}` : blogDate(b.date)} readMins={mins} />
            </div>
          </div>
        </header>

        {/* Cover */}
        <div className={`${wrap} -mt-[clamp(96px,14vw,190px)]`}>
          <div className="relative mx-auto aspect-[16/9] max-w-[1120px] overflow-hidden rounded-3xl bg-cream shadow-[0_30px_70px_rgb(20_47_82/.18)]">
            <Image src={b.cover.src} alt={b.cover.alt} fill priority sizes="(min-width: 1160px) 1120px, 100vw" className="object-cover" />
          </div>
        </div>

        <div className={`${wrap} grid gap-10 py-[clamp(36px,5vw,72px)] lg:grid-cols-[200px_minmax(0,1fr)_320px] lg:gap-10 xl:grid-cols-[220px_minmax(0,1fr)_340px] xl:gap-14`}>
          {/* Contents (large screens) */}
          <aside className="hidden lg:block">
            <div className="sticky top-[100px] grid gap-8">
              <BlogTocRail items={toc} />
              <div>
                <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-mute">Share</p>
                <ShareButtons url={url} title={b.title} compact />
              </div>
            </div>
          </aside>

          {/* Article */}
          <article id="article-body" className="mx-auto w-full min-w-0 max-w-[760px]">
            <p className="text-[clamp(18px,1.6vw,20px)] leading-[1.75] text-ink first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-display first-letter:text-[64px] first-letter:font-bold first-letter:leading-[0.85] first-letter:text-brand">
              {rich(b.intro)}
            </p>

            <div className="mt-8 lg:hidden">
              <BlogToc items={toc} />
            </div>

            <div className="mt-12 grid gap-14">
              {b.sections.map((s, i) => (
                <Section key={s.heading} s={s} n={i + 1} />
              ))}
            </div>

            {/* End of article */}
            <div className="mt-14 grid gap-6 border-t border-line pt-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-2">
                  {b.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line bg-cream-2 px-3.5 py-1.5 text-[13px] font-semibold text-ink">
                      #{t}
                    </li>
                  ))}
                </ul>
                <ShareButtons url={url} title={b.title} />
              </div>
              <div className="flex flex-col gap-5 rounded-3xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <p className="font-display text-[22px] font-bold leading-tight">Want an expert to take a look?</p>
                  <p className="mt-1.5 text-[15px] text-white/80">Book a free site visit and get a written, itemised quote.</p>
                </div>
                <LeadButton className={`${btn.light} flex-none`}>Book a free visit</LeadButton>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="grid content-start gap-8">
            <Link
              href="/resources/tools/paint-quotation"
              aria-label="Painting Quotation Calculator: find out your painting cost with a quick estimate"
              className="block overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(20_47_82/.14)]"
            >
              <Image src="/services/painting-quotation-calculator.png" alt="Painting Quotation Calculator: find out your painting cost with a quick estimate" width={2400} height={2006} sizes="340px" className="h-auto w-full" />
            </Link>
            <div className="lg:sticky lg:top-[100px]">
              <div className="rounded-3xl border border-line bg-cream-2 p-5">
                <h2 className="font-display text-[22px] font-bold leading-tight text-ink">Need help with your painting?</h2>
                <p className="mb-4 mt-1.5 text-[14px] text-mute">Fill in the form and our expert will call you to book a free site visit.</p>
                <LeadFormCard idPrefix="bl" className="!shadow-[0_12px_32px_rgb(15_20_28/.10)]" />
              </div>
            </div>
          </aside>
        </div>

        {b.faqs.length > 0 && <FAQ items={b.faqs} title="Frequently Asked Questions" openFirst />}

        {/* More articles */}
        <section className="bg-cream-2 py-[clamp(56px,7vw,96px)]">
          <div className={wrap}>
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold">Keep reading</p>
                <h2 className="mt-2 font-display text-[clamp(26px,3vw,38px)] font-bold tracking-tight">More from our blog</h2>
              </div>
              <Link href="/blogs" className="flex-none text-[15px] font-semibold text-brand no-underline hover:underline">
                See all blogs →
              </Link>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <BlogCard p={card(p)} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
