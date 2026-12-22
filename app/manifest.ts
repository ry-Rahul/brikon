import type { MetadataRoute } from "next";

// Served at /manifest.webmanifest: the name and icon used when the site is added to a phone's home screen.
// The two icons are in /public; the favicon and Apple icon are app/favicon.ico, app/icon*.png and app/apple-icon.png.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Brikon Home Painting",
    short_name: "Brikon",
    description: "Home painting, waterproofing and wood finishing services in Noida and Delhi NCR.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
