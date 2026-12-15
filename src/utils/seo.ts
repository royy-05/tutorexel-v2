import type { Metadata } from "next";
import { getPageAvailability, isPathMarketUnique, INDEX_YEAR_8_10, HREFLANG_MODE, type RegionCode } from "@/data/page-availability";
import { getPageMetadataItem } from "@/data/page-metadata";
import { SHEET_META } from "@/data/seo-sheet-meta";
import { decodeBlogText } from "@/lib/text-utils";
import { rewriteStagingOriginUrl } from "@/lib/blog-links";
import { normalizeCleanPath } from "@/data/page-availability";
import { isIndiaLive, isRegionPublic } from "@/data/regions";

export type Region = "au" | "us" | "ca" | "nz" | "in";

const BASE_URL = "https://www.tutorexel.com";

export const REGION_LOCALE_MAP: Record<Region, string> = {
  us: "en-US",
  au: "en-AU",
  ca: "en-CA",
  nz: "en-NZ",
  in: "en-IN",
};

export const REGION_OG_LOCALE_MAP: Record<Region, string> = {
  us: "en_US",
  au: "en_AU",
  ca: "en_CA",
  nz: "en_NZ",
  in: "en_IN",
};

/**
 * Normalizes a raw path by removing domain, regional prefixes,
 * and standardizing slashes.
 * e.g. "/au/about" -> "/about", "/" -> ""
 */
export function normalizePath(rawPath: string): string {
  let path = (rawPath || "").trim();

  // Strip protocol and domain if full URL was provided
  if (path.startsWith("http://") || path.startsWith("https://")) {
    try {
      const url = new URL(path);
      path = url.pathname;
    } catch {
      path = path.replace(/^https?:\/\/[^\/]+/, "");
    }
  }

  // Remove regional prefixes if already present in path (/au, /us, /ca, /nz, /in)
  path = path.replace(/^\/(au|us|ca|nz|in)(\/|$)/i, "$2");

  // Normalize leading/trailing slashes
  if (path === "/" || path === "") {
    return "";
  }

  if (!path.startsWith("/")) {
    path = `/${path}`;
  }
  if (path.endsWith("/") && path.length > 1) {
    path = path.slice(0, -1);
  }
  return path;
}

/**
 * Checks whether a normalized path is a market-unique page.
 * Market-unique pages exist only in one locale (e.g. AU) and do not have
 * 200-status equivalents in other regions.
 */
export function isMarketUniqueRoute(normalizedPath: string): boolean {
  return isPathMarketUnique(normalizedPath);
}

/**
 * Builds reciprocal hreflang and self-referencing canonical metadata for Next.js.
 * 
 * Shared pages:
 *  - en-AU: https://www.tutorexel.com{path}
 *  - en-US: https://www.tutorexel.com/us{path}
 *  - en-CA: https://www.tutorexel.com/ca{path}
 *  - en-NZ: https://www.tutorexel.com/nz{path}
 *  - x-default: https://www.tutorexel.com{path}
 * 
 * Market-unique and region-specific blog posts:
 *  - self-reference their own locale only
 *  - x-default pointing to AU root URL if available, else self
 */
export function getRegionalAlternates(
  rawPath: string,
  region: Region = "au",
  customAvailableRegions?: Region[]
) {
  const path = normalizePath(rawPath);
  const isRoot = path === "" || path === "/";

  // Rule: unified no trailing slash everywhere
  const auUrl = isRoot ? BASE_URL : `${BASE_URL}${path}`;
  const usUrl = isRoot ? `${BASE_URL}/us` : `${BASE_URL}/us${path}`;
  const caUrl = isRoot ? `${BASE_URL}/ca` : `${BASE_URL}/ca${path}`;
  const nzUrl = isRoot ? `${BASE_URL}/nz` : `${BASE_URL}/nz${path}`;
  const inUrl = isRoot ? `${BASE_URL}/in` : `${BASE_URL}/in${path}`;

  const urlMap: Record<Region, string> = {
    au: auUrl,
    us: usUrl,
    ca: caUrl,
    nz: nzUrl,
    in: inUrl,
  };

  const selfUrl = urlMap[region];
  const locale = REGION_LOCALE_MAP[region];

  if (HREFLANG_MODE === "self") {
    return {
      canonical: selfUrl,
      languages: {
        [locale]: selfUrl,
      },
    };
  }

  const rawAvailableRegions = (customAvailableRegions && customAvailableRegions.length > 0)
    ? customAvailableRegions
    : (getPageAvailability(path) as Region[]);
  const availableRegions = rawAvailableRegions.filter(
    (r) => isRegionPublic(r) || r === region
  );

  const isUnique = isPathMarketUnique(path) || availableRegions.length <= 1;

  if (isUnique) {
    const locale = REGION_LOCALE_MAP[region];
    return {
      canonical: selfUrl,
      languages: {
        [locale]: selfUrl,
        "x-default": availableRegions.includes("au") ? auUrl : selfUrl,
      },
    };
  }

  const languages: Record<string, string> = {};
  for (const r of availableRegions) {
    languages[REGION_LOCALE_MAP[r]] = urlMap[r];
  }
  languages["x-default"] = availableRegions.includes("au") ? auUrl : selfUrl;

  return {
    canonical: rewriteStagingOriginUrl(selfUrl),
    languages: Object.fromEntries(
      Object.entries(languages).map(([k, v]) => [k, rewriteStagingOriginUrl(v)])
    ),
  };
}

const BRAND_SUFFIX = " | TutorExel";
export const MAX_TITLE_LENGTH = 60;
export const MAX_DESCRIPTION_LENGTH = 160;

function cleanMetaText(text?: string | null): string {
  return decodeBlogText(text);
}

/**
 * Keeps titles within the length search engines display. When a title runs
 * over, the " | TutorExel" brand suffix is dropped first, since Google shows
 * the site name separately.
 */
export function fitTitle(title: string, max = MAX_TITLE_LENGTH): string {
  const clean = cleanMetaText(title);
  if (clean.length <= max) return clean;
  if (clean.endsWith(BRAND_SUFFIX)) {
    return clean.slice(0, -BRAND_SUFFIX.length).trim();
  }
  return clean;
}

/** Trims a description to the display limit at a word boundary. */
export function fitDescription(text?: string | null, max = MAX_DESCRIPTION_LENGTH): string {
  const clean = cleanMetaText(text);
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\-]+$/, "");
  return `${base}\u2026`;
}

/** Title for a CMS blog post: the post's SEO title if set, else "<title> | TutorExel", kept within 60 characters. */
export function blogMetaTitle(post: { metaTitle?: string | null; title?: string | null }): string {
  const custom = cleanMetaText(post.metaTitle);
  if (custom) return fitTitle(custom);
  return fitTitle(`${cleanMetaText(post.title)}${BRAND_SUFFIX}`);
}

/** Description for a CMS blog post, kept within 160 characters. */
export function blogMetaDescription(post: {
  metaDescription?: string | null;
  dek?: string | null;
  excerpt?: string | null;
}): string {
  return fitDescription(post.metaDescription || post.dek || post.excerpt || "");
}

/** 1200x630 share images. US and Canada say "Grades", India says "Classes". */
export const OG_IMAGE_BY_REGION: Record<Region, string> = {
  au: "/images/og-default.jpg",
  nz: "/images/og-default.jpg",
  us: "/images/og-default-grades.jpg",
  ca: "/images/og-default-grades.jpg",
  in: "/images/og-default-in.jpg",
};

export const SITE_ICONS: Metadata["icons"] = {
  icon: [
    { url: "/favicon.ico", sizes: "any" },
    { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
    { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
  ],
  apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
};

export interface BuildMetadataOptions {
  title?: string;
  description?: string;
  path: string;
  region?: Region;
  noindex?: boolean;
  ogImageAlt?: string;
  customAvailableRegions?: Region[];
}

export const INDEXABLE_ROBOTS = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large" as const,
    "max-snippet": -1,
  },
};

export const NOINDEX_ROBOTS = {
  index: false,
  follow: true,
};

export const NOINDEX_NOFOLLOW_ROBOTS = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};

export function buildMetadata({
  title,
  description,
  path,
  region = "au",
  noindex = false,
  ogImageAlt,
  customAvailableRegions,
}: BuildMetadataOptions): Metadata {
  const metaItem = getPageMetadataItem(path, region);
  // Approved titles and descriptions from the SEO sheet take priority for the pages it covers.
  const sheetItem = SHEET_META[region]?.[normalizeCleanPath(path)];
  const finalTitle = fitTitle(sheetItem?.title || title || metaItem?.title || "TutorExel");
  const finalDescription = fitDescription(sheetItem?.description || description || metaItem?.description || "");
  const alternates = getRegionalAlternates(path, region, customAvailableRegions);
  const locale = REGION_LOCALE_MAP[region];
  const url = alternates.canonical;
  const ogImage = OG_IMAGE_BY_REGION[region] || OG_IMAGE_BY_REGION.au;

  const metadata: Metadata = {
    metadataBase: new URL(BASE_URL),
    title: finalTitle,
    description: finalDescription,
    alternates,
    openGraph: {
      title: finalTitle,
      description: finalDescription,
      url,
      siteName: "TutorExel",
      locale: REGION_OG_LOCALE_MAP[region],
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt:
            ogImageAlt ||
            (region === "in"
              ? `TutorExel India online tutoring banner: ${finalTitle}`
              : `TutorExel - ${finalTitle}`),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description: finalDescription,
      images: [ogImage],
    },
    icons: SITE_ICONS,
    manifest: "/site.webmanifest",
  };

  const normalized = normalizePath(path);
  const isYear8to10Subject = /^\/subjects\/(year|grade)-(8|9|10)\/(maths|math|english|science)$/.test(normalized);
  const shouldNoindex = noindex || (!INDEX_YEAR_8_10 && isYear8to10Subject);

  const indiaLive = isIndiaLive();
  const isIndiaTarget = region === "in" || path === "/in" || path.startsWith("/in/");

  if (isIndiaTarget && !indiaLive) {
    metadata.robots = NOINDEX_NOFOLLOW_ROBOTS;
  } else if (shouldNoindex) {
    metadata.robots = NOINDEX_ROBOTS;
  } else {
    metadata.robots = INDEXABLE_ROBOTS;
  }

  return metadata;
}

