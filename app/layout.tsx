import type { Metadata, Viewport } from "next";
import { Fredoka, Instrument_Sans, Manrope } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

// Variable fonts: Manrope (200–800) for headings, Instrument Sans (400–700, with italics) for body text,
// Fredoka (300–700) available as the `font-fredoka` utility.
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope-face", display: "swap" });

export const metadata: Metadata = {
  title: "Brikon Paints | Paints, colours & painting services",
  description:
    "Brikon Paints: interior and exterior paints, waterproofing, wood finishes and professional home painting services. Book a free site survey today.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${manrope.variable} ${instrument.variable}`}>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
