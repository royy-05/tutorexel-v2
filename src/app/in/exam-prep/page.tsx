/* eslint-disable @next/next/no-img-element */
import { buildMetadata } from "@/utils/seo";
import Link from "next/link";
import ExamPrepInteractions from "@/components/exam-prep/ExamPrepInteractions";
import "@/app/(au)/exam-prep/exam-prep.css";

export const metadata = buildMetadata({
  path: "/exam-prep",
  region: "in",
});

const exams = [
  {
    name: "School Exam Preparation",
    slug: "/in/exam-prep/school-exams",
    grades: "Classes 2 to 10",
    coverage: "Periodic Tests, Half-Yearly, Annual & Chapter Tests",
    desc: "Targeted school exam preparation covering periodic tests, half-yearly exams, annual assessments and chapter tests for CBSE and ICSE students.",
    badge: "Core Exams",
  },
  {
    name: "Olympiad Preparation",
    slug: "/in/exam-prep/olympiad",
    grades: "Classes 2 to 10",
    coverage: "Maths, Science, English & Reasoning Mocks",
    desc: "Rigorous Olympiad preparation in Maths, Science, English, logical reasoning and timed mock examinations for Classes 2 to 10.",
    badge: "Olympiads",
  },
  {
    name: "School Entrance Preparation",
    slug: "/in/exam-prep/school-entrance",
    grades: "Classes 5 to 9",
    coverage: "Admission Tests, Maths, English & Reasoning",
    desc: "Specialized school entrance and admission test coaching in fundamental Mathematics, English comprehension and analytical reasoning.",
    badge: "Entrance",
  },
  {
    name: "Competitive Foundation",
    slug: "/in/exam-prep/competitive-foundation",
    grades: "Classes 5 to 10",
    coverage: "Higher-Order Maths & Logic for Classes 5 to 10",
    desc: "Advanced competitive foundation programme delivering higher-order Mathematics and scientific logic for students in Classes 5 to 10.",
    badge: "Foundation",
  },
  {
    name: "Scholarship Test Preparation",
    slug: "/in/exam-prep/scholarship",
    grades: "Classes 4 to 10",
    coverage: "Merit Assessments & Full-Length Mock Tests",
    desc: "Comprehensive scholarship test preparation featuring merit assessment coaching, aptitude training and full-length timed mock tests.",
    badge: "Scholarships",
  },
];

const faqs = [
  {
    q: "Is exam preparation integrated with regular tutoring?",
    a: "Yes. Board and school exam practice is woven directly into regular live sessions, with dedicated test modules and revision batches added ahead of term exams.",
  },
  {
    q: "When should a student start preparing for Olympiads?",
    a: "We recommend starting 3 to 6 months before the exam cycle to build strong foundational problem-solving habits without academic stress.",
  },
  {
    q: "Do you provide mock tests with answer keys?",
    a: "Yes. Students receive chapter-wise evaluation tests, timed mock examinations and detailed answer explanations to understand marking criteria.",
  },
  {
    q: "How do we get started?",
    a: "Book a free diagnostic assessment. Our academic team evaluates your child's level and schedules a complimentary trial class.",
  },
];

export default function InExamPrepHubPage() {
  return (
    <div className="xp xp-us-hub">
      <section className="hub-hero">
        <div className="wrap hub-hero-in">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/in">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Exam Prep</span>
          </nav>
          <div className="pill-tag">
            <span className="pill-dot"></span>
            CBSE &amp; ICSE Exam Coaching
          </div>
          <h1>
            Exam Preparation for <span className="hl">Classes 2 to 10</span>
          </h1>
          <p className="lead">
            Targeted coaching for periodic school exams, Olympiads, entrance tests, competitive foundations and scholarship assessments in India.
          </p>
          <div className="hero-cta">
            <Link href="/in/free-assessment" className="btn btn-primary">
              Book Free Assessment
            </Link>
            <Link href="/in/pricing" className="btn btn-secondary">
              View Plans
            </Link>
          </div>
        </div>
      </section>

      <section className="section hub-exams">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-tag">Available Programmes</span>
            <h2>Select Your Exam Pathway</h2>
            <p>Every programme includes live interactive classes, chapter worksheets, diagnostic tests and timed mocks.</p>
          </div>
          <div className="exam-grid">
            {exams.map((exam) => (
              <div key={exam.name} className="exam-card">
                <span className="ec-badge">{exam.badge}</span>
                <h3>{exam.name}</h3>
                <div className="ec-meta">
                  <span>{exam.grades}</span>
                  <span>{exam.coverage}</span>
                </div>
                <p className="ec-desc">{exam.desc}</p>
                <Link href={exam.slug} className="ec-link">
                  Learn More &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section hub-faq">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-tag">Common Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <details key={idx} className="faq-item">
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ExamPrepInteractions />
    </div>
  );
}
