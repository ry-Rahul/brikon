import type { Metadata, Viewport } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";

// Fredoka is a variable font (weights 300–700), used for headings and body text.
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });

export const metadata: Metadata = {
  title: "Brikon Paints | Paints, colours & painting services",
  description:
    "Brikon Paints: interior and exterior paints, waterproofing, wood finishes and professional home painting services. Book a free site survey today.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fredoka.variable}>
      <body>{children}</body>
    </html>
  );
}
