/**
 * Regional navigation link utilities.
 * Handles the URL architecture where:
 * - Australia (au) is at the root "/"
 * - USA (us) is at "/us"
 * - Canada (ca) is at "/ca"
 * - New Zealand (nz) is at "/nz"
 */
import { PAGE_AVAILABILITY, getNearestAvailablePath } from "@/data/page-availability";

export type RegionCode = "au" | "us" | "ca" | "nz" | "in";

/**
 * Root routes known to exist across all regions (AU, US, CA, NZ).
 */
export const SHARED_BASE_ROUTES = new Set([
  "/",
  "/about",
  "/subjects",
  "/co-curricular",
  "/homeschooling",
  "/pricing",
  "/blog",
  "/contact",
  "/enroll",
  "/results",
  "/careers",
  "/privacy",
  "/terms",
  "/refund",
  "/free-assessment",
  "/free-trial",
  "/free-trial-booking",
  "/subscription",
  "/cookies",
  "/home-v1",
  "/links",
  "/login",
  "/thank-you",
  "/exam-prep",
  "/online-tutoring",
  "/online-maths-tutor",
  "/online-english-tutor",
  "/online-math-tutor",
  "/online-reading-tutor",
  "/research",
]);

/**
 * Market-unique routes that only exist in Australia.
 */
export const AU_ONLY_BASE_ROUTES = new Set([
  "/exam-prep/naplan",
]);

export const REGIONAL_SUPPORTED_BASE_ROUTES = SHARED_BASE_ROUTES;

/**
 * Detects current region from the pathname or a raw region code.
 * Root /... is "au", while /us/..., /ca/..., /nz/... correspond to their respective regions.
 */
export function getRegionFromPathname(pathname: string = ""): RegionCode {
  const clean = (pathname || "").trim().toLowerCase();
  if (clean === "us" || clean === "/us" || clean.startsWith("/us/") || clean.startsWith("/us?")) {
    return "us";
  }
  if (clean === "ca" || clean === "/ca" || clean.startsWith("/ca/") || clean.startsWith("/ca?")) {
    return "ca";
  }
  if (clean === "nz" || clean === "/nz" || clean.startsWith("/nz/") || clean.startsWith("/nz?")) {
    return "nz";
  }
  if (clean === "in" || clean === "/in" || clean.startsWith("/in/") || clean.startsWith("/in?")) {
    return "in";
  }
  return "au";
}

/**
 * Legacy alias for getRegionFromPathname.
 */
export const getCurrentRegion = getRegionFromPathname;

/**
 * Extracts the region from route params (useful in Server Components and Layouts).
 */
export function getRegionFromParams(
  params?: Record<string, unknown> | { region?: string } | string | null
): RegionCode {
  if (!params) return "au";
  if (typeof params === "string") {
    return getRegionFromPathname(params);
  }
  if (typeof params === "object" && "region" in params && typeof params.region === "string") {
    return getRegionFromPathname(params.region);
  }
  return "au";
}

/**
 * Returns the equivalent URL in the target region for a given pathname.
 * If the route is market-unique to Australia and target is not Australia,
 * it returns the target region's home page.
 */
export function getEquivalentRegionalUrl(
  pathname: string = "/",
  targetRegion: string | RegionCode
): string {
  const target = (targetRegion || "au").toLowerCase() as RegionCode;
  let cleanPath = (pathname || "/").trim();

  // Strip existing regional prefixes: /us, /ca, /nz, /au, /in
  cleanPath = cleanPath.replace(/^\/(us|ca|nz|au|in)(\/|$)/i, "$2");
  if (!cleanPath.startsWith("/")) {
    cleanPath = `/${cleanPath}`;
  }
  if (cleanPath.endsWith("/") && cleanPath.length > 1) {
    cleanPath = cleanPath.slice(0, -1);
  }

  // Convert year/grade/class slugs between regions:
  if (target === "in") {
    cleanPath = cleanPath
      .replace(/\/subjects\/(year|grade)-(\d+)\/(maths|math)/i, "/subjects/class-$2/maths")
      .replace(/\/subjects\/(year|grade)-(\d+)\/([^/?#]+)/i, "/subjects/class-$2/$3")
      .replace(/\/subjects\/(year|grade)-(\d+)/i, "/subjects/class-$2")
      .replace(/\/(year|grade)-(\d+)/i, "/subjects/class-$2");
  } else if (target === "ca" || target === "us") {
    cleanPath = cleanPath
      .replace(/^\/online-maths-tutor$/i, "/online-math-tutor")
      .replace(/\/subjects\/(year|class)-(\d+)\/(maths|math)/i, "/subjects/grade-$2/math")
      .replace(/\/subjects\/(year|class)-(\d+)\/([^/?#]+)/i, "/subjects/grade-$2/$3")
      .replace(/\/subjects\/grade-(\d+)\/maths/i, "/subjects/grade-$1/math")
      .replace(/\/subjects\/(year|class)-(\d+)/i, "/subjects/grade-$2")
      .replace(/\/(year|class)-(\d+)/i, "/grade-$2");
  } else {
    cleanPath = cleanPath
      .replace(/^\/online-math-tutor$/i, "/online-maths-tutor")
      .replace(/\/subjects\/(grade|class)-(\d+)\/(math|maths)/i, "/subjects/year-$2/maths")
      .replace(/\/subjects\/(grade|class)-(\d+)\/([^/?#]+)/i, "/subjects/year-$2/$3")
      .replace(/\/subjects\/year-(\d+)\/math\b/i, "/subjects/year-$1/maths")
      .replace(/\/subjects\/(grade|class)-(\d+)/i, "/subjects/year-$2")
      .replace(/\/(grade|class)-(\d+)/i, "/year-$2");
  }

  // Pages the target region doesn't have fall back to the closest parent it does
  // have (e.g. an AU city page goes to the US online-tutoring hub), then home.
  const entry = PAGE_AVAILABILITY.find((p) => p.path === cleanPath);
  if (!entry || !entry.regions.includes(target)) {
    cleanPath = getNearestAvailablePath(cleanPath, target);
  }

  // For Australia: root URL has no prefix
  if (target === "au") {
    return cleanPath || "/";
  }

  return cleanPath === "/" ? `/${target}` : `/${target}${cleanPath}`;
}

/**
 * Checks whether a given internal path is supported in regional directories.
 */
export function isRouteSupportedInRegion(
  path: string,
  region: RegionCode | string = "au"
): boolean {
  if (!path || path === "/" || path === "") return true;
  const reg = getRegionFromPathname(region);
  let cleanPath = (path || "/").trim();
  cleanPath = cleanPath.replace(/^\/(us|ca|nz|au|in)(\/|$)/i, "$2");
  if (!cleanPath.startsWith("/")) cleanPath = `/${cleanPath}`;
  if (cleanPath.endsWith("/") && cleanPath.length > 1) cleanPath = cleanPath.slice(0, -1);
  const entry = PAGE_AVAILABILITY.find((p) => p.path === cleanPath);
  if (entry) {
    return entry.regions.includes(reg);
  }
  const match = path.match(/^(\/[^/?#]+)/);
  if (!match) return false;
  const baseSegment = match[1].toLowerCase();
  return SHARED_BASE_ROUTES.has(baseSegment);
}

/**
 * Transforms an internal link href to include the target region prefix.
 * 
 * Rules:
 * - External links (http, https), protocols (mailto:, tel:), //, and anchors (#) are untouched.
 * - System routes (/api, /admin, /blocked) are untouched.
 * - Australia (au) has basePath "" (root paths without prefix).
 * - USA (us) has basePath "/us".
 * - Canada (ca) has basePath "/ca".
 * - New Zealand (nz) has basePath "/nz".
 * - Never double-prefix (e.g. /ca/about with region ca remains /ca/about).
 * - Market-unique AU routes stay at root (no /ca or /nz prefix).
 * - Preserves query strings, hash fragments, and trailing slashes.
 */
export function getRegionalHref(
  path: string,
  regionOrPathname: RegionCode | string = "au"
): string {
  if (!path) return path;

  // Leave external links, protocols, anchors, and system paths untouched
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("mailto:") ||
    path.startsWith("tel:") ||
    path.startsWith("sms:") ||
    path.startsWith("#") ||
    path.startsWith("//") ||
    path.startsWith("/api") ||
    path.startsWith("/admin") ||
    path.startsWith("/blocked")
  ) {
    return path;
  }

  const region = getRegionFromPathname(regionOrPathname);

  // Separate hash fragment
  const hashIndex = path.indexOf("#");
  let hash = "";
  let pathWithoutHash = path;
  if (hashIndex !== -1) {
    hash = path.slice(hashIndex);
    pathWithoutHash = path.slice(0, hashIndex);
  }

  // Separate query string
  const queryIndex = pathWithoutHash.indexOf("?");
  let query = "";
  let cleanPath = pathWithoutHash;
  if (queryIndex !== -1) {
    query = pathWithoutHash.slice(queryIndex);
    cleanPath = pathWithoutHash.slice(0, queryIndex);
  }

  // Check if original had trailing slash (for paths longer than "/")
  const hasTrailingSlash = cleanPath.length > 1 && cleanPath.endsWith("/");

  // Ensure path starts with "/"
  if (!cleanPath.startsWith("/")) {
    cleanPath = `/${cleanPath}`;
  }

  // Strip existing regional prefixes (/us, /ca, /nz, /au, /in) to prevent double-prefixing
  let strippedPath = cleanPath.replace(/^\/(us|ca|nz|au|in)(\/|$)/i, "$2");
  if (!strippedPath.startsWith("/")) {
    strippedPath = `/${strippedPath}`;
  }
  // If strippedPath is just "/" or empty
  if (strippedPath === "" || strippedPath === "//") {
    strippedPath = "/";
  }

  // Remove trailing slash temporarily for routing logic
  let normalizedPath = strippedPath;
  if (normalizedPath.length > 1 && normalizedPath.endsWith("/")) {
    normalizedPath = normalizedPath.slice(0, -1);
  }

  // Region-aware slug normalization on internal path
  if (region === "in") {
    normalizedPath = normalizedPath
      .replace(/\/subjects\/(year|grade)-(\d+)\/(maths|math)/i, "/subjects/class-$2/maths")
      .replace(/\/subjects\/(year|grade)-(\d+)\/([^/?#]+)/i, "/subjects/class-$2/$3")
      .replace(/\/subjects\/(year|grade)-(\d+)/i, "/subjects/class-$2")
      .replace(/^\/(year|grade|class)-(\d+)/i, "/subjects/class-$2");
  } else if (region === "ca" || region === "us") {
    normalizedPath = normalizedPath
      .replace(/^\/online-maths-tutor$/i, "/online-math-tutor")
      .replace(/\/subjects\/(year|class)-(\d+)\/(maths|math)/i, "/subjects/grade-$2/math")
      .replace(/\/subjects\/(year|class)-(\d+)\/([^/?#]+)/i, "/subjects/grade-$2/$3")
      .replace(/\/subjects\/grade-(\d+)\/maths/i, "/subjects/grade-$1/math")
      .replace(/\/subjects\/(year|class)-(\d+)/i, "/subjects/grade-$2")
      .replace(/^\/(year|class)-(\d+)/i, region === "us" ? "/subjects/grade-$2" : "/grade-$2")
      .replace(/^\/grade-(\d+)/i, region === "us" ? "/subjects/grade-$1" : "/grade-$1");
  } else {
    normalizedPath = normalizedPath
      .replace(/^\/online-math-tutor$/i, "/online-maths-tutor")
      .replace(/\/subjects\/(grade|class)-(\d+)\/(math|maths)/i, "/subjects/year-$2/maths")
      .replace(/\/subjects\/(grade|class)-(\d+)\/([^/?#]+)/i, "/subjects/year-$2/$3")
      .replace(/\/subjects\/year-(\d+)\/math\b/i, "/subjects/year-$1/maths")
      .replace(/\/subjects\/(grade|class)-(\d+)/i, "/subjects/year-$2")
      .replace(/^\/(grade|class)-(\d+)/i, "/year-$2");
  }

  // Market-unique AU routes only exist at root
  const isAuOnly = Array.from(AU_ONLY_BASE_ROUTES).some(
    (prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`)
  );
  if (isAuOnly) {
    let finalPath = normalizedPath;
    if (hasTrailingSlash && finalPath !== "/") {
      finalPath = `${finalPath}/`;
    }
    return `${finalPath}${query}${hash}`;
  }

  // Base path map
  const basePathMap: Record<RegionCode, string> = {
    au: "",
    us: "/us",
    ca: "/ca",
    nz: "/nz",
    in: "/in",
  };
  const basePath = basePathMap[region] ?? "";

  let finalPath = "";
  if (basePath === "") {
    // Australia: root paths
    finalPath = normalizedPath;
  } else {
    // Non-AU regions
    if (normalizedPath === "/" || normalizedPath === "") {
      finalPath = basePath;
    } else {
      finalPath = `${basePath}${normalizedPath}`;
    }
  }

  if (hasTrailingSlash && finalPath !== "/" && !finalPath.endsWith("/")) {
    finalPath = `${finalPath}/`;
  }

  return `${finalPath}${query}${hash}`;
}

/**
 * Slug helpers for region-aware Grade / Year / Class and Math / Maths slugs.
 * - AU and NZ use "year-N" and "maths"
 * - CA and US use "grade-N" and "math"
 * - IN uses "class-N" and "maths"
 */
export function getYearSlug(year: number | string, regionOrPathname: RegionCode | string = "au"): string {
  const reg = getRegionFromPathname(regionOrPathname);
  const match = String(year).match(/\d+/);
  const num = match ? match[0] : year;
  if (reg === "in") return `class-${num}`;
  return (reg === "ca" || reg === "us") ? `grade-${num}` : `year-${num}`;
}

export function getMathSlug(regionOrPathname: RegionCode | string = "au"): string {
  const reg = getRegionFromPathname(regionOrPathname);
  return (reg === "ca" || reg === "us") ? "math" : "maths";
}

export function getSubjectSlug(subject: string, regionOrPathname: RegionCode | string = "au"): string {
  if (subject === "math" || subject === "maths") {
    return getMathSlug(regionOrPathname);
  }
  return subject;
}

export function getSubjectHref(
  year: number | string,
  subject: string,
  regionOrPathname: RegionCode | string = "au"
): string {
  return `/subjects/${getYearSlug(year, regionOrPathname)}/${getSubjectSlug(subject, regionOrPathname)}`;
}

export function getYearHubHref(year: number | string, regionOrPathname: RegionCode | string = "au"): string {
  const reg = getRegionFromPathname(regionOrPathname);
  const match = String(year).match(/\d+/);
  const num = match ? match[0] : year;
  if (reg === "in") {
    return `/subjects/class-${num}`;
  }
  if (reg === "us" || reg === "ca") {
    return `/subjects/grade-${num}`;
  }
  if (reg === "nz" || reg === "au") {
    return `/subjects/year-${num}`;
  }
  return `/subjects/year-${num}`;
}
