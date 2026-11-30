/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Pricing from "@/components/home/Pricing";
import ExamPrepInteractions from "@/components/exam-prep/ExamPrepInteractions";
import JsonLd from "@/components/seo/JsonLd";
import { createBreadcrumbSchema, createFaqSchema } from "@/utils/schema";
import type { InExamPrepPageData } from "@/data/copy/in-exam-prep";
import "@/app/(au)/exam-prep/exam-prep.css";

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
    <div className="xp xp-us-hub">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero Section */}
      <section className="hub-hero">
        <div className="wrap hub-hero-in">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/in">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/in/exam-prep">Exam Prep</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{data.title}</span>
          </nav>
          <div className="pill-tag">
            <span className="pill-dot"></span>
            {data.badge}
          </div>
          <h1>{data.heading}</h1>
          <p className="lead">{data.subheading}</p>
          <div className="hero-cta">
            <Link href="/in/free-assessment" className="btn btn-primary">
              Book Free Assessment
            </Link>
            <Link href="/in/free-trial" className="btn btn-secondary">
              Book Free Trial
            </Link>
          </div>
        </div>
      </section>

      {/* Coverage Section */}
      <section className="section hub-exams">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-tag">Curriculum Scope</span>
            <h2>{data.coverageHeading}</h2>
            <p>{data.coverageSummary}</p>
          </div>
          <div className="exam-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            {data.coverageItems.map((item, idx) => (
              <div key={idx} className="exam-card">
                <span className="ec-badge">Area {idx + 1}</span>
                <p style={{ marginTop: "1rem", fontSize: "1.05rem", lineHeight: "1.6", color: "#1f2937", fontWeight: 500 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preparation Methodology Section */}
      <section className="section" style={{ background: "#f8fafc", padding: "4rem 0" }}>
        <div className="wrap">
          <div className="sec-head" style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="sec-tag">Our Methodology</span>
            <h2>{data.preparationHeading}</h2>
            <p>Live, concept-first coaching with qualified teachers and ongoing assessment.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {data.preparationPillars.map((p, idx) => (
              <div key={idx} style={{ background: "#ffffff", padding: "2rem", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: "#fef3c7", color: "#b45309", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", marginBottom: "1rem" }}>
                  0{idx + 1}
                </div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem", color: "#0f172a" }}>{p.title}</h3>
                <p style={{ color: "#475569", lineHeight: "1.6", fontSize: "0.98rem" }}>{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Classes & Suitability */}
      <section className="section" style={{ padding: "4rem 0" }}>
        <div className="wrap" style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
          <span className="sec-tag" style={{ display: "inline-block", marginBottom: "1rem" }}>Target Students</span>
          <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1rem" }}>Recommended for {data.targetClasses}</h2>
          <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: "1.7", marginBottom: "2rem" }}>
            {data.suitabilityText}
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/in/free-assessment" className="btn btn-primary" style={{ padding: "0.85rem 1.8rem" }}>
              Start with Free Diagnostic
            </Link>
            <Link href="/in/contact" className="btn btn-secondary" style={{ padding: "0.85rem 1.8rem" }}>
              Speak to an Academic Advisor
            </Link>
          </div>
        </div>
      </section>

      {/* INR Pricing Section */}
      <Pricing region="in" />

      {/* FAQs Section */}
      <section className="section" style={{ background: "#f8fafc", padding: "4rem 0" }}>
        <div className="wrap" style={{ maxWidth: "850px", margin: "0 auto" }}>
          <div className="sec-head" style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="sec-tag">Frequently Asked Questions</span>
            <h2>{data.title} FAQs</h2>
            <p>Clear answers to common questions about our preparation batches.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {data.faqs.map((faq, idx) => (
              <details key={idx} style={{ background: "#ffffff", padding: "1.25rem 1.5rem", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                <summary style={{ fontWeight: 600, fontSize: "1.05rem", color: "#0f172a", cursor: "pointer" }}>
                  {faq.question}
                </summary>
                <p style={{ marginTop: "0.75rem", color: "#475569", lineHeight: "1.6", fontSize: "0.98rem" }}>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)", color: "#ffffff", padding: "4.5rem 1.5rem", textAlign: "center" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "2.2rem", fontWeight: 800, marginBottom: "1rem", color: "#ffffff" }}>
            Ready to Accelerate Your Child's Exam Performance?
          </h2>
          <p style={{ fontSize: "1.1rem", opacity: 0.9, lineHeight: "1.7", marginBottom: "2rem" }}>
            Book a complimentary trial lesson or a comprehensive diagnostic assessment with our subject experts.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/in/free-trial" className="btn btn-primary" style={{ padding: "0.9rem 2rem", fontSize: "1.05rem" }}>
              Book Free Trial
            </Link>
            <Link href="/in/free-assessment" className="btn btn-secondary" style={{ padding: "0.9rem 2rem", fontSize: "1.05rem" }}>
              Free Assessment
            </Link>
          </div>
        </div>
      </section>

      <ExamPrepInteractions />
    </div>
  );
}
