import { buildMetadata } from "@/utils/seo";
import Image from "next/image";
import CTA from "@/components/home/CTA";
import "@/app/(au)/subscription/subscription.css";

export const metadata = buildMetadata({
  path: "/subscription",
  region: "in",
});

const resources = [
  {
    icon: "📘",
    title: "eBooks & Study Notes",
    description:
      "Structured chapter guides for Maths, English and Science, aligned to CBSE and ICSE curricula. Each guide covers key definitions, formula sheets and worked examples.",
    features: [
      "Classes 2 to 10 covered",
      "CBSE and ICSE syllabus mapped",
      "Clear step-by-step solutions",
      "Key formulas and concept summaries",
    ],
  },
  {
    icon: "📝",
    title: "Chapter Practice Worksheets",
    description:
      "Graded worksheets that reinforce daily school learning. Questions begin with foundational recall and advance to higher order thinking skills.",
    features: [
      "Practice sets for every chapter",
      "Three progressive difficulty tiers",
      "Complete answer keys with explanations",
      "Downloadable and printable PDFs",
    ],
  },
  {
    icon: "📋",
    title: "Mock Tests & Quizzes",
    description:
      "Term evaluation papers and Olympiad-style practice sets. Build examination confidence, master time management and identify conceptual gaps early.",
    features: [
      "Board-pattern question papers",
      "Timed mock assessment format",
      "Diagnostic performance analytics",
      "Term-wise revision tests",
    ],
  },
];

export default function InSubscriptionPage() {
  return (
    <div className="sub-page">
      <section className="sub-hero">
        <div className="container sub-hero__content">
          <div className="sub-hero__badge">
            <span className="sub-hero__badge-dot"></span>
            Self-Paced Learning Resources
          </div>
          <h1 className="sub-hero__title">
            Self-Learning Worksheets &amp;{" "}
            <span className="sub-hero__title-highlight">eBooks for India</span>
          </h1>
          <p className="sub-hero__subtitle">
            Chapter-wise worksheets, revision eBooks and diagnostic mock tests for Classes 2 to 10 Maths, English and Science. Designed for CBSE and ICSE students.
          </p>
          <div className="sub-hero__coming-soon">
            <span className="sub-hero__coming-soon-badge">Coming Soon</span>
            <p className="sub-hero__coming-soon-text">
              Our comprehensive CBSE and ICSE digital worksheet library is currently in final editorial review. Register your interest to get early access.
            </p>
          </div>
        </div>
      </section>

      <section className="sub-resources">
        <div className="container">
          <div className="sub-section-header">
            <p className="sub-section-header__label">
              <Image src="/images/icons/circle_icon.webp" alt="" width={20} height={20} />
              Learning Materials
            </p>
            <h2 className="sub-section-header__title">What Is Included</h2>
            <p className="sub-section-header__subtitle">
              Comprehensive study resources designed by experienced educators to reinforce classroom concepts and prepare for school exams.
            </p>
          </div>

          <div className="sub-resources__grid">
            {resources.map((resource) => (
              <div key={resource.title} className="sub-resource-card">
                <div className="sub-resource-card__icon">{resource.icon}</div>
                <h3 className="sub-resource-card__title">{resource.title}</h3>
                <p className="sub-resource-card__desc">{resource.description}</p>
                <ul className="sub-resource-card__features">
                  {resource.features.map((feature, i) => (
                    <li key={i} className="sub-resource-card__feature">
                      <span className="sub-resource-card__check">&#10003;</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        region="in"
        title="Want Live Classes Instead?"
        description="Connect with qualified CBSE and ICSE educators for live interactive online tutoring in small groups or one-on-one sessions."
        buttonText="Book a Free Trial Class"
      />
    </div>
  );
}
