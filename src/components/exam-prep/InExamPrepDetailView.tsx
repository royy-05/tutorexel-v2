/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import Link from "next/link";
import Pricing from "@/components/home/Pricing";
import ExamPrepInteractions from "@/components/exam-prep/ExamPrepInteractions";
import JsonLd from "@/components/seo/JsonLd";
import { createBreadcrumbSchema, createFaqSchema } from "@/utils/schema";
import type { InExamPrepPageData } from "@/data/copy/in-exam-prep";
import "@/app/(au)/exam-prep/naplan/naplan.css";

interface Props {
  data: InExamPrepPageData;
}

export default function InExamPrepDetailView({ data }: Props) {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://www.tutorexel.com/in" },
    { name: "Exam Prep", url: "https://www.tutorexel.com/in/exam-prep" },
    { name: data.title, url: `https://www.tutorexel.com/in/exam-prep/${data.slug}` },
  ]);

  const faqSchema = createFaqSchema(data.faqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <div className="xp xp-naplan">
        {/* Hero Section */}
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
              <Link href="/in">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/in/exam-prep">Exam Prep</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{data.title}</span>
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
              >
                <path d="M9 4h6M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M8 12l2.5 2.5L16 9" />
              </svg>{" "}
              {data.badge}
            </span>
            <h1 className="hub-title">{data.heading}</h1>
            <p className="hub-sub">{data.subheading}</p>
            <div className="xd-cta">
              <Link className="btn btn-hi" href="/in/free-trial">
                Book Free Trial
              </Link>
              <Link className="btn btn-ghost" href="/in/free-assessment">
                Free Assessment
              </Link>
            </div>
          </div>

          <aside aria-label={`${data.title} at a Glance`} className="glance">
            <p className="glance-t">{data.title} at a Glance</p>
            <ul className="xfacts">
              <li>
                <span className="xf-ic">
                  <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="M12 3 2 8l10 5 10-5-10-5ZM6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5" />
                  </svg>
                </span>
                <span>
                  <b>Classes</b>
                  {data.targetClasses}
                </span>
              </li>
              <li>
                <span className="xf-ic">
                  <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="M9 4h6M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M8 12l2.5 2.5L16 9" />
                  </svg>
                </span>
                <span>
                  <b>Curriculum</b>
                  CBSE and ICSE aligned pathways
                </span>
              </li>
              <li>
                <span className="xf-ic">
                  <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                  </svg>
                </span>
                <span>
                  <b>Class Format</b>
                  Small group (4 to 6 students) or 1-on-1 live online
                </span>
              </li>
              <li>
                <span className="xf-ic">
                  <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <span>
                  <b>Duration</b>
                  60 minutes per live class (IST scheduling)
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* Coverage Section (Areas 1 to 4) */}
      <section aria-labelledby="covH" className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 id="covH">{data.coverageHeading}</h2>
              <p className="muted">{data.coverageSummary}</p>
            </div>
          </div>
          <div className="doms" style={{ "--n": "4" } as CSSProperties}>
            {data.coverageItems.map((item, idx) => (
              <article key={idx} className="dom">
                <div className="dom-head">
                  <span className="tile-ic">
                    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path d="M9 11L12 14L22 4" />
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                    </svg>
                  </span>
                  <h3>Area {idx + 1}</h3>
                </div>
                <p className="dom-what">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Preparation Methodology Section */}
      <section aria-labelledby="prepH" className="sec sec--tint">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 id="prepH">{data.preparationHeading}</h2>
              <p className="muted">
                Structured concept-first classes aligned to CBSE and ICSE standards with regular assessment.
              </p>
            </div>
          </div>
          <div className="doms" style={{ "--n": "4" } as CSSProperties}>
            {data.preparationPillars.map((pillar, idx) => (
              <article key={idx} className="dom">
                <div className="dom-head">
                  <span className="tile-ic">
                    <span style={{ fontWeight: 700, fontSize: "14px" }}>0{idx + 1}</span>
                  </span>
                  <h3>{pillar.title}</h3>
                </div>
                <p className="dom-what">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Suitability Section */}
      <section aria-labelledby="suitH" className="sec">
        <div className="wrap lv-wrap">
          <div>
            <h2 id="suitH">Recommended for {data.targetClasses}</h2>
            <p className="muted" style={{ marginTop: "12px" }}>
              {data.suitabilityText}
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "22px" }}>
              <Link className="btn btn-hi" href="/in/free-trial">
                Book Free Trial
              </Link>
              <Link className="btn btn-ghost" href="/in/enroll">
                Enrol Now
              </Link>
            </div>
          </div>
          <ul className="levels">
            <li style={{ "--bg": "#FFF3EC", "--c": "#E0592A" } as CSSProperties}>
              <span className="lv-bar" aria-hidden="true"></span>
              <b>CBSE &amp; ICSE Aligned</b>
              <span>Curriculum pathways matched to your school board and exam schedule.</span>
            </li>
            <li style={{ "--bg": "#E4F5EC", "--c": "#1E8E5A" } as CSSProperties}>
              <span className="lv-bar" aria-hidden="true"></span>
              <b>Practice Tests &amp; Reports</b>
              <span>Diagnostic assessments, chapter practice and regular progress tracking.</span>
            </li>
          </ul>
        </div>
      </section>
      </div>

      {/* INR Pricing Section (outside .xp-naplan so Pricing.css styles stay isolated) */}
      <Pricing region="in" />

      <div className="xp xp-naplan">
        {/* FAQs Section */}
      <section aria-labelledby="faqH" className="sec">
        <div className="wrap faq-wrap">
          <div>
            <h2 id="faqH">{data.title} FAQs</h2>
            <p className="muted">Clear answers to common questions about our preparation classes.</p>
            <Link className="btn btn-hi" href="/in/free-assessment">
              Book Free Assessment
            </Link>
          </div>
          <div className="faqs">
            {data.faqs.map((faq, idx) => (
              <details key={idx} className="faq" open={idx === 0}>
                <summary>
                  {faq.question}
                  <span aria-hidden="true" className="faq-ic"></span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <div className="final-img">
              <img
                alt={`Student preparing for ${data.title} online with TutorExel`}
                src="/images/cta/lady_image.webp"
                width={600}
                height={500}
                loading="lazy"
              />
            </div>
            <div className="final-txt">
              <h2>Ready to Help Your Child Prepare?</h2>
              <p>
                Book a free trial class or diagnostic assessment in Maths, English and Science for {data.targetClasses}.
              </p>
              <div className="final-actions">
                <Link className="btn btn-hi" href="/in/free-trial">
                  Book Free Trial
                </Link>
                <Link className="btn btn-ghost" href="/in/enroll">
                  Enrol Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ExamPrepInteractions />
      </div>
    </>
  );
}
