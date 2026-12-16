import {
  SITEMAP_BASE_URL,
  SITEMAP_RESPONSE_HEADERS,
  getRegionSitemapUrls,
  getMaxLastmod,
  renderSitemapIndexXml,
  type SitemapIndexEntry,
} from "@/data/sitemap-config";
import { isRegionPublic } from "@/data/regions";

export const dynamic = "force-dynamic";

export async function GET() {
  const regions: Array<{ code: "au" | "us" | "ca" | "nz" | "in"; path: string }> = [
    { code: "au", path: "/sitemap-au.xml" },
    { code: "us", path: "/sitemap-us.xml" },
    { code: "ca", path: "/sitemap-ca.xml" },
    { code: "nz", path: "/sitemap-nz.xml" },
    ...(isRegionPublic("in") ? [{ code: "in" as const, path: "/sitemap-in.xml" }] : []),
  ];

  // Regions are built in parallel; they share one cached WordPress fetch.
  const built = await Promise.all(
    regions.map(async (reg) => ({ reg, urls: await getRegionSitemapUrls(reg.code) }))
  );

  const sitemaps: SitemapIndexEntry[] = built
    .filter(({ urls }) => urls.length > 0)
    .map(({ reg, urls }) => ({
      loc: `${SITEMAP_BASE_URL}${reg.path}`,
      lastmod: getMaxLastmod(urls),
    }));

  const xml = renderSitemapIndexXml(sitemaps);
  return new Response(xml, {
    status: 200,
    headers: SITEMAP_RESPONSE_HEADERS,
  });
}
