import { resolveBlogLinkRedirect } from "@/data/redirects-blog-links";
import { getRegionalHref } from "@/utils/regionalLinks";

const STAGING_HOST = "lavender-rhinoceros-383831.hostingersite.com";
const CANONICAL_ORIGIN = "https://www.tutorexel.com";
const REGION_PREFIX_RE = /^\/(us|ca|nz|au|in)(\/|$)/i;
const SITE_CORE_PREFIX_RE = /^\/(?:free-assessment|free-trial|free-trial-booking|pricing|subjects|exam-prep|contact|enroll|about|homeschooling|co-curricular|online-tutoring|results|careers)(?:\/|$)/i;

function normalizeCleanPath(rawPath: string): string {
  let p = rawPath || "/";
  if (!p.startsWith("/")) p = `/${p}`;
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p;
}

function getRegionPrefix(region: string): string {
  const clean = (region || "au").toLowerCase().trim();
  if (clean === "us" || clean === "ca" || clean === "nz" || clean === "in") {
    return `/${clean}`;
  }
  return "";
}

/**
 * Ensures non-media URLs (canonical, hreflang, og:url, JSON-LD, sitemap) never
 * leak the staging WordPress host.
 */
export function rewriteStagingOriginUrl(url: string): string {
  if (!url) return url;
  if (url.toLowerCase().includes(STAGING_HOST)) {
    return url.replace(/^https?:\/\/(?:www\.)?lavender-rhinoceros-383831\.hostingersite\.com/i, CANONICAL_ORIGIN);
  }
  return url;
}

/**
 * Rewrites WordPress staging image URLs to go through tutorexel.com's /api/og-image
 * proxy so og:image and inline images remain accessible to search crawlers.
 */
export function proxyWpImageUrl(url: string, absolute: boolean = true): string {
  if (!url) return url;
  const trimmed = url.trim();
  if (!trimmed.toLowerCase().includes(STAGING_HOST)) {
    return trimmed;
  }
  if (trimmed.includes("/api/og-image?url=")) {
    return trimmed;
  }
  let normalized = trimmed.startsWith("//") ? `https:${trimmed}` : trimmed;
  normalized = normalized.replace(/^http:\/\//i, "https://");
  try {
    const u = new URL(normalized);
    if (!u.pathname.startsWith("/wp-content/uploads/")) {
      return trimmed;
    }
  } catch {
    return trimmed;
  }
  const prefix = absolute ? CANONICAL_ORIGIN : "";
  return `${prefix}/api/og-image?url=${encodeURIComponent(normalized)}`;
}

function rewriteSingleHref(href: string, region: string, slug?: string): string {
  if (!href) return href;
  const trimmed = href.trim();

  if (
    trimmed === "#" ||
    trimmed.startsWith("#") ||
    /^(?:mailto:|tel:|sms:|javascript:|data:)/i.test(trimmed)
  ) {
    return href;
  }

  let parsed: URL | null = null;
  let wasAbsolute = false;

  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith("//")) {
    try {
      parsed = new URL(trimmed.startsWith("//") ? `https:${trimmed}` : trimmed);
      wasAbsolute = true;
    } catch {
      return href;
    }
  } else if (trimmed.startsWith("/")) {
    try {
      parsed = new URL(`${CANONICAL_ORIGIN}${trimmed}`);
    } catch {
      return href;
    }
  } else {
    return href;
  }

  const host = parsed.hostname.toLowerCase();
  const search = parsed.search || "";
  const hash = parsed.hash || "";

  // 1. Rewrite links pointing to claude.ai
  if (host === "claude.ai" || host.endsWith(".claude.ai")) {
    if ((slug || "").toLowerCase().trim() === "naplan-tips") {
      return `${CANONICAL_ORIGIN}/blog/naplan-2027-dates`;
    }
    const cleanPath = normalizeCleanPath(parsed.pathname);
    const mapped = resolveBlogLinkRedirect(cleanPath);
    const finalPath = mapped || cleanPath;
    return `${CANONICAL_ORIGIN}${finalPath}${search}${hash}`;
  }

  // 2. Rewrite links pointing to staging WordPress origin
  if (host === STAGING_HOST) {
    let path = parsed.pathname || "/";
    const regionPrefix = getRegionPrefix(region);

    if (REGION_PREFIX_RE.test(path)) {
      path = path.replace(/^\/au(\/|$)/i, "$1") || "/";
    } else if (regionPrefix && path !== "/") {
      path = `${regionPrefix}${path}`;
    } else if (regionPrefix && path === "/") {
      path = regionPrefix;
    }

    const cleanPath = normalizeCleanPath(path);
    const mapped = resolveBlogLinkRedirect(cleanPath);
    const finalPath = mapped || cleanPath;
    return `${CANONICAL_ORIGIN}${finalPath}${search}${hash}`;
  }

  // 3. Rewrite internal tutorexel.com or root-relative paths using the CSV redirect map only
  if (!wasAbsolute || host === "tutorexel.com" || host === "www.tutorexel.com") {
    const cleanPath = normalizeCleanPath(parsed.pathname);
    const mapped = resolveBlogLinkRedirect(cleanPath);
    if (mapped) {
      return wasAbsolute ? `${CANONICAL_ORIGIN}${mapped}${search}${hash}` : `${mapped}${search}${hash}`;
    }
    if (!REGION_PREFIX_RE.test(cleanPath) && SITE_CORE_PREFIX_RE.test(cleanPath)) {
      const regionalPath = getRegionalHref(cleanPath, region);
      return wasAbsolute ? `${CANONICAL_ORIGIN}${regionalPath}${search}${hash}` : `${regionalPath}${search}${hash}`;
    }
    if (host === "tutorexel.com" && wasAbsolute) {
      return `${CANONICAL_ORIGIN}${cleanPath}${search}${hash}`;
    }
  }

  return href;
}

/**
 * Rewrites only `<a ... href="...">` attributes in rendered article/excerpt HTML,
 * preserving anchor text, images, `rel`, `target`, and all other attributes.
 */
export function rewriteBlogContentLinks(
  html: string,
  options: { region?: string; slug?: string } = {}
): string {
  if (!html) return html;
  const region = options.region || "au";
  const slug = options.slug;

  const withRewrittenLinks = html.replace(
    /<a\b([^>]*?)href\s*=\s*(["'])([^"']*?)\2([^>]*)>/gi,
    (_match, pre: string, quote: string, href: string, post: string) => {
      const nextHref = rewriteSingleHref(href, region, slug);
      return `<a${pre}href=${quote}${nextHref}${quote}${post}>`;
    }
  );

  // Proxy inline WP staging images through /api/og-image
  return withRewrittenLinks.replace(
    /(<(?:img|source)\b[^>]*?\s(?:src|data-src)\s*=\s*)(["'])([^"']*?)\2/gi,
    (_match, prefix: string, quote: string, src: string) => {
      const proxied = proxyWpImageUrl(src, false);
      return `${prefix}${quote}${proxied}${quote}`;
    }
  );
}
