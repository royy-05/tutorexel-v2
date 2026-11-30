import {
  SITEMAP_RESPONSE_HEADERS,
  getRegionSitemapUrls,
  renderUrlSetXml,
} from "@/data/sitemap-config";

export const revalidate = 300;

export async function GET() {
  if (process.env.NEXT_PUBLIC_IN_LIVE !== "true") {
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
