import { getPostBySlugAndRegion } from "@/lib/blog-data";
import { isRegionPublic } from "@/data/regions";
import { REGION_LOCALE_MAP, type Region } from "@/utils/seo";
import { rewriteStagingOriginUrl } from "@/lib/blog-links";

const BASE_URL = "https://www.tutorexel.com";
const BLOG_REGIONS: Region[] = ["au", "us", "ca", "nz", "in"];

/**
 * Localised copies of the same article share a base slug and end with a
 * country suffix, e.g. what-is-a-fraction-for-kids-australia and
 * what-is-a-fraction-for-kids-usa. These are linked with hreflang so search
 * engines treat them as regional versions rather than duplicates.
 */
export const BLOG_SLUG_SUFFIX: Record<Region, string> = {
  au: "-australia",
  us: "-usa",
  ca: "-canada",
  nz: "-new-zealand",
  in: "-india",
};

export function blogPostUrl(slug: string, region: Region): string {
  const prefix = region === "au" ? "" : `/${region}`;
  return rewriteStagingOriginUrl(`${BASE_URL}${prefix}/blog/${slug}`);
}

export function getBlogBaseSlug(slug: string, region: Region): string | null {
  const suffix = BLOG_SLUG_SUFFIX[region];
  if (!suffix || !slug.endsWith(suffix) || slug.length <= suffix.length) return null;
  return slug.slice(0, -suffix.length);
}

/**
 * Builds hreflang languages for a blog post from a known list of published
 * posts (used by the sitemap, which already has every slug).
 */
export function buildBlogLanguages(
  slug: string,
  region: Region,
  published: Set<string>
): Record<string, string> {
  const selfUrl = blogPostUrl(slug, region);
  const languages: Record<string, string> = { [REGION_LOCALE_MAP[region]]: selfUrl };
  const base = getBlogBaseSlug(slug, region);

  if (base) {
    for (const r of BLOG_REGIONS) {
      if (r === region || !isRegionPublic(r)) continue;
      const sibling = `${base}${BLOG_SLUG_SUFFIX[r]}`;
      if (published.has(`${r}:${sibling}`)) {
        languages[REGION_LOCALE_MAP[r]] = blogPostUrl(sibling, r);
      }
    }
  }

  languages["x-default"] = languages[REGION_LOCALE_MAP.au] || selfUrl;
  return languages;
}

/**
 * Canonical and hreflang for a blog post page. Looks up the sibling slugs
 * that the naming convention predicts, using the same cached per-post fetch
 * the page itself uses.
 */
export async function getBlogAlternates(slug: string, region: Region) {
  const canonical = blogPostUrl(slug, region);
  const base = getBlogBaseSlug(slug, region);
  const published = new Set<string>([`${region}:${slug}`]);

  if (base) {
    const candidates = BLOG_REGIONS.filter((r) => r !== region && isRegionPublic(r));
    const found = await Promise.all(
      candidates.map(async (r) => {
        const sibling = `${base}${BLOG_SLUG_SUFFIX[r]}`;
        try {
          const post = await getPostBySlugAndRegion(sibling, r);
          const postRegion = (post?.region || "au").toLowerCase();
          if (post && !post.noindex && post.slug === sibling && postRegion === r) {
            return `${r}:${sibling}`;
          }
        } catch {
          // A failed lookup only means that sibling is left out.
        }
        return null;
      })
    );
    for (const key of found) if (key) published.add(key);
  }

  return { canonical, languages: buildBlogLanguages(slug, region, published) };
}
