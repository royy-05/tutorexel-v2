/* eslint-disable @next/next/no-img-element */
import { buildMetadata } from "@/utils/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import Pricing from "@/components/home/Pricing";
import JsonLd from "@/components/seo/JsonLd";
import { createBreadcrumbSchema, createFaqSchema } from "@/utils/schema";
import { IN_CITIES, type InCityData } from "@/data/in-cities";
import "@/app/(au)/online-tutoring/online-tutoring.css";

export async function generateStaticParams() {
  return IN_CITIES.map((c) => ({
    city: c.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: slug } = await params;
  const city = IN_CITIES.find((c) => c.slug === slug);
  if (!city) {
    return {};
  }
  return buildMetadata({
    path: `/online-tutoring/${slug}`,
    region: "in",
  });
}

export default async function InCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: slug } = await params;
  const city = IN_CITIES.find((c) => c.slug === slug);

  if (!city) {
    notFound();
  }

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://www.tutorexel.com/in" },
    { name: "Online Tutoring", url: "https://www.tutorexel.com/in/online-tutoring" },
    { name: city.name, url: `https://www.tutorexel.com/in/online-tutoring/${city.slug}` },
  ]);

  const faqSchema = createFaqSchema(city.faqs);

  const otherCities = IN_CITIES.filter((c) => c.slug !== city.slug);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero Banner */}
      <section className="city-banner" style={{ padding: "4rem 1.5rem", background: "linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: "850px", margin: "0 auto" }}>
          <nav aria-label="Breadcrumb" style={{ marginBottom: "1.5rem", fontSize: "0.95rem", color: "#64748b" }}>
            <Link href="/in" style={{ color: "#3b82f6", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 0.5rem" }}>/</span>
            <Link href="/in/online-tutoring" style={{ color: "#3b82f6", textDecoration: "none" }}>Online Tutoring</Link>
            <span style={{ margin: "0 0.5rem" }}>/</span>
            <span style={{ color: "#0f172a", fontWeight: 600 }}>{city.name}</span>
          </nav>
          <div style={{ display: "inline-block", background: "#e0e7ff", color: "#3730a3", padding: "0.35rem 1rem", borderRadius: "9999px", fontSize: "0.88rem", fontWeight: 700, marginBottom: "1rem" }}>
            Live Online Classes in {city.name}
          </div>
          <h1 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#0f172a", lineHeight: "1.2", marginBottom: "1.25rem" }}>
            Online Tutoring in <span style={{ color: "#2563eb" }}>{city.name}</span>
          </h1>
          <p style={{ fontSize: "1.15rem", color: "#475569", lineHeight: "1.7", marginBottom: "2rem" }}>
            {city.angleText}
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

      {/* Why Choose Online Tutoring in City */}
      <section style={{ padding: "4rem 1.5rem", background: "#ffffff" }}>
        <div className="container" style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span style={{ textTransform: "uppercase", fontSize: "0.85rem", fontWeight: 700, color: "#2563eb", letterSpacing: "0.05em" }}>Local Focus</span>
            <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#0f172a", marginTop: "0.5rem" }}>
              {city.angleHeading}
            </h2>
          </div>
          <p style={{ fontSize: "1.08rem", color: "#334155", lineHeight: "1.8", marginBottom: "1.5rem" }}>
            {city.angleText}
          </p>
          <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", padding: "1.25rem 1.5rem", borderRadius: "10px", color: "#166534", fontSize: "1rem", lineHeight: "1.6" }}>
            <strong>Local Context:</strong> {city.localFact}
          </div>

          <div style={{ marginTop: "2.5rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
            {city.highlights.map((hl, idx) => (
              <div key={idx} style={{ background: "#f8fafc", padding: "1.25rem", borderRadius: "10px", border: "1px solid #e2e8f0", display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                <span style={{ color: "#2563eb", fontSize: "1.2rem", lineHeight: "1" }}>✓</span>
                <span style={{ fontSize: "0.98rem", color: "#1e293b", lineHeight: "1.5" }}>{hl}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programmes Offered */}
      <section style={{ padding: "4rem 1.5rem", background: "#f8fafc" }}>
        <div className="container" style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span style={{ textTransform: "uppercase", fontSize: "0.85rem", fontWeight: 700, color: "#2563eb", letterSpacing: "0.05em" }}>Subject Programmes</span>
            <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#0f172a", marginTop: "0.5rem" }}>
              What We Offer {city.name} Students
            </h2>
            <p style={{ color: "#64748b", marginTop: "0.5rem" }}>
              Structured live online tutoring programmes for Classes 2 to 10 aligned with CBSE and ICSE curricula.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            <div style={{ background: "#ffffff", padding: "2rem", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.75rem" }}>Maths Tutoring</h3>
              <p style={{ color: "#475569", lineHeight: "1.6", fontSize: "0.98rem", marginBottom: "1.25rem" }}>
                Classes 2 to 10 Maths tutoring covering number systems, arithmetic operations, algebra, geometry and mensuration for CBSE and ICSE.
              </p>
              <Link href="/in/subjects" style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}>
                View Maths Curriculum &rarr;
              </Link>
            </div>
            <div style={{ background: "#ffffff", padding: "2rem", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.75rem" }}>English Tutoring</h3>
              <p style={{ color: "#475569", lineHeight: "1.6", fontSize: "0.98rem", marginBottom: "1.25rem" }}>
                Classes 2 to 10 English covering reading comprehension, grammar conventions, vocabulary expansion and structured essay composition.
              </p>
              <Link href="/in/subjects" style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}>
                View English Curriculum &rarr;
              </Link>
            </div>
            <div style={{ background: "#ffffff", padding: "2rem", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.75rem" }}>Science &amp; EVS</h3>
              <p style={{ color: "#475569", lineHeight: "1.6", fontSize: "0.98rem", marginBottom: "1.25rem" }}>
                Classes 2 to 10 Science covering environmental studies, living organisms, physical phenomena, matter, energy and human physiology.
              </p>
              <Link href="/in/subjects" style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}>
                View Science Curriculum &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <Pricing region="in" />

      {/* FAQs Section */}
      <section style={{ padding: "4rem 1.5rem", background: "#f8fafc" }}>
        <div className="container" style={{ maxWidth: "850px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span style={{ textTransform: "uppercase", fontSize: "0.85rem", fontWeight: 700, color: "#2563eb", letterSpacing: "0.05em" }}>Parent Inquiries</span>
            <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#0f172a", marginTop: "0.5rem" }}>
              Online Tutoring in {city.name} - FAQs
            </h2>
            <p style={{ color: "#64748b", marginTop: "0.5rem" }}>
              Frequently asked questions from parents in {city.name}.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {city.faqs.map((faq, idx) => (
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

      {/* Explore Other Cities */}
      <section style={{ padding: "3.5rem 1.5rem", background: "#ffffff", borderTop: "1px solid #e2e8f0" }}>
        <div className="container" style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0f172a", marginBottom: "1.5rem", textAlign: "center" }}>
            Online Tutoring in Other Indian Cities
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            {otherCities.map((c) => (
              <Link
                key={c.slug}
                href={`/in/online-tutoring/${c.slug}`}
                style={{
                  background: "#f1f5f9",
                  color: "#334155",
                  padding: "0.5rem 1rem",
                  borderRadius: "6px",
                  fontSize: "0.92rem",
                  textDecoration: "none",
                  fontWeight: 500
                }}
              >
                Online Tutoring in {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)", color: "#ffffff", padding: "4rem 1.5rem", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1rem", color: "#ffffff" }}>
            Start Your Child's Journey in {city.name} Today
          </h2>
          <p style={{ fontSize: "1.1rem", opacity: 0.9, lineHeight: "1.7", marginBottom: "2rem" }}>
            Experience live interactive tutoring with qualified teachers aligned to CBSE and ICSE standards.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/in/free-trial" className="btn btn-primary" style={{ padding: "0.9rem 2rem", fontSize: "1.05rem" }}>
              Book Free Trial
            </Link>
            <Link href="/in/free-assessment" className="btn btn-secondary" style={{ padding: "0.9rem 2rem", fontSize: "1.05rem" }}>
              Book Free Assessment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
