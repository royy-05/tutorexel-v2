export interface NaplanYearPageData {
  year: 3 | 5 | 7 | 9;
  slug: string;
  path: string;
  status: "todo" | "live";
  hero: {
    eyebrow: string;
    h1: string;
    subtitle: string;
  };
  glance: Array<{ label: string; value: string }>;
  domains: Array<{ title: string; summary: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

/**
 * NAPLAN Year-specific page data (Years 3, 5, 7, 9).
 * Copy fields are intentionally empty (TODO) until the 13 Nov NAPLAN Year MDs
 * are supplied in docs/. Do not publish these pages in sitemap until populated.
 */
export const NAPLAN_YEAR_PAGES: Record<string, NaplanYearPageData> = {
  "year-3": {
    year: 3,
    slug: "year-3",
    path: "/exam-prep/naplan/year-3",
    status: "todo",
    hero: {
      eyebrow: "TODO",
      h1: "TODO: Year 3 NAPLAN Preparation",
      subtitle: "TODO",
    },
    glance: [],
    domains: [],
    faqs: [],
  },
  "year-5": {
    year: 5,
    slug: "year-5",
    path: "/exam-prep/naplan/year-5",
    status: "todo",
    hero: {
      eyebrow: "TODO",
      h1: "TODO: Year 5 NAPLAN Preparation",
      subtitle: "TODO",
    },
    glance: [],
    domains: [],
    faqs: [],
  },
  "year-7": {
    year: 7,
    slug: "year-7",
    path: "/exam-prep/naplan/year-7",
    status: "todo",
    hero: {
      eyebrow: "TODO",
      h1: "TODO: Year 7 NAPLAN Preparation",
      subtitle: "TODO",
    },
    glance: [],
    domains: [],
    faqs: [],
  },
  "year-9": {
    year: 9,
    slug: "year-9",
    path: "/exam-prep/naplan/year-9",
    status: "todo",
    hero: {
      eyebrow: "TODO",
      h1: "TODO: Year 9 NAPLAN Preparation",
      subtitle: "TODO",
    },
    glance: [],
    domains: [],
    faqs: [],
  },
};
