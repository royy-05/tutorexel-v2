"use client";

import RegionLink from "@/components/shared/RegionLink";
import { type RegionCode } from "@/data/regions";
import "@/app/results/results.css";

const stats = [
  { value: "+9k", label: "Students taught", variant: "orange" as const },
  {
    value: "15+",
    label: "Years of teaching experience",
    variant: "dark" as const,
  },
  {
    value: "95%",
    label: "Students with improved grades",
    variant: "orange" as const,
  },
  { value: "4.9/5", label: "Average parent rating", variant: "orange" as const },
];

export default function ResultsView({ region }: { region: RegionCode }) {
  if (region === "in") {
    // needs verified India results
    return (
      <>
        <section className="results-hero">
          <div className="container">
            <div className="results-hero__content">
              <h1 className="results-hero__title">
                Student Growth &amp;{" "}
                <span className="results-hero__title-highlight">Results</span>
              </h1>
              <p className="results-hero__subtitle">
                Academic progress reports and verified board results for our CBSE and ICSE cohorts in India are coming soon.
              </p>
            </div>
          </div>
        </section>

        <section className="results-stats">
          <div className="container" style={{ textAlign: "center", padding: "4rem 1rem" }}>
            <div style={{ maxWidth: "600px", margin: "0 auto", background: "#f8fafc", padding: "2.5rem", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem", color: "#1e293b" }}>
                India Cohort Results Coming Soon
              </h2>
              <p style={{ color: "#64748b", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                We believe in publishing only genuine, verified academic outcomes. As our Indian students progress through their CBSE and ICSE school terms and diagnostic benchmarks, their verified case studies and progress updates will be published here.
              </p>
              <RegionLink href="/free-assessment" region={region} className="btn btn-primary">
                Book a Free Diagnostic Assessment
              </RegionLink>
            </div>
          </div>
        </section>

        <section className="results-cta">
          <div className="container">
            <h2 className="results-cta__title">
              Start Your Child&apos;s Learning Journey
            </h2>
            <div className="results-cta__actions">
              <RegionLink
                href="/free-trial"
                region={region}
                className="btn btn-primary btn-lg"
              >
                Book a Free Trial
              </RegionLink>
              <RegionLink
                href="/free-assessment"
                region={region}
                className="btn btn-outline-white btn-lg"
              >
                Get a Free Assessment
              </RegionLink>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="results-hero">
        <div className="container">
          <div className="results-hero__content">
            <h1 className="results-hero__title">
              Online Tutoring Results:{" "}
              <span className="results-hero__title-highlight">
                {region === "us"
                  ? "Real Student Progress in the US"
                  : region === "ca"
                  ? "Student Progress in Canada"
                  : region === "nz"
                  ? "Student Progress in New Zealand"
                  : "Real Student Progress, Australia"}
              </span>
            </h1>
            <p className="results-hero__subtitle">
              See how structured, curriculum-matched tutoring helps students in Australia,
              the USA, Canada and New Zealand build confidence and lift their results.
            </p>
          </div>
        </div>
      </section>

      <section className="results-stats">
        <div className="container">
          <div className="results-stats__grid">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`results-stats__card results-stats__card--${stat.variant}`}
              >
                <div className="results-stats__value">{stat.value}</div>
                <div className="results-stats__label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies and testimonials hidden per instructions until content supplied */}

      <section className="results-cta">
        <div className="container">
          <h2 className="results-cta__title">
            Your Child&apos;s Success Story Starts Here
          </h2>
          <div className="results-cta__actions">
            <RegionLink
              href="/free-trial"
              region={region}
              className="btn btn-primary btn-lg"
            >
              Book a Free Trial
            </RegionLink>
            <RegionLink
              href="/free-assessment"
              region={region}
              className="btn btn-outline-white btn-lg"
            >
              Get a Free Assessment
            </RegionLink>
            <RegionLink
              href="/research"
              region={region}
              className="btn btn-outline-white btn-lg"
            >
              Research Report
            </RegionLink>
          </div>
        </div>
      </section>
    </>
  );
}
