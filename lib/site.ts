import type { Metadata } from "next";
import { RATES } from "@/lib/pricing";

/** The public address of the website, without a trailing slash. Set NEXT_PUBLIC_SITE_URL when the domain changes. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.brikon.in").replace(/\/+$/, "");
export const SITE_NAME = "Brikon Home Painting";

/** Home page title and description (also the default for pages without their own) */
export const HOME_TITLE = "Brikon Home Painting | House Painters in Delhi NCR";
export const HOME_DESCRIPTION = `House painters in Noida, Greater Noida, Ghaziabad and Delhi. Interior and exterior painting from ₹${RATES.Economy}/sq ft with a free site visit and written quote.`;

/**
 * Business details for Google (structured data on every page). Keep them exactly the same as on
 * your Google Business Profile. Leave a field empty ("") rather than guessing.
 */
export const BUSINESS = {
  name: "Brikon Home Painting",
  description:
    "Home painting company in Noida & NCR: interior and exterior wall painting, waterproofing, texture and wood finishing, with a free site visit and itemised quote.",
  telephone: "+91-96674-59928", // the WhatsApp number used on the site
  email: "brikonindia@gmail.com",
  street: "Opposite Metro Pillar No. 232, Gali No. 7, Main Rd, Hoshiyarpur, Sector 51",
  city: "Noida",
  region: "Uttar Pradesh",
  postalCode: "201303",
  country: "IN",
  lat: 28.5847617761187,
  lng: 77.36938946959432,
  mapUrl: "https://maps.google.com/?cid=5757707155798139614",
  areaServed: ["Noida", "Greater Noida", "Ghaziabad", "Delhi"],
  /** Same as the footer: Mon–Sat, 9 am to 7 pm. Empty = not shown to Google. */
  openingHours: ["Mo-Sa 09:00-19:00"] as string[],
  priceRange: "₹₹",
  /** Official social profiles. Shown in the footer and given to Google as the business's profiles. */
  instagram: "https://www.instagram.com/brikon.in/",
  facebook: "https://www.facebook.com/profile.php?id=61597685221414",
  youtube: "https://www.youtube.com/@BrikonHomePainting",
  x: "https://x.com/BrikonPainting",
};

/** Default link-preview image (app/opengraph-image.jpg), used when a page has no picture of its own. */
const OG_IMAGE = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Brikon Home Painting – expert wall painting services in Noida & NCR" };

/**
 * Title, description, canonical address and link-preview text for a page, kept in step.
 * `path` is the page address, e.g. "/services/wood-solutions".
 * `index: false` adds <meta name="robots" content="noindex, follow">: the page stays live and its links are
 * followed, but Google keeps it out of search results. Leave such pages out of the sitemap too.
 */
export function pageMeta(title: string, description: string, path: string, { index = true }: { index?: boolean } = {}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(!index && { robots: { index: false, follow: true } }),
    openGraph: { title, description, url: path, siteName: SITE_NAME, locale: "en_IN", type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

/** Structured data for the business and the website, added to every page. */
export function businessJsonLd() {
  const b = BUSINESS;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HousePainter",
        "@id": `${SITE_URL}/#business`,
        name: b.name,
        description: b.description,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image.jpg`,
        logo: `${SITE_URL}/apple-icon.png`,
        ...(b.telephone && { telephone: b.telephone }),
        ...(b.email && { email: b.email }),
        priceRange: b.priceRange,
        address: {
          "@type": "PostalAddress",
          streetAddress: b.street,
          addressLocality: b.city,
          addressRegion: b.region,
          postalCode: b.postalCode,
          addressCountry: b.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng },
        hasMap: b.mapUrl,
        sameAs: [b.facebook, b.instagram, b.youtube, b.x].filter(Boolean),
        areaServed: b.areaServed.map((name) => ({ "@type": "City", name })),
        ...(b.openingHours.length && { openingHours: b.openingHours }),
        makesOffer: [
          "Interior wall painting",
          "Exterior house painting",
          "Waterproofing",
          "Texture painting",
          "Wood polish and finishing",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { "@id": `${SITE_URL}/#business` },
        inLanguage: "en-IN",
      },
    ],
  };
}
