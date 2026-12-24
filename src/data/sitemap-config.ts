import { PAGE_AVAILABILITY, INDEX_YEAR_8_10, type RegionCode } from "@/data/page-availability";
import { isRegionPublic } from "@/data/regions";
import { REGION_LOCALE_MAP, type Region } from "@/utils/seo";
import { getAllSlugsForSitemap } from "@/lib/blog-data";
import { safeRedisGet } from "@/lib/admin-redis";
import { rewriteStagingOriginUrl, proxyWpImageUrl } from "@/lib/blog-links";
import { buildBlogLanguages } from "@/lib/blog-alternates";

export const SITEMAP_BASE_URL = "https://www.tutorexel.com";

/**
 * Known last-changed dates for pages whose content is edited on a schedule.
 * Other static pages carry no <lastmod>: a single hardcoded date on every URL
 * tells search engines nothing and teaches them to ignore lastmod altogether.
 * Add a page here (with the real date) when its content changes meaningfully.
 */
const PAGE_LASTMOD_MAP: Record<string, string> = {
  "/privacy": "2026-10-06T00:00:00Z",
  "/terms": "2026-10-06T00:00:00Z",
  "/refund": "2026-10-06T00:00:00Z",
  "/cookies": "2026-10-06T00:00:00Z",
  "/research": "2026-03-01T00:00:00Z",
  "/research/australian-tutoring-report-2026": "2026-03-01T00:00:00Z",
};

export const SITEMAP_RESPONSE_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=86400",
};

const EXCLUDED_PATHS = new Set([
  "/login",
  "/thank-you",
  "/free-trial-booking/thank-you",
  "/careers/apply",
  "/home-v1",
  "/enroll",
  "/links",
  "/co-curricular/guitar/enquire",
  "/co-curricular/piano/enquire",
  "/free-trial-booking",
  // Keep TODO tutor hubs out of sitemap until copy is supplied
  "/online-maths-tutor",
  "/online-english-tutor",
  "/online-math-tutor",
  "/online-reading-tutor",
]);

const PAGE_IMAGES_MAP: Record<string, string[]> = {
  "/": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/about": [`${SITEMAP_BASE_URL}/images/about/curriculum-section-image.webp`],
  "/pricing": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/contact": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/careers": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/free-assessment": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/free-trial": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/free-trial-booking": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/results": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/subscription": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/co-curricular": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/homeschooling": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/co-curricular/guitar": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/co-curricular/guitar/enquire": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/co-curricular/piano": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/co-curricular/piano/enquire": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/blog": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/subjects": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/exam-prep": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/mock-test": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/mock-test/naplan": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/mock-test/staar": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/mock-test/eqao": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/online-tutoring": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/online-maths-tutor": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/online-english-tutor": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/online-math-tutor": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
  "/online-reading-tutor": [`${SITEMAP_BASE_URL}/images/og-hero.jpg`],
};

export interface SitemapUrlEntry {
  loc: string;
  lastmod?: string;
  images: string[];
  alternates: Record<string, string>;
}

export function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function getRegionalUrl(path: string, region: RegionCode): string {
  const isRoot = path === "/";
  if (region === "au") {
    return isRoot ? SITEMAP_BASE_URL : `${SITEMAP_BASE_URL}${path}`;
  }
  return isRoot ? `${SITEMAP_BASE_URL}/${region}` : `${SITEMAP_BASE_URL}/${region}${path}`;
}

export async function getRegionSitemapUrls(region: RegionCode): Promise<SitemapUrlEntry[]> {
  if (!isRegionPublic(region)) {
    return [];
  }

  const result: SitemapUrlEntry[] = [];

  // Fetch Redis exclusions and custom URLs safely
  let redisExcluded = new Set<string>();
  try {
    const stored = await safeRedisGet<string[]>("seo:sitemap:excluded", []);
    if (Array.isArray(stored)) {
      redisExcluded = new Set(stored);
    }
  } catch {
    // Fail safe to built-in EXCLUDED_PATHS
  }

  // 1. Static and registered pages from PAGE_AVAILABILITY for this region
  for (const entry of PAGE_AVAILABILITY) {
    if (!entry.regions.includes(region)) {
      continue;
    }

    if (EXCLUDED_PATHS.has(entry.path) || redisExcluded.has(entry.path)) {
      continue;
    }

    const pageUrl = getRegionalUrl(entry.path, region);
    if (redisExcluded.has(pageUrl)) {
      continue;
    }

    const isYear8to10 = /^\/subjects\/(year|grade|class)-(8|9|10)(\/|$)/.test(entry.path);
    if (!INDEX_YEAR_8_10 && isYear8to10) {
      continue;
    }

    const publicRegions = entry.regions.filter((r) => isRegionPublic(r));
    const isUnique = publicRegions.length <= 1 || Boolean(entry.isMarketUnique);
    const clusterLanguages: Record<string, string> = {};
    if (isUnique) {
      const locale = REGION_LOCALE_MAP[region as Region];
      clusterLanguages[locale] = pageUrl;
    } else {
      for (const reg of publicRegions) {
        const locale = REGION_LOCALE_MAP[reg as Region];
        clusterLanguages[locale] = getRegionalUrl(entry.path, reg);
      }
      const defaultRegion = publicRegions.includes("au") ? "au" : publicRegions[0] || "au";
      clusterLanguages["x-default"] = getRegionalUrl(entry.path, defaultRegion);
    }

    const images = PAGE_IMAGES_MAP[entry.path] || [];
    const pageLastmod = PAGE_LASTMOD_MAP[entry.path];

    result.push({
      loc: pageUrl,
      lastmod: pageLastmod,
      images,
      alternates: clusterLanguages,
    });
  }

  // 2. Dynamic Sanity blog posts assigned to this region
  const sampleSlugs = new Set([
    "sample-article-us",
    "sample-article-ca",
    "sample-article-nz",
  ]);

  const sanityPosts = await getAllSlugsForSitemap();
  const publishedBlogKeys = new Set<string>();
  for (const post of sanityPosts) {
    if (!post.slug || post.noindex) continue;
    const r = (post.region?.toLowerCase() || "au");
    publishedBlogKeys.add(`${["au", "us", "ca", "nz", "in"].includes(r) ? r : "au"}:${post.slug}`);
  }
  const validPosts = sanityPosts.filter((post) => {
    if (!post.slug) return false;
    if (post.noindex) return false;
    if (sampleSlugs.has(post.slug)) return false;
    if (/^\d+$/.test(post.slug)) return false;

    const rawRegion = (post.region?.toLowerCase() || "au") as RegionCode;
    const normalizedRegion: RegionCode = (["au", "us", "ca", "nz", "in"].includes(rawRegion)
      ? rawRegion
      : "au") as RegionCode;
    return normalizedRegion === region;
  });

  for (const post of validPosts) {
    const prefix = region === "au" ? "" : `/${region}`;
    const postUrl = rewriteStagingOriginUrl(`${SITEMAP_BASE_URL}${prefix}/blog/${post.slug}`);

    if (redisExcluded.has(postUrl) || redisExcluded.has(`/blog/${post.slug}`)) {
      continue;
    }

    let lastmod: string | undefined;
    for (const raw of [post._updatedAt, post.publishedAt]) {
      if (!raw) continue;
      const d = new Date(raw);
      if (!isNaN(d.getTime())) {
        lastmod = d.toISOString();
        break;
      }
    }

    const alternates = buildBlogLanguages(post.slug, region as Region, publishedBlogKeys);

    const images: string[] = [];
    if (post.imageUrl) {
      images.push(proxyWpImageUrl(post.imageUrl, true));
    } else {
      images.push(`${SITEMAP_BASE_URL}/images/og-hero.jpg`);
    }

    result.push({
      loc: postUrl,
      lastmod,
      images,
      alternates,
    });
  }

  // 3. Custom URLs added via Admin Panel
  try {
    const customList = await safeRedisGet<Array<{ loc: string; lastmod: string }>>(
      `seo:sitemap:custom:${region}`,
      []
    );
    if (Array.isArray(customList)) {
      for (const item of customList) {
        if (item.loc && !redisExcluded.has(item.loc)) {
          result.push({
            loc: item.loc,
            lastmod: item.lastmod || undefined,
            images: [],
            alternates: {},
          });
        }
      }
    }
  } catch {
    // Fail safe
  }

  return result;
}

/** Latest lastmod across a sitemap's URLs, or undefined when none carry one. */
export function getMaxLastmod(urls: SitemapUrlEntry[]): string | undefined {
  let maxTime = -Infinity;
  let maxDate: string | undefined;
  for (const item of urls) {
    if (!item.lastmod) continue;
    const t = new Date(item.lastmod).getTime();
    if (!isNaN(t) && t > maxTime) {
      maxTime = t;
      maxDate = item.lastmod;
    }
  }
  return maxDate;
}

export function renderUrlSetXml(urls: SitemapUrlEntry[]): string {
  const urlNodes = urls.map((u) => {
    const alternateNodes = Object.entries(u.alternates)
      .map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(href)}" />`)
      .join("\n");

    const imageNodes = u.images
      .map((img) => `    <image:image>\n      <image:loc>${escapeXml(img)}</image:loc>\n    </image:image>`)
      .join("\n");

    return `  <url>
    <loc>${escapeXml(u.loc)}</loc>
${u.lastmod ? `    <lastmod>${escapeXml(u.lastmod)}</lastmod>\n` : ""}${alternateNodes ? alternateNodes + "\n" : ""}${imageNodes ? imageNodes + "\n" : ""}  </url>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes}
</urlset>
`;
}

export interface SitemapIndexEntry {
  loc: string;
  lastmod?: string;
}

export function renderSitemapIndexXml(sitemaps: SitemapIndexEntry[]): string {
  const sitemapNodes = sitemaps.map((s) => `  <sitemap>
    <loc>${escapeXml(s.loc)}</loc>
${s.lastmod ? `    <lastmod>${escapeXml(s.lastmod)}</lastmod>\n` : ""}  </sitemap>`).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapNodes}
</sitemapindex>
`;
}
