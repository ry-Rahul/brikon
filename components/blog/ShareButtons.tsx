"use client";
import { useState } from "react";

const icon = "size-[18px]";
const NETWORKS = [
  {
    name: "WhatsApp",
    href: (u: string, t: string) => `https://wa.me/?text=${encodeURIComponent(`${t} ${u}`)}`,
    svg: <path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3zm4.9 12.7c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1a14 14 0 01-1.5-.6 11.6 11.6 0 01-4.4-3.9c-.5-.7-.9-1.6-.9-2.5s.5-1.4.7-1.6c.2-.2.4-.3.5-.3h.4c.1 0 .3 0 .5.4l.7 1.6c.1.1.1.3 0 .4l-.2.4-.4.4c-.1.1-.2.3-.1.5.2.3.6 1 1.3 1.6.9.8 1.6 1 1.9 1.1.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.6-.1 1.1z" fill="currentColor" />,
  },
  {
    name: "Facebook",
    href: (u: string) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}`,
    svg: <path d="M14 8.5V7c0-.7.5-1 1-1h1.5V3H14c-2.5 0-3.5 1.8-3.5 3.8v1.7H8.5V12h2v9H14v-9h2.3l.4-3.5H14z" fill="currentColor" />,
  },
  {
    name: "X",
    href: (u: string, t: string) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(u)}&text=${encodeURIComponent(t)}`,
    svg: <path d="M17.5 3h3l-6.6 7.6L21.7 21h-6.1l-4.8-6.2L5.3 21h-3l7.1-8.1L2 3h6.2l4.3 5.7L17.5 3zm-1.1 16.2h1.7L7.7 4.7H5.9l10.5 14.5z" fill="currentColor" />,
  },
  {
    name: "LinkedIn",
    href: (u: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(u)}`,
    svg: <path d="M6.5 8.5h-3V20h3V8.5zM5 3.5a1.8 1.8 0 100 3.6 1.8 1.8 0 000-3.6zM20.5 13.4c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.7-2.8 1.4V8.5h-3V20h3v-6c0-1.4.7-2.4 2-2.4s1.9.9 1.9 2.4v6h3.1v-6.6z" fill="currentColor" />,
  },
];

/** Share links for a post plus a "Copy link" button. `url` is the post's full address. */
export default function ShareButtons({ url, title, compact = false, className = "" }: { url: string; title: string; compact?: boolean; className?: string }) {
  const [copied, setCopied] = useState(false);
  const btn = `grid ${compact ? "size-8" : "size-10"} place-items-center rounded-full border border-line bg-white text-ink transition hover:border-brand hover:bg-brand hover:text-white cursor-pointer`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };
  return (
    <div className={`flex flex-wrap items-center ${compact ? "gap-1.5" : "gap-2"} ${className}`}>
      {NETWORKS.map((n) => (
        <a key={n.name} href={n.href(url, title)} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${n.name}`} className={btn}>
          <svg viewBox="0 0 24 24" aria-hidden className={icon}>
            {n.svg}
          </svg>
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="Copy link" className={btn}>
        <svg viewBox="0 0 24 24" aria-hidden className={icon}>
          {copied ? (
            <path d="M5 12l5 5L20 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          )}
        </svg>
      </button>
      <span aria-live="polite" className={compact ? "sr-only" : "text-[13px] font-semibold text-brand"}>
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}
