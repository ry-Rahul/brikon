import { serveSectionSitemap } from "@/lib/sitemap";

type Props = { params: Promise<{ section: string; part: string }> };

export async function GET(_request: Request, { params }: Props) {
  const { section, part } = await params;
  const partNumber = Number.parseInt(part, 10);
  if (!/^\d+$/.test(part) || partNumber < 1) {
    return new Response("Sitemap part not found", { status: 404 });
  }
  return serveSectionSitemap(section, partNumber);
}
