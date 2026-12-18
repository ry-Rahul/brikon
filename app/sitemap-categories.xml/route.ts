import { serveSectionSitemap } from "@/lib/sitemap";

export const dynamic = "force-static";

export async function GET() {
  return serveSectionSitemap("categories");
}
