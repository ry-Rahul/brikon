import type { Metadata, Viewport } from "next";
import { Fredoka, Manrope } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

// Both are variable fonts: Fredoka (300–700) for headings, Manrope (200–800) for body text.
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: "Brikon Paints | Paints, colours & painting services",
  description:
    "Brikon Paints: interior and exterior paints, waterproofing, wood finishes and professional home painting services. Book a free site survey today.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${manrope.variable}`}>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
