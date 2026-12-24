import type { RegionCode } from "@/data/regions";

export interface TutorHubData {
  key: string;
  region: RegionCode;
  path: string;
  subjectLabel: string;
  yearOptions: string[];
  status: "todo" | "live";
  hero: {
    eyebrow: string;
    h1: string;
    subtitle: string;
  };
  outcomes: string[];
  faqs: Array<{ question: string; answer: string }>;
}

/**
 * Subject tutor hub definitions.
 * Copy fields are intentionally TODO until docs/intent-keyword-map-2026-12.md
 * and written hub copy are provided in docs/. Do not publish in sitemaps yet.
 */
export const TUTOR_HUBS: Record<string, TutorHubData> = {
  "au-maths": {
    key: "au-maths",
    region: "au",
    path: "/online-maths-tutor",
    subjectLabel: "Maths",
    yearOptions: ["Year 2", "Year 3", "Year 4", "Year 5", "Year 6", "Year 7", "Year 8", "Year 9", "Year 10"],
    status: "todo",
    hero: {
      eyebrow: "TODO",
      h1: "TODO: Online Maths Tutoring Australia",
      subtitle: "TODO",
    },
    outcomes: [],
    faqs: [],
  },
  "us-math": {
    key: "us-math",
    region: "us",
    path: "/online-math-tutor",
    subjectLabel: "Math",
    yearOptions: ["Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10"],
    status: "todo",
    hero: {
      eyebrow: "TODO",
      h1: "TODO: Online Math Tutoring USA",
      subtitle: "TODO",
    },
    outcomes: [],
    faqs: [],
  },
  "nz-maths": {
    key: "nz-maths",
    region: "nz",
    path: "/online-maths-tutor",
    subjectLabel: "Maths",
    yearOptions: ["Year 2", "Year 3", "Year 4", "Year 5", "Year 6", "Year 7", "Year 8", "Year 9", "Year 10"],
    status: "todo",
    hero: {
      eyebrow: "TODO",
      h1: "TODO: Online Maths Tutoring New Zealand",
      subtitle: "TODO",
    },
    outcomes: [],
    faqs: [],
  },
  "au-english": {
    key: "au-english",
    region: "au",
    path: "/online-english-tutor",
    subjectLabel: "English",
    yearOptions: ["Year 2", "Year 3", "Year 4", "Year 5", "Year 6", "Year 7", "Year 8", "Year 9", "Year 10"],
    status: "todo",
    hero: {
      eyebrow: "TODO",
      h1: "TODO: Online English Tutoring Australia",
      subtitle: "TODO",
    },
    outcomes: [],
    faqs: [],
  },
  "us-reading": {
    key: "us-reading",
    region: "us",
    path: "/online-reading-tutor",
    subjectLabel: "Reading",
    yearOptions: ["Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10"],
    status: "todo",
    hero: {
      eyebrow: "TODO",
      h1: "TODO: Online Reading Tutoring USA",
      subtitle: "TODO",
    },
    outcomes: [],
    faqs: [],
  },
};
