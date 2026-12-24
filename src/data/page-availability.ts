export type RegionCode = "au" | "us" | "ca" | "nz" | "in";

export const INDEX_YEAR_8_10 = true;

export const HREFLANG_MODE: "cluster" | "self" = "cluster";

export interface PageAvailabilityConfig {
  path: string;
  regions: RegionCode[];
  isMarketUnique?: boolean;
}

export function normalizeCleanPath(rawPath: string): string {
  let path = (rawPath || "").trim();
  if (path.startsWith("http://") || path.startsWith("https://")) {
    try {
      const url = new URL(path);
      path = url.pathname;
    } catch {
      path = path.replace(/^https?:\/\/[^\/]+/, "");
    }
  }
  // Strip regional prefix
  path = path.replace(/^\/(au|us|ca|nz|in)(\/|$)/i, "$2");
  if (path === "" || path === "/") return "/";
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.endsWith("/") && path.length > 1) path = path.slice(0, -1);
  return path;
}

export const PAGE_AVAILABILITY: PageAvailabilityConfig[] = [
  // Shared Core Pages (all 5 regions)
  { path: "/", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/about", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/pricing", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/contact", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/careers", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/careers/apply", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/enroll", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/free-assessment", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/free-trial", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/free-trial-booking", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/free-trial-booking/thank-you", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/thank-you", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/login", regions: ["au", "us", "ca", "nz"] },
  { path: "/links", regions: ["au", "us", "ca", "nz"] },
  { path: "/privacy", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/terms", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/refund", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/cookies", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/results", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/subscription", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/blog", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/subjects", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/co-curricular", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/homeschooling", regions: ["au", "us", "ca", "nz"] },
  { path: "/co-curricular/guitar", regions: ["au", "us", "ca", "nz"] },
  { path: "/co-curricular/guitar/enquire", regions: ["au", "us", "ca", "nz"] },
  { path: "/co-curricular/piano", regions: ["au", "us", "ca", "nz"] },
  { path: "/co-curricular/piano/enquire", regions: ["au", "us", "ca", "nz"] },
  { path: "/home-v1", regions: ["au", "us", "ca", "nz"] },

  // Subject detail pages: Years 2-10 across English, Maths, Science for AU and NZ
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap((y) => [
    { path: `/subjects/year-${y}/english`, regions: ["au", "nz"] as RegionCode[] },
    { path: `/subjects/year-${y}/maths`, regions: ["au", "nz"] as RegionCode[] },
    { path: `/subjects/year-${y}/science`, regions: ["au", "nz"] as RegionCode[] },
  ]),

  // Subject detail pages: Grades 2-10 across English, Math, Science for CA and US
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap((y) => [
    { path: `/subjects/grade-${y}/english`, regions: ["ca", "us"] as RegionCode[] },
    { path: `/subjects/grade-${y}/math`, regions: ["ca", "us"] as RegionCode[] },
    { path: `/subjects/grade-${y}/science`, regions: ["ca", "us"] as RegionCode[] },
  ]),

  // Subject detail pages: Classes 2-10 across English, Maths, Science for India
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap((y) => [
    { path: `/subjects/class-${y}/english`, regions: ["in"] as RegionCode[] },
    { path: `/subjects/class-${y}/maths`, regions: ["in"] as RegionCode[] },
    { path: `/subjects/class-${y}/science`, regions: ["in"] as RegionCode[] },
  ]),

  // US & CA Grade Landing Pages: Grades 2-10
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map((y) => ({
    path: `/subjects/grade-${y}`,
    regions: ["us", "ca"] as RegionCode[],
  })),

  // AU & NZ Year Landing Pages: Years 2-10
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map((y) => ({
    path: `/subjects/year-${y}`,
    regions: ["au", "nz"] as RegionCode[],
  })),

  // India Class Landing Pages: Classes 2-10
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map((y) => ({
    path: `/subjects/class-${y}`,
    regions: ["in"] as RegionCode[],
  })),

  // Exam Prep & Tutoring Hubs (AU, US, CA, NZ, IN)
  { path: "/exam-prep", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/online-tutoring", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/online-maths-tutor", regions: ["au", "nz"] },
  { path: "/online-english-tutor", regions: ["au"], isMarketUnique: true },
  { path: "/online-math-tutor", regions: ["us"], isMarketUnique: true },
  { path: "/online-reading-tutor", regions: ["us"], isMarketUnique: true },

  // US Pages
  { path: "/exam-prep/state-tests", regions: ["us"], isMarketUnique: true },
  { path: "/exam-prep/staar", regions: ["us"], isMarketUnique: true },
  { path: "/exam-prep/caaspp", regions: ["us"], isMarketUnique: true },
  { path: "/exam-prep/fast", regions: ["us"], isMarketUnique: true },
  { path: "/exam-prep/cogat", regions: ["us"], isMarketUnique: true },
  { path: "/exam-prep/map-growth", regions: ["us"], isMarketUnique: true },
  { path: "/mock-test/staar", regions: ["us"], isMarketUnique: true },
  { path: "/online-tutoring/new-york", regions: ["us"], isMarketUnique: true },
  { path: "/online-tutoring/los-angeles", regions: ["us"], isMarketUnique: true },
  { path: "/online-tutoring/san-diego", regions: ["us"], isMarketUnique: true },
  { path: "/online-tutoring/san-jose", regions: ["us"], isMarketUnique: true },
  { path: "/online-tutoring/chicago", regions: ["us"], isMarketUnique: true },
  { path: "/online-tutoring/houston", regions: ["us"], isMarketUnique: true },
  { path: "/online-tutoring/dallas", regions: ["us"], isMarketUnique: true },
  { path: "/online-tutoring/miami", regions: ["us"], isMarketUnique: true },

  // Market-Unique Australian Pages
  { path: "/exam-prep/icas", regions: ["au", "nz"] },
  { path: "/exam-prep/oc-test", regions: ["au"], isMarketUnique: true },
  { path: "/exam-prep/selective", regions: ["au"], isMarketUnique: true },
  { path: "/exam-prep/scholarship", regions: ["au", "in"], isMarketUnique: true },
  { path: "/exam-prep/naplan", regions: ["au"], isMarketUnique: true },
  { path: "/mock-test", regions: ["au"], isMarketUnique: true },
  { path: "/mock-test/naplan", regions: ["au"], isMarketUnique: true },
  { path: "/online-tutoring/sydney", regions: ["au"], isMarketUnique: true },
  { path: "/online-tutoring/melbourne", regions: ["au"], isMarketUnique: true },
  { path: "/online-tutoring/brisbane", regions: ["au"], isMarketUnique: true },
  { path: "/online-tutoring/perth", regions: ["au"], isMarketUnique: true },
  { path: "/online-tutoring/adelaide", regions: ["au"], isMarketUnique: true },
  { path: "/online-tutoring/gold-coast", regions: ["au"], isMarketUnique: true },
  { path: "/online-tutoring/canberra", regions: ["au"], isMarketUnique: true },
  { path: "/research", regions: ["au", "us", "ca", "nz", "in"] },
  { path: "/research/australian-tutoring-report-2026", regions: ["au"], isMarketUnique: true },

  // Canadian Pages
  { path: "/exam-prep/eqao", regions: ["ca"], isMarketUnique: true },
  { path: "/mock-test/eqao", regions: ["ca"], isMarketUnique: true },
  { path: "/exam-prep/osslt", regions: ["ca"], isMarketUnique: true },
  // CA PAT (Alberta Provincial Achievement Tests) and NZ PAT (Progressive Achievement Tests) are different exams
  { path: "/exam-prep/pat", regions: ["ca", "nz"], isMarketUnique: true },
  { path: "/exam-prep/fsa", regions: ["ca"], isMarketUnique: true },
  { path: "/exam-prep/gifted", regions: ["ca"], isMarketUnique: true },
  { path: "/online-tutoring/toronto", regions: ["ca"], isMarketUnique: true },
  { path: "/online-tutoring/ottawa", regions: ["ca"], isMarketUnique: true },
  { path: "/online-tutoring/mississauga", regions: ["ca"], isMarketUnique: true },
  { path: "/online-tutoring/brampton", regions: ["ca"], isMarketUnique: true },
  { path: "/online-tutoring/vancouver", regions: ["ca"], isMarketUnique: true },
  { path: "/online-tutoring/calgary", regions: ["ca"], isMarketUnique: true },
  { path: "/online-tutoring/edmonton", regions: ["ca"], isMarketUnique: true },

  // New Zealand Pages
  { path: "/exam-prep/e-asttle", regions: ["nz"], isMarketUnique: true },
  { path: "/exam-prep/ncea", regions: ["nz"], isMarketUnique: true },
  { path: "/online-tutoring/auckland", regions: ["nz"], isMarketUnique: true },
  { path: "/online-tutoring/wellington", regions: ["nz"], isMarketUnique: true },
  { path: "/online-tutoring/christchurch", regions: ["nz"], isMarketUnique: true },
  { path: "/online-tutoring/hamilton", regions: ["nz"], isMarketUnique: true },
  { path: "/online-tutoring/tauranga", regions: ["nz"], isMarketUnique: true },
  { path: "/online-tutoring/dunedin", regions: ["nz"], isMarketUnique: true },

  // India Pages
  { path: "/exam-prep/school-exams", regions: ["in"], isMarketUnique: true },
  { path: "/exam-prep/olympiad", regions: ["in"], isMarketUnique: true },
  { path: "/exam-prep/school-entrance", regions: ["in"], isMarketUnique: true },
  { path: "/exam-prep/competitive-foundation", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/delhi-ncr", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/mumbai", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/bengaluru", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/hyderabad", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/chandigarh", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/mohali", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/pune", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/chennai", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/kolkata", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/ahmedabad", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/jaipur", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/lucknow", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/surat", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/indore", regions: ["in"], isMarketUnique: true },
  { path: "/online-tutoring/ludhiana", regions: ["in"], isMarketUnique: true },
];

/**
 * Closest page that exists for a region: the path itself if that region has
 * it, otherwise the nearest parent that does (e.g. /exam-prep/naplan becomes
 * /exam-prep for the US), falling back to "/" (the region home).
 * Paths not listed in PAGE_AVAILABILITY are treated as unknown, so only their
 * listed parents are considered.
 */
export function getNearestAvailablePath(rawPath: string, region: RegionCode): string {
  let path = normalizeCleanPath(rawPath);
  while (path !== "/") {
    const entry = PAGE_AVAILABILITY.find((p) => p.path === path);
    if (entry && entry.regions.includes(region)) return path;
    path = path.slice(0, path.lastIndexOf("/")) || "/";
  }
  return "/";
}

export function getPageAvailability(rawPath: string): RegionCode[] {
  const cleanPath = normalizeCleanPath(rawPath);
  if (cleanPath.startsWith("/blog/") && cleanPath !== "/blog") {
    return [];
  }
  const entry = PAGE_AVAILABILITY.find((p) => p.path === cleanPath);
  return entry ? entry.regions : ["au"];
}

export function isPathMarketUnique(rawPath: string): boolean {
  const cleanPath = normalizeCleanPath(rawPath);
  if (cleanPath.startsWith("/blog/") && cleanPath !== "/blog") {
    return true;
  }
  const entry = PAGE_AVAILABILITY.find((p) => p.path === cleanPath);
  return entry?.isMarketUnique || false;
}
