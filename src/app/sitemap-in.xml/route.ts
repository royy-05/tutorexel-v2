import {
  SITEMAP_RESPONSE_HEADERS,
  getRegionSitemapUrls,
  renderUrlSetXml,
} from "@/data/sitemap-config";
import { isRegionPublic } from "@/data/regions";

export const revalidate = 300;

export async function GET() {
  if (!isRegionPublic("in")) {
    const emptyXml = renderUrlSetXml([]);
    return new Response(emptyXml, {
      status: 200,
      headers: SITEMAP_RESPONSE_HEADERS,
    });
  }

  const urls = await getRegionSitemapUrls("in");
  const xml = renderUrlSetXml(urls);
  return new Response(xml, {
    status: 200,
    headers: SITEMAP_RESPONSE_HEADERS,
  });
}
