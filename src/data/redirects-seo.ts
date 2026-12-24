export interface SeoRedirectRule {
  from: string;
  to: string;
  status: 301 | 308;
}

/**
 * Permanent 301 SEO redirects for:
 * - Item 25: root 404 exam-prep & subject paths
 * - Item 27: verified duplicate/2026 blog merges
 */
export const SEO_EXACT_REDIRECTS: SeoRedirectRule[] = [
  // Item 25: Root 404 exam-prep paths (targets verified on disk)
  { from: "/exam-prep/pat", to: "/ca/exam-prep/pat", status: 301 },
  { from: "/exam-prep/eqao", to: "/ca/exam-prep/eqao", status: 301 },
  { from: "/exam-prep/state-tests", to: "/us/exam-prep/state-tests", status: 301 },

  // Item 27: Blog post merges using verified slugs from docs/wp-import-report.json & docs/wrong-links.csv
  {
    from: "/ca/blog/online-tutoring-cost-canada-2026",
    to: "/ca/blog/online-tutoring-cost-canada-2027",
    status: 301,
  },
  {
    from: "/ca/online-tutoring-cost-canada-2026",
    to: "/ca/blog/online-tutoring-cost-canada-2027",
    status: 301,
  },
  {
    from: "/blog/online-tutoring-cost-canada-2026",
    to: "/ca/blog/online-tutoring-cost-canada-2027",
    status: 301,
  },
  {
    from: "/ca/blog/online-vs-in-person-tutoring-canada-2",
    to: "/ca/blog/online-vs-in-person-tutoring-canada",
    status: 301,
  },
  {
    from: "/ca/online-vs-in-person-tutoring-canada-2",
    to: "/ca/blog/online-vs-in-person-tutoring-canada",
    status: 301,
  },
  // Temporarily commented out pending user confirmation:
  // {
  //   from: "/us/blog/online-tutoring-cost-usa-2026",
  //   to: "/us/blog/tutor-cost-per-hour-2027",
  //   status: 301,
  // },
  // {
  //   from: "/blog/online-tutoring-cost-usa-2026",
  //   to: "/us/blog/tutor-cost-per-hour-2027",
  //   status: 301,
  // },
  {
    from: "/blog/parents-guide-choosing-right-online-tutor",
    to: "/blog/how-to-choose-online-tutor-australia",
    status: 301,
  },
  {
    from: "/blog/online-tutoring-vs-traditional-tutoring",
    to: "/blog/online-vs-in-person-tutoring-australia",
    status: 301,
  },
];

const SEO_EXACT_MAP: Record<string, SeoRedirectRule> = Object.fromEntries(
  SEO_EXACT_REDIRECTS.map((r) => [r.from.toLowerCase(), r])
);

export function resolveSeoRedirect(rawPath: string): { to: string; status: 301 | 308 } | null {
  if (!rawPath) return null;
  let clean = rawPath.trim();
  if (clean.length > 1 && clean.endsWith("/")) {
    clean = clean.slice(0, -1);
  }
  const lower = clean.toLowerCase();

  const exact = SEO_EXACT_MAP[lower];
  if (exact) {
    return { to: exact.to, status: exact.status };
  }

  // Item 25: /subjects/grade-* (only US/CA use grade-*; /ca/subjects/grade-* verified on disk)
  if (/^\/subjects\/grade-\d+(?:\/(?:english|math|science))?$/i.test(clean)) {
    return { to: `/ca${lower}`, status: 301 };
  }

  return null;
}
