export type BlogRegionCode = "au" | "us" | "ca" | "nz" | "in";

interface SlugCacheEntry {
  map: Map<string, BlogRegionCode | null>;
  expiresAt: number;
}

const SLUG_CACHE_TTL_MS = 5 * 60 * 1000;
const EDGE_WP_TIMEOUT_MS = 5_000;

let slugCache: SlugCacheEntry | null = null;
let inFlightLoad: Promise<Map<string, BlogRegionCode | null>> | null = null;

function getDefaultRegionIdMap(): Map<number, BlogRegionCode> {
  const map = new Map<number, BlogRegionCode>([
    [11, "au"],
    [12, "us"],
    [13, "ca"],
    [14, "nz"],
  ]);
  const inId = process.env.WP_REGION_ID_IN
    ? parseInt(process.env.WP_REGION_ID_IN.trim(), 10)
    : NaN;
  if (!isNaN(inId) && inId > 0) {
    map.set(inId, "in");
  }
  return map;
}

async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), EDGE_WP_TIMEOUT_MS);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function loadSlugRegionMap(baseUrl: string): Promise<Map<string, BlogRegionCode | null>> {
  const idToRegion = getDefaultRegionIdMap();

  try {
    const termsRes = await fetchWithTimeout(`${baseUrl}/wp-json/wp/v2/region?per_page=100`);
    if (termsRes.ok) {
      const terms = (await termsRes.json()) as Array<{ id?: number; slug?: string }>;
      if (Array.isArray(terms)) {
        for (const t of terms) {
          const slug = t.slug?.toLowerCase();
          if (t.id && slug && ["au", "us", "ca", "nz", "in"].includes(slug)) {
            idToRegion.set(t.id, slug as BlogRegionCode);
          }
        }
      }
    }
  } catch {
    // Keep fallback region IDs
  }

  const slugMap = new Map<string, BlogRegionCode | null>();
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages) {
    const res = await fetchWithTimeout(
      `${baseUrl}/wp-json/wp/v2/posts?_fields=slug,region&per_page=100&page=${page}`
    );
    if (res.status === 404 || (res.status === 400 && page > 1)) {
      break;
    }
    if (!res.ok) {
      throw new Error(`WP slug list HTTP ${res.status}`);
    }
    const header = res.headers.get("X-WP-TotalPages");
    if (header) {
      const parsed = parseInt(header, 10);
      if (!isNaN(parsed) && parsed > 0) {
        totalPages = parsed;
      }
    }

    const items = (await res.json()) as Array<{ slug?: string; region?: number[] }>;
    if (!Array.isArray(items) || items.length === 0) {
      break;
    }

    for (const item of items) {
      const slug = item.slug?.trim().toLowerCase();
      if (!slug) continue;
      let resolved: BlogRegionCode | null = null;
      if (Array.isArray(item.region)) {
        for (const rid of item.region) {
          const mapped = idToRegion.get(rid);
          if (mapped) {
            resolved = mapped;
            break;
          }
        }
      }
      slugMap.set(slug, resolved);
    }

    page++;
  }

  return slugMap;
}

/**
 * Returns a 5-minute cached map of known WordPress post slug -> owning region
 * (`null` when the post has no region ID assigned in WordPress).
 * Serves stale cache on upstream failure; never blocks or fails requests.
 */
export async function getCachedWpSlugRegionMap(): Promise<Map<string, BlogRegionCode | null>> {
  if ((process.env.BLOG_SOURCE || "").toLowerCase().trim() !== "wordpress") {
    return new Map();
  }
  const baseUrl = (process.env.WP_API_URL || "").trim().replace(/\/+$/, "");
  if (!baseUrl) {
    return new Map();
  }

  if (slugCache && Date.now() < slugCache.expiresAt) {
    return slugCache.map;
  }

  if (inFlightLoad) {
    return inFlightLoad;
  }

  inFlightLoad = (async () => {
    try {
      const map = await loadSlugRegionMap(baseUrl);
      slugCache = { map, expiresAt: Date.now() + SLUG_CACHE_TTL_MS };
      return map;
    } catch {
      return slugCache ? slugCache.map : new Map<string, BlogRegionCode | null>();
    } finally {
      inFlightLoad = null;
    }
  })();

  return inFlightLoad;
}
