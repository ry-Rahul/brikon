import type { Metadata, Viewport } from "next";
import { Fredoka, Instrument_Sans, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SITE_NAME, SITE_URL, businessJsonLd, pageMeta } from "@/lib/site";

// Variable fonts: Manrope (200–800) for headings, Instrument Sans (400–700, with italics) for body text,
// Fredoka (300–700) available as the `font-fredoka` utility.
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
// Google tag (Google Tag Manager container), on every page. Change the ID here if the container changes.
const GTM_ID = "GTM-MR72XRT9";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope-face", display: "swap" });

export const metadata: Metadata = {
  // Base for every relative link in the page head (canonical, link previews)
  metadataBase: new URL(SITE_URL),
  ...pageMeta(
    "Wall Painting Services in Noida & NCR | Home Painters | Brikon Home Painting",
    "Professional wall painting services in Noida, Greater Noida, Ghaziabad and Delhi NCR. Interior & exterior painting, waterproofing and wood polish with a free site visit and a clear per sq ft quote.",
    "/"
  ),
  applicationName: SITE_NAME,
  keywords: [
    "wall painting services",
    "home painting services Noida",
    "house painters near me",
    "wall paint",
    "interior wall painting",
    "exterior house painting",
    "waterproofing services Noida",
    "wood polish services",
    "painting contractors NCR",
  ],
  formatDetection: { telephone: true },
  // Google Search Console & Pinterest ownership checks; keep after verification
  verification: {
    google: "Nh_TU3aqCvItiEbrymwh7CbrEMwNr94SrX3W7wx5SDw",
    other: {
      "p:domain_verify": "3af93269dffc052b16591c45a90227ed",
    },
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // data-scroll-behavior: globals.css scrolls smoothly; this lets Next.js switch that off while it moves to
  // the top of a new page, otherwise the new page can stop halfway down (see Next.js "missing-data-scroll-behavior")
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fredoka.variable} ${manrope.variable} ${instrument.variable}`}>
      <body>
        {/* Google tag, as given by Google Ads / Tag Manager; Next.js loads it on every page once the page is usable */}
        <Script id="google-tag" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        {/* Business details for Google: a home painting company in Noida & NCR */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()).replace(/</g, "\\u003c") }} />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
