/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import type { RegionCode } from "@/data/page-availability";
import { REGIONS_CONFIG } from "@/data/regions";
import type { HomeschoolingCopy } from "@/data/copy/homeschooling-types";
import RegionLink from "@/components/shared/RegionLink";
import "@/app/(au)/exam-prep/naplan/naplan.css";

interface HomeschoolingViewProps {
  region: Exclude<RegionCode, "in">;
  copy: HomeschoolingCopy;
}

function SubjectIcon({ id }: { id: "maths" | "english" | "science" | "music" }) {
  if (id === "maths") {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        width="22"
        height="22"
      >
        <path d="M4 6h16M4 12h16M4 18h10" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    );
  }
  if (id === "english") {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        width="22"
        height="22"
      >
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    );
  }
  if (id === "science") {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        width="22"
        height="22"
      >
        <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width="22"
      height="22"
    >
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  );
}

function TileIcon({ icon }: { icon: "exam" | "subjects" | "music" | "medal" }) {
  if (icon === "exam") {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        width="22"
        height="22"
      >
        <path d="M9 4h6M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M8 12l2.5 2.5L16 9" />
      </svg>
    );
  }
  if (icon === "medal") {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        width="22"
        height="22"
      >
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    );
  }
  if (icon === "music") {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        width="22"
        height="22"
      >
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width="22"
      height="22"
    >
      <path d="M12 3 2 8l10 5 10-5-10-5ZM6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5" />
    </svg>
  );
}

function GlanceIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        width="20"
        height="20"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        width="20"
        height="20"
      >
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        width="20"
        height="20"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width="20"
      height="20"
    >
      <path d="M9 4h6M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M8 12l2.5 2.5L16 9" />
    </svg>
  );
}

export default function HomeschoolingView({ region, copy }: HomeschoolingViewProps) {
  const regionConfig = REGIONS_CONFIG[region];
  const baseUrl = "https://www.tutorexel.com";
  const prefix = region === "au" ? "" : `/${region}`;
  const homeItemUrl = region === "au" ? `${baseUrl}/` : `${baseUrl}/${region}`;
  const pageUrl = `${baseUrl}${prefix}/homeschooling`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: homeItemUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: copy.breadcrumbLabel,
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: copy.eyebrow,
      provider: {
        "@id": `${baseUrl}/#organization`,
      },
      areaServed: { "@type": "Country", name: copy.countryName },
      url: pageUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.faqSection.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <div className="xp xp-naplan">
      {jsonLd.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      {/* 1. Hero + Glance */}
      <section className="xd-hero">
        <svg
          aria-hidden="true"
          className="bb-line bb-line--right"
          fill="none"
          viewBox="0 0 200 300"
        >
          <path
            d="M10 120c40-40 120-90 150-60s-40 80-30 130 60 60 70 110"
            stroke="#FFD9B8"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
        <div className="wrap xd-grid">
          <div>
            <nav aria-label="Breadcrumb" className="crumbs">
              <RegionLink region={region} href="/">
                Home
              </RegionLink>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{copy.breadcrumbLabel}</span>
            </nav>
            <span className="eyebrow">
              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
                width="20"
                height="20"
              >
                <path d="M9 4h6M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M8 12l2.5 2.5L16 9" />
              </svg>{" "}
              {copy.eyebrow}
            </span>
            <h1 className="hub-title">
              {copy.h1Prefix}
              {copy.h1Highlight ? <span className="grad">{copy.h1Highlight}</span> : null}
              {copy.h1Suffix || null}
            </h1>
            <p className="hub-sub">{copy.intro}</p>
            <div className="xd-cta">
              <RegionLink className="btn btn-hi" region={region} href="/free-assessment">
                {copy.primaryCtaLabel}
              </RegionLink>
              <RegionLink className="btn btn-ghost" region={region} href="/free-trial">
                {copy.secondaryCtaLabel}
              </RegionLink>
            </div>
          </div>

          <aside aria-label={copy.glanceHeading} className="glance">
            <p className="glance-t">{copy.glanceHeading}</p>
            <ul className="xfacts">
              {copy.glanceItems.map((item, idx) => (
                <li key={item.label}>
                  <span className="xf-ic">
                    <GlanceIcon index={idx} />
                  </span>
                  <span>
                    <b>{item.label}</b>
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* 2. Subjects: Pick One Subject or Build a Full Week */}
      <section aria-labelledby="hs-subjects-h" className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 id="hs-subjects-h">{copy.subjectsSection.heading}</h2>
              <p className="muted" style={{ maxWidth: "70ch" }}>
                {copy.subjectsSection.intro}
              </p>
            </div>
          </div>
          <div className="doms" style={{ "--n": "4" } as CSSProperties}>
            {copy.subjectsSection.cards.map((card) => (
              <article key={card.id} className="dom">
                <div className="dom-head">
                  <span className="tile-ic">
                    <SubjectIcon id={card.id} />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p className="dom-what">{card.intro}</p>
                <ul className="dom-list">
                  {card.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <p className="dom-how">
                  <b>{copy.subjectsSection.howWeTeachLabel}</b>
                  {card.howWeTeachIt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Regional rules section */}
      <section aria-labelledby="hs-rules-h" className="sec sec--tint">
        <div className="wrap lv-wrap" style={{ alignItems: "start" }}>
          <div>
            <h2 id="hs-rules-h">{copy.rulesSection.heading}</h2>
            <p className="muted" style={{ marginTop: 12, lineHeight: 1.65 }}>
              {copy.rulesSection.intro}
            </p>
            <div className="dom" style={{ marginTop: 22 }}>
              <p className="glance-t" style={{ marginBottom: 6 }}>
                {copy.rulesSection.noteLabel}
              </p>
              <p style={{ margin: 0, fontSize: "14.5px", color: "var(--ink-2)" }}>
                {copy.rulesSection.note}
              </p>
            </div>
          </div>
          <div>
            <p className="glance-t" style={{ marginBottom: 12 }}>
              {copy.rulesSection.listHeading}
            </p>
            <ol className="levels">
              {copy.rulesSection.items.map((item) => (
                <li
                  key={item.label}
                  style={{ "--c": "#D9551F", "--bg": "#FFFFFF" } as CSSProperties}
                >
                  <span className="lv-bar" />
                  <b>{item.label}</b>
                  <span>{item.description}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4. One Programme/Program, Many Ways to Homeschool/Home Educate */}
      <section aria-labelledby="hs-ways-h" className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 id="hs-ways-h">{copy.waysSection.heading}</h2>
              <p className="muted">{copy.waysSection.intro}</p>
            </div>
          </div>
          <div className="glance" style={{ marginBottom: 20 }}>
            <p className="glance-t">{copy.waysSection.focusHeading}</p>
            <ul className="ticks">
              {copy.waysSection.focusItems.map((focus) => (
                <li key={focus.label}>
                  <svg
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.2"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                  >
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  <span>
                    <b>{focus.label}:</b> {focus.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="doms" style={{ "--n": "3" } as CSSProperties}>
            {copy.waysSection.setups.map((setup) => (
              <article key={setup.title} className="dom">
                <h3>{setup.title}</h3>
                <p className="dom-what" style={{ marginBottom: 0 }}>
                  {setup.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How We Get Started (4 steps with week labels) */}
      <section aria-labelledby="hs-steps-h" className="sec sec--tint">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 id="hs-steps-h">{copy.stepsSection.heading}</h2>
              <p className="muted">{copy.stepsSection.intro}</p>
            </div>
          </div>
          <div className="doms" style={{ "--n": "4" } as CSSProperties}>
            {copy.stepsSection.steps.map((step) => (
              <article key={step.title} className="dom">
                <span className="q-tag" style={{ marginBottom: 8 }}>
                  {step.timing}
                </span>
                <h3>{step.title}</h3>
                <p className="dom-what" style={{ marginBottom: 0 }}>
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Know How Your Child Is Going, Without the Guesswork */}
      <section aria-labelledby="hs-progress-h" className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 id="hs-progress-h">{copy.progressSection.heading}</h2>
              <p className="muted" style={{ maxWidth: "70ch" }}>
                {copy.progressSection.intro}
              </p>
            </div>
          </div>
          <div className="doms" style={{ "--n": "4" } as CSSProperties}>
            {copy.progressSection.items.map((item, idx) => (
              <article key={item.title || idx} className="dom">
                <div className="dom-head">
                  <span className="tile-ic">
                    <GlanceIcon index={idx} />
                  </span>
                  {item.title ? <h3>{item.title}</h3> : null}
                </div>
                <p className="dom-what" style={{ marginBottom: 0 }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
          <div
            className="dom"
            style={{
              marginTop: 20,
              flexDirection: "row",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div style={{ maxWidth: "70ch" }}>
              {copy.progressSection.noteLabel ? (
                <p className="glance-t" style={{ marginBottom: 4 }}>
                  {copy.progressSection.noteLabel}
                </p>
              ) : null}
              <p style={{ margin: 0, fontSize: "14.5px", color: "var(--ink-2)" }}>
                {copy.progressSection.note}
              </p>
            </div>
            <RegionLink className="btn btn-hi" region={region} href="/free-assessment">
              {copy.progressSection.ctaLabel}
            </RegionLink>
          </div>
        </div>
      </section>

      {/* 7. More Ways We Can Help */}
      <section aria-labelledby="hs-help-h" className="sec sec--tint">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 id="hs-help-h">{copy.helpSection.heading}</h2>
            </div>
            <RegionLink className="see-all" region={region} href="/subjects">
              {copy.helpSection.allSubjectsLabel}{" "}
              <svg
                aria-hidden="true"
                fill="none"
                height="16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
                width="16"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </RegionLink>
          </div>
          <div className="rels" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            {copy.helpSection.tiles.map((tile) =>
              tile.href ? (
                <RegionLink key={tile.title} className="rel" region={region} href={tile.href}>
                  <span className="topic-ic">
                    <TileIcon icon={tile.icon} />
                  </span>
                  <span>
                    <b>{tile.title}</b>
                    <span>{tile.description}</span>
                  </span>
                  <span className="rel-go">
                    <svg
                      aria-hidden="true"
                      fill="none"
                      height="16"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="2.2"
                      viewBox="0 0 24 24"
                      width="16"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </RegionLink>
              ) : (
                <div key={tile.title} className="rel">
                  <span className="topic-ic">
                    <TileIcon icon={tile.icon} />
                  </span>
                  <span>
                    <b>{tile.title}</b>
                    <span>{tile.description}</span>
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section aria-labelledby="hs-faq-h" className="sec">
        <div className="wrap faq-wrap">
          <div>
            <h2 id="hs-faq-h">{copy.faqSection.heading}</h2>
            <p className="muted">{copy.faqSection.intro}</p>
            {regionConfig.phoneHref ? (
              <a className="btn btn-wa" href={regionConfig.phoneHref}>
                {copy.faqSection.whatsappButtonLabel}
              </a>
            ) : null}
          </div>
          <div className="faqs">
            {copy.faqSection.items.map((item, idx) => (
              <details key={item.question} className="faq" open={idx === 0}>
                <summary>
                  {item.question}
                  <span aria-hidden="true" className="faq-ic" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <div className="final-img">
              <div aria-hidden="true" className="final-art">
                <svg className="fa-spark" viewBox="0 0 24 24" width="46" height="46">
                  <path
                    d="M12 0l2.2 8.3L22 5.6l-5.3 6.4L24 16l-8.6-.6L12 24l-3.4-8.6L0 16l7.3-4L2 5.6l7.8 2.7Z"
                    fill="#F7A23B"
                  />
                </svg>
                <div className="fa-stat fa-stat--1">
                  <b>{copy.finalCta.badges[0]}</b>
                </div>
                <div className="fa-stat fa-stat--2">
                  <b>{copy.finalCta.badges[1]}</b>
                </div>
              </div>
              <img
                alt={`Happy ${copy.countryName} homeschooling student learning online`}
                src="/images/cta/lady_image.webp"
                width={600}
                height={420}
                loading="lazy"
              />
            </div>
            <div className="final-txt">
              <h2>{copy.finalCta.heading}</h2>
              <p>{copy.finalCta.description}</p>
              <div className="final-actions">
                <RegionLink className="btn btn-hi" region={region} href="/free-trial">
                  {copy.finalCta.bookLabel}
                </RegionLink>
                {regionConfig.phoneHref && regionConfig.phoneText ? (
                  <a className="btn btn-wa" href={regionConfig.phoneHref}>
                    <svg aria-hidden="true" fill="#fff" height="18" viewBox="0 0 24 24" width="18">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2z" />
                    </svg>
                    {regionConfig.phoneText}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
