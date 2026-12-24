import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/utils/seo";
import { createBreadcrumbSchema } from "@/utils/schema";
import "@/app/(au)/mock-test/naplan/mock-test.css";

export const metadata: Metadata = buildMetadata({
  title: "Free Online Mock Tests | NAPLAN, STAAR, EQAO | TutorExel",
  description: "Explore free online mock tests for students across Australia, the USA and Canada, covering NAPLAN, STAAR and EQAO practice tests. Book a free assessment.",
  path: "/mock-test",
  region: "au",
});

const MOCK_TESTS = [
  {
    regionLabel: "Australia",
    title: "NAPLAN Free Mock Tests",
    badge: "Years 3, 5, 7 and 9",
    href: "/mock-test/naplan",
    ctaText: "Open NAPLAN Mock Tests",
    prepHref: "/exam-prep/naplan",
    prepLabel: "NAPLAN Prep Guide",
    items: [
      "Reading, Writing, Language Conventions and Numeracy",
      "Questions laid out like the online test format",
      "Audio spelling questions included for Conventions",
    ],
  },
  {
    regionLabel: "United States (Texas)",
    title: "STAAR Free Mock Tests",
    badge: "Grades 3 to 8",
    href: "/us/mock-test/staar",
    ctaText: "Open STAAR Mock Tests",
    prepHref: "/us/exam-prep/staar",
    prepLabel: "STAAR Prep Guide",
    items: [
      "TEKS-aligned Math and Reading Language Arts practice",
      "Science and Social Studies included for applicable grades",
      "Built for online Texas assessment question formats",
    ],
  },
  {
    regionLabel: "Canada (Ontario)",
    title: "EQAO Free Mock Tests",
    badge: "Grades 3, 6 and 9",
    href: "/ca/mock-test/eqao",
    ctaText: "Open EQAO Mock Tests",
    prepHref: "/ca/exam-prep/eqao",
    prepLabel: "EQAO Prep Guide",
    items: [
      "Reading, Writing and Math for Grades 3 and 6",
      "Ontario curriculum Math practice for Grade 9",
      "Online test format aligned to Achievement Levels 1 to 4",
    ],
  },
];

const jsonLd = [
  createBreadcrumbSchema([
    { name: "Home", url: "https://www.tutorexel.com/" },
    { name: "Mock Test", url: "https://www.tutorexel.com/mock-test" },
  ]),
];

export default function MockTestHubPage() {
  return (
    <div className="mt-page">
      {jsonLd.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      <main id="top">
        <section className="mt-hero">
          <div className="mt-wrap">
            <nav className="mt-crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <b>Mock Test</b>
            </nav>

            <span className="mt-pill">
              <i />
              Free Practice Tests
            </span>

            <h1>
              Free Online <span className="mt-grad">Mock Tests</span>
            </h1>

            <p className="mt-lead">
              Choose your region and assessment below to access free online mock tests for NAPLAN, STAAR and EQAO.
            </p>

            <div className="mt-hero-actions">
              <Link className="mt-btn mt-btn-primary" href="/mock-test/naplan">
                NAPLAN Mock Tests
              </Link>
              <Link className="mt-btn mt-btn-secondary" href="/free-assessment">
                Book Free Assessment
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-sec">
          <div className="mt-wrap">
            <div className="mt-eb">Available Tests</div>
            <h2>Choose an Assessment Mock Test</h2>
            <p className="mt-sub">
              Free online practice designed around the formats students see on test day.
            </p>

            <div className="mt-c4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
              {MOCK_TESTS.map((test) => (
                <article key={test.href} className="mt-dc" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 16 }}>
                  <div>
                    <div className="mt-cnt" style={{ marginBottom: 8 }}>
                      {test.regionLabel} &middot; {test.badge}
                    </div>
                    <h3 style={{ marginBottom: 12 }}>{test.title}</h3>
                    <ul>
                      {test.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <Link className="mt-btn mt-btn-primary" href={test.href}>
                      {test.ctaText}
                    </Link>
                    <Link className="mt-btn mt-btn-secondary" href={test.prepHref}>
                      {test.prepLabel}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
