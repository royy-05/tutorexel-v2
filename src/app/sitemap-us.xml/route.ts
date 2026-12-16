import {
  SITEMAP_RESPONSE_HEADERS,
  getRegionSitemapUrls,
  renderUrlSetXml,
} from "@/data/sitemap-config";

export const dynamic = "force-dynamic";

export async function GET() {
  const urls = await getRegionSitemapUrls("us");
  const xml = renderUrlSetXml(urls);
  return new Response(xml, {
    status: 200,
    headers: SITEMAP_RESPONSE_HEADERS,
  });
}
