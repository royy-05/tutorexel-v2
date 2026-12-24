import { SanityPost } from '@/sanity/types';
import { WordPressRawPost, WordPressRegionTerm } from './types';
import { mapWordPressPostToSanity } from './mapper';

const WP_FETCH_TIMEOUT_MS = 15_000;
const WP_MAX_RETRIES = 4;
const WP_RETRY_BACKOFF_MS = [500, 1500, 3000, 6000];
const WP_MEMORY_CACHE_TTL_MS = 5 * 60 * 1000;

interface WpCacheEntry<T> {
  value: T;
  expiresAt: number;
}

const wpMemoryCache = new Map<string, WpCacheEntry<unknown>>();
const wpInFlightRequests = new Map<string, Promise<unknown>>();

/**
 * Marks cached WordPress list/slug entries as stale so the next request fetches
 * fresh data, while keeping the last good value as a fallback if WP fails.
 */
export function expireWpMemoryCache(): void {
  for (const entry of wpMemoryCache.values()) {
    entry.expiresAt = 0;
  }
}

async function cachedWithFallback<T>(
  key: string,
  fetcher: () => Promise<T>
): Promise<T> {
  const existing = wpMemoryCache.get(key) as WpCacheEntry<T> | undefined;
  if (existing && Date.now() < existing.expiresAt) {
    return existing.value;
  }

  const inFlight = wpInFlightRequests.get(key) as Promise<T> | undefined;
  if (inFlight) {
    return inFlight;
  }

  const promise = (async () => {
    try {
      const value = await fetcher();
      wpMemoryCache.set(key, {
        value,
        expiresAt: Date.now() + WP_MEMORY_CACHE_TTL_MS,
      });
      return value;
    } catch (err) {
      if (existing) {
        console.warn(`[WordPress] Refresh failed for "${key}", serving stale cache:`, err);
        return existing.value;
      }
      throw err;
    } finally {
      wpInFlightRequests.delete(key);
    }
  })();

  wpInFlightRequests.set(key, promise);
  return promise;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || status >= 500;
}

/**
 * Fetches from WordPress REST API with timeout and short retry/backoff.
 * - Retries on network error, timeout, 429, or 5xx.
 * - Never retries on 404 (real non-existent resource).
 * - Throws on transient failures / exhausted retries so Next.js ISR keeps
 *   the last good cached response instead of caching a 404.
 */
async function wpFetch(
  url: string,
  nextOptions: NextFetchRequestConfig = { revalidate: 60, tags: ['blog'] }
): Promise<Response> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= WP_MAX_RETRIES; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), WP_FETCH_TIMEOUT_MS);

    try {
      const res = await fetch(url, {
        next: nextOptions,
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (res.ok || res.status === 404) {
        return res;
      }

      if (isRetryableStatus(res.status) && attempt < WP_MAX_RETRIES) {
        await delay(WP_RETRY_BACKOFF_MS[attempt] ?? 6000);
        continue;
      }

      if (isRetryableStatus(res.status)) {
        throw new Error(`[WordPress] Retryable HTTP ${res.status} from ${url}`);
      }

      return res;
    } catch (err) {
      clearTimeout(timer);
      lastError = err;

      if (attempt < WP_MAX_RETRIES) {
        await delay(WP_RETRY_BACKOFF_MS[attempt] ?? 6000);
        continue;
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error(`[WordPress] Fetch failed for ${url}: ${String(lastError)}`);
}

function getWpBaseUrl(): string {
  const url = process.env.WP_API_URL || '';
  return url.trim().replace(/\/+$/, '');
}

// In-memory cache for region terms
let regionTermsCache: Record<string, number> | null = null;

function getIndiaTermId(): number | undefined {
  const envVal = process.env.WP_REGION_ID_IN;
  if (!envVal) return undefined;
  const parsed = parseInt(envVal.trim(), 10);
  return !isNaN(parsed) && parsed > 0 ? parsed : undefined;
}

export async function getRegionTermsMap(): Promise<Record<string, number>> {
  if (regionTermsCache) {
    return regionTermsCache;
  }

  const inId = getIndiaTermId();

  const baseUrl = getWpBaseUrl();
  const fallbackMap: Record<string, number> = {
    au: 11,
    us: 12,
    ca: 13,
    nz: 14,
    ...(inId ? { in: inId } : {}),
  };

  if (!baseUrl) {
    return fallbackMap;
  }

  try {
    const res = await wpFetch(`${baseUrl}/wp-json/wp/v2/region?per_page=100`, {
      revalidate: 3600,
      tags: ['blog'],
    });
    if (res.ok) {
      const terms: WordPressRegionTerm[] = await res.json();
      if (Array.isArray(terms) && terms.length > 0) {
        const map: Record<string, number> = {};
        for (const term of terms) {
          if (term.slug && term.id) {
            map[term.slug.toLowerCase()] = term.id;
          }
        }
        const merged: Record<string, number> = { ...fallbackMap, ...map };
        if (inId) {
          merged.in = inId;
        } else {
          delete merged.in;
        }
        regionTermsCache = merged;
        return regionTermsCache;
      }
    }
  } catch (err) {
    console.warn('[WordPress] Failed to fetch region terms from WP REST API, using default map:', err);
  }

  return fallbackMap;
}

function isPostInRegion(
  post: WordPressRawPost,
  regionId: number | undefined,
  cleanRegion: string
): boolean {
  if (regionId && Array.isArray(post.region) && post.region.includes(regionId)) {
    return true;
  }
  if (post._embedded && Array.isArray(post._embedded['wp:term'])) {
    const regTerm = post._embedded['wp:term'].flat().find((t) => t && t.taxonomy === 'region');
    if (regTerm && regTerm.slug && regTerm.slug.toLowerCase() === cleanRegion) {
      return true;
    }
  }
  return false;
}

function resolvePostOwnRegion(
  post: WordPressRawPost,
  regionMap: Record<string, number>
): string | null {
  if (post._embedded && Array.isArray(post._embedded['wp:term'])) {
    const regTerm = post._embedded['wp:term'].flat().find((t) => t && t.taxonomy === 'region');
    const slug = regTerm?.slug?.toLowerCase();
    if (slug && ['au', 'us', 'ca', 'nz', 'in'].includes(slug)) {
      return slug;
    }
  }
  if (Array.isArray(post.region) && post.region.length > 0) {
    for (const [slug, id] of Object.entries(regionMap)) {
      if (['au', 'us', 'ca', 'nz', 'in'].includes(slug) && post.region.includes(id)) {
        return slug;
      }
    }
  }
  return null;
}

/**
 * Query string for list cards/related posts: omits full content and tx_sections
 * so paginated list payloads stay compact.
 */
const LIST_POST_QUERY =
  '_embed=wp:featuredmedia,wp:term&_fields=id,slug,date,date_gmt,modified,modified_gmt,title,excerpt,region,meta,featured_media,_links,_embedded';

/**
 * Query string for the sitemap: only the fields the mapper needs for slug,
 * region, dates, noindex and featured image.
 */
const SITEMAP_POST_QUERY =
  '_embed=wp:featuredmedia,wp:term&_fields=id,slug,date,date_gmt,modified,modified_gmt,region,meta,featured_media,title,_links,_embedded';

export async function fetchAllWordPressPosts(
  queryFilter: string = '',
  embedQuery: string = '_embed=1'
): Promise<WordPressRawPost[]> {
  const baseUrl = getWpBaseUrl();
  if (!baseUrl) {
    return [];
  }

  return cachedWithFallback(`all-posts:${queryFilter}|${embedQuery}`, async () => {
    const allPosts: WordPressRawPost[] = [];
    let page = 1;
    let totalPages = 1;

    while (page <= totalPages) {
      const url = `${baseUrl}/wp-json/wp/v2/posts${queryFilter ? (queryFilter.startsWith('?') ? queryFilter : `?${queryFilter}`) : '?'}${queryFilter ? '&' : ''}${embedQuery}&per_page=100&page=${page}`;

      const res = await wpFetch(url, { revalidate: 60, tags: ['blog'] });

      if (res.status === 404 || (res.status === 400 && page > 1)) {
        break;
      }

      if (!res.ok) {
        throw new Error(`[WordPress] Unexpected HTTP ${res.status} fetching posts page ${page}`);
      }

      const totalPagesHeader = res.headers.get('X-WP-TotalPages');
      if (totalPagesHeader) {
        const parsed = parseInt(totalPagesHeader, 10);
        if (!isNaN(parsed) && parsed > 0) {
          totalPages = parsed;
        }
      }

      const posts: WordPressRawPost[] = await res.json();
      if (!Array.isArray(posts) || posts.length === 0) {
        break;
      }

      allPosts.push(...posts);
      page++;
    }

    return allPosts;
  });
}

export async function getWpPostsByRegion(region: string): Promise<SanityPost[]> {
  const cleanRegion = (region || 'au').toLowerCase().trim();
  return cachedWithFallback(`region-posts:${cleanRegion}`, async () => {
    const regionMap = await getRegionTermsMap();
    const regionId = regionMap[cleanRegion];

    if (cleanRegion === 'in') {
      if (!regionId) {
        return [];
      }
      const rawPosts = await fetchAllWordPressPosts(`?region=${regionId}`, LIST_POST_QUERY);
      return rawPosts
        .filter((post) => isPostInRegion(post, regionId, 'in'))
        .map((post) => mapWordPressPostToSanity(post, 'in'));
    }

    const query = regionId ? `?region=${regionId}` : '';
    const rawPosts = await fetchAllWordPressPosts(query, LIST_POST_QUERY);

    return rawPosts.map((post) => mapWordPressPostToSanity(post, cleanRegion));
  });
}

export async function getWpPostBySlugAndRegion(
  slug: string,
  region: string
): Promise<SanityPost | null> {
  const baseUrl = getWpBaseUrl();
  if (!slug) {
    return null;
  }
  if (!baseUrl) {
    return null;
  }

  const cleanRegion = (region || 'au').toLowerCase().trim();
  const regionMap = await getRegionTermsMap();
  const regionId = regionMap[cleanRegion];

  if (cleanRegion === 'in' && !regionId) {
    return null;
  }

  const url = `${baseUrl}/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed=1`;
  const res = await wpFetch(url, { revalidate: 60, tags: ['blog'] });

  // Only treat an explicit 404 or empty array from a successful WP response as not found
  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error(`[WordPress] Unexpected HTTP ${res.status} fetching slug "${slug}"`);
  }

  const posts: WordPressRawPost[] = await res.json();
  if (!Array.isArray(posts) || posts.length === 0) {
    return null;
  }

  if (regionId) {
    const match = posts.find((p) => isPostInRegion(p, regionId, cleanRegion));
    if (match) {
      return mapWordPressPostToSanity(match, cleanRegion);
    }
    if (cleanRegion === 'in') {
      return null;
    }
  } else if (cleanRegion === 'in') {
    return null;
  }

  // Only serve fallback when post has NO region data at all; cross-region posts
  // return null so callers can 301/permanentRedirect to the owning region URL.
  const ownRegion = resolvePostOwnRegion(posts[0], regionMap);
  if (ownRegion && ownRegion !== cleanRegion) {
    return null;
  }

  return mapWordPressPostToSanity(posts[0], cleanRegion);
}

/**
 * Returns the canonical owning region ("au" | "us" | "ca" | "nz" | "in") for a WP
 * post slug based on its WordPress region IDs/terms, or null if none is set or WP 404s.
 */
export async function getWpPostOwnerRegion(slug: string): Promise<string | null> {
  const baseUrl = getWpBaseUrl();
  if (!slug || !baseUrl) {
    return null;
  }

  const regionMap = await getRegionTermsMap();
  const url = `${baseUrl}/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed=wp:term&_fields=id,slug,region,_embedded`;
  const res = await wpFetch(url, { revalidate: 60, tags: ['blog'] });

  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`[WordPress] Unexpected HTTP ${res.status} resolving owner region for "${slug}"`);
  }

  const posts: WordPressRawPost[] = await res.json();
  if (!Array.isArray(posts) || posts.length === 0) {
    return null;
  }

  return resolvePostOwnRegion(posts[0], regionMap);
}

export async function getWpRelatedPosts(
  slug: string,
  region: string
): Promise<SanityPost[]> {
  try {
    const regionPosts = await getWpPostsByRegion(region);
    return regionPosts
      .filter((p) => p.slug !== slug)
      .slice(0, 3);
  } catch (err) {
    console.warn(`[WordPress] Failed to fetch related posts for "${slug}":`, err);
    return [];
  }
}

export async function getWpAllSlugsByRegion(region: string): Promise<string[]> {
  const cleanRegion = (region || 'au').toLowerCase().trim();
  return cachedWithFallback(`region-slugs:${cleanRegion}`, async () => {
    const posts = await getWpPostsByRegion(cleanRegion);
    return posts.map((p) => p.slug);
  });
}

export async function getWpAllSlugsForSitemap(): Promise<
  Array<{
    slug: string;
    region: string;
    publishedAt?: string;
    _updatedAt?: string;
    noindex?: boolean;
    imageUrl?: string;
  }>
> {
  return cachedWithFallback('sitemap-slugs', async () => {
    const rawPosts = await fetchAllWordPressPosts('', SITEMAP_POST_QUERY);
    return rawPosts.map((wp) => {
      const mapped = mapWordPressPostToSanity(wp);
      return {
        slug: mapped.slug,
        region: mapped.region,
        publishedAt: mapped.publishedAt,
        _updatedAt: mapped._updatedAt || mapped.publishedAt,
        noindex: mapped.noindex,
        imageUrl: mapped.imageUrl,
      };
    });
  });
}
