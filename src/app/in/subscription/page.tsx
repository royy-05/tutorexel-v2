import Image from "next/image";
import RegionLink from "@/components/shared/RegionLink";
import { buildMetadata } from "@/utils/seo";
import "@/app/(au)/subscription/subscription.css";

export const metadata = buildMetadata({
  path: "/subscription",
  region: "in",
});

const resources = [
  {
    icon: "\uD83D\uDCD8",
    title: "eBooks",
    description:
      "Clear chapter-wise eBooks for Maths, English and Science across CBSE and ICSE for Classes 2 to 10.",
    features: [
      "Classes 2 to 10 covered",
      "CBSE and ICSE aligned",
      "Chapter-wise explanations",
      "Revision summaries for every topic",
    ],
  },
  {
    icon: "\uD83D\uDCDD",
    title: "Chapter-Wise Worksheets",
    description:
      "Worksheets aligned to CBSE and ICSE chapters so students can practise concepts steadily.",
    features: [
      "Practice for Maths, English and Science",
      "Topic-wise question sets",
      "Answer keys included",
      "Print or practise online",
    ],
  },
  {
    icon: "\uD83D\uDCCB",
    title: "Quizzes & Revision",
    description:
      "Topic quizzes and chapter revision exercises to check understanding and build readiness for school exams.",
    features: [
      "Chapter-wise quizzes",
      "School exam revision sets",
      "Step-by-step answer guides",
      "Covers Maths, English and Science",
    ],
  },
];

const classLevels = [
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
];

const benefits = [
  {
    title: "Learn at Your Own Pace",
    desc: "Students can revise chapters after school or on weekends whenever it suits the family routine.",
  },
  {
    title: "CBSE and ICSE Aligned",
    desc: "Resources follow CBSE and ICSE syllabus topics across Maths, English and Science.",
  },
  {
    title: "Pairs with Live Tutoring",
    desc: "Use alongside TutorExel live online classes for extra revision, or as an independent study library.",
  },
  {
    title: "Structured Revision",
    desc: "Chapter-wise eBooks, worksheets and quizzes keep revision organised across Classes 2 to 10.",
  },
];

export default function InSubscriptionPage() {
  return (
    <>
      {/* Banner */}
      <section className="subscription-banner">
        <div className="subscription-banner__decoration subscription-banner__decoration--left">
          <Image
            src="/images/about/left-line.webp"
            alt=""
            width={200}
            height={200}
            className="subscription-banner__curve subscription-banner__curve--1"
          />
        </div>
        <div className="subscription-banner__decoration subscription-banner__decoration--right">
          <Image
            src="/images/about/star-design.webp"
            alt=""
            width={200}
            height={200}
            className="subscription-banner__curve subscription-banner__curve--4"
          />
          <Image
            src="/images/about/right-line.webp"
            alt=""
            width={200}
            height={200}
            className="subscription-banner__curve subscription-banner__curve--3"
          />
        </div>

        <div className="container">
          <div className="subscription-banner__content">
            <h1 className="subscription-banner__title">
              Self{" "}
              <span className="subscription-banner__title-highlight">Learning</span>{" "}
              <span className="subscription-banner__title-star">
                <Image
                  src="/images/banner/Vector-2.webp"
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                />
              </span>
            </h1>
            <p className="subscription-banner__subtitle">
              CBSE and ICSE chapter-wise worksheets, eBooks, quizzes and revision for Classes 2 to 10.
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                marginTop: "20px",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontSize: "14px",
                  color: "#d4654a",
                  fontWeight: 600,
                  background: "rgba(212,101,74,0.1)",
                  padding: "10px 24px",
                  borderRadius: "24px",
                  border: "1px solid rgba(212,101,74,0.2)",
                }}
              >
                Coming Soon
              </span>
              <RegionLink
                href="/contact"
                region="in"
                style={{
                  fontSize: "14px",
                  color: "#1a2e3b",
                  fontWeight: 600,
                  padding: "10px 22px",
                  borderRadius: "24px",
                  border: "1px solid #d7d2c8",
                  background: "#ffffff",
                  textDecoration: "none",
                }}
              >
                Contact Us
              </RegionLink>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section style={{ padding: "48px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#d4654a",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "8px",
              }}
            >
              WHAT YOU GET
            </p>
            <h2
              style={{
                fontFamily: "var(--font-poppins)",
                fontSize: "32px",
                fontWeight: 700,
                color: "#1a2e3b",
                marginBottom: "12px",
              }}
            >
              Self-Learning Resources for Indian Students
            </h2>
            <p
              style={{
                fontSize: "15px",
                color: "#5a6b78",
                maxWidth: "600px",
                margin: "0 auto",
              }}
            >
              CBSE and ICSE chapter-wise worksheets, eBooks, quizzes and revision for Classes 2 to 10.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: "20px",
            }}
          >
            {resources.map((r) => (
              <div
                key={r.title}
                style={{
                  background: "#fff",
                  border: "1px solid #efe9df",
                  borderRadius: "12px",
                  padding: "28px",
                  transition: "box-shadow .2s",
                }}
              >
                <div style={{ fontSize: "36px", marginBottom: "12px" }}>{r.icon}</div>
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#1a2e3b",
                    marginBottom: "8px",
                  }}
                >
                  {r.title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#5a6b78",
                    lineHeight: 1.6,
                    marginBottom: "16px",
                  }}
                >
                  {r.description}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {r.features.map((f) => (
                    <div
                      key={f}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "13px",
                        color: "#5a6b78",
                      }}
                    >
                      <span style={{ color: "#4CAF50", fontSize: "16px" }}>{"\u2713"}</span> {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available for Classes 2 to 10 */}
      <section style={{ padding: "48px 0", background: "#f7f5f0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <h2
              style={{
                fontFamily: "var(--font-poppins)",
                fontSize: "28px",
                fontWeight: 700,
                color: "#1a2e3b",
                marginBottom: "8px",
              }}
            >
              Available for Classes 2 to 10
            </h2>
            <p style={{ fontSize: "14px", color: "#5a6b78" }}>
              Maths, English and Science resources at every class level
            </p>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            {classLevels.map((c) => (
              <div
                key={c}
                style={{
                  background: "#fff",
                  border: "1px solid #e4e0d8",
                  borderRadius: "8px",
                  padding: "14px 24px",
                  fontWeight: 600,
                  fontSize: "15px",
                  color: "#1a2e3b",
                }}
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Self Learning */}
      <section style={{ padding: "48px 0 80px" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#3d8b7a",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "8px",
              }}
            >
              WHY SELF LEARNING?
            </p>
            <h2
              style={{
                fontFamily: "var(--font-poppins)",
                fontSize: "28px",
                fontWeight: 700,
                color: "#1a2e3b",
              }}
            >
              Study Smarter, Step by Step
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: "16px",
              maxWidth: "900px",
              margin: "0 auto",
            }}
          >
            {benefits.map((b) => (
              <div
                key={b.title}
                style={{
                  background: "#f7f5f0",
                  borderRadius: "10px",
                  padding: "20px",
                  borderLeft: "3px solid #3d8b7a",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "15px",
                    color: "#1a2e3b",
                    marginBottom: "4px",
                  }}
                >
                  {b.title}
                </div>
                <div style={{ fontSize: "13px", color: "#5a6b78", lineHeight: 1.6 }}>
                  {b.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
