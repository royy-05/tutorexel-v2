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
    yearsAttr: "2 3 4 5 6 7 8 9 10",
    full: "Periodic Tests, Half-Yearly, Annual & Chapter Tests",
    desc: "Targeted school exam preparation covering periodic tests, half-yearly exams, annual assessments and chapter tests for CBSE and ICSE students.",
    tags: ["CBSE & ICSE", "Maths", "English", "Science"],
    footer: "Classes 2 to 10",
  },
  {
    name: "Olympiad Preparation",
    slug: "/in/exam-prep/olympiad",
    grades: "Classes 2 to 10",
    yearsAttr: "2 3 4 5 6 7 8 9 10",
    full: "Maths, Science, English, Reasoning & Mocks",
    desc: "Structured Olympiad preparation in Maths, Science, English, logical reasoning and timed mock examinations for Classes 2 to 10.",
    tags: ["Maths", "Science", "English", "Reasoning"],
    footer: "Classes 2 to 10",
  },
  {
    name: "School Entrance Preparation",
    slug: "/in/exam-prep/school-entrance",
    grades: "Classes 5 to 9",
    yearsAttr: "5 6 7 8 9",
    full: "Admission Tests, Maths, English & Reasoning",
    desc: "Focused school entrance and admission test preparation covering Maths, English comprehension and analytical reasoning.",
    tags: ["Maths", "English", "Reasoning"],
    footer: "Classes 5 to 9",
  },
  {
    name: "Competitive Foundation",
    slug: "/in/exam-prep/competitive-foundation",
    grades: "Classes 5 to 10",
    yearsAttr: "5 6 7 8 9 10",
    full: "Higher-Order Maths & Logic for Classes 5 to 10",
    desc: "Competitive foundation programme covering higher-order Mathematics and scientific logic for students in Classes 5 to 10.",
    tags: ["Higher-Order Maths", "Science Logic", "Reasoning"],
    footer: "Classes 5 to 10",
  },
  {
    name: "Scholarship Test Preparation",
    slug: "/in/exam-prep/scholarship",
    grades: "Classes 4 to 10",
    yearsAttr: "4 5 6 7 8 9 10",
    full: "Merit Assessments & Full-Length Mock Tests",
    desc: "Scholarship test preparation featuring merit assessment practice, aptitude training and timed mock tests.",
    tags: ["Merit Assessments", "Mock Tests", "Aptitude"],
    footer: "Classes 4 to 10",
  },
];

const faqs = [
  {
    q: "Is exam preparation integrated with regular tutoring?",
    a: "Yes. Board and school exam practice is part of regular live lessons in Maths, English and Science, with chapter tests and mock assessments included.",
  },
  {
    q: "When should a student start preparing for Olympiads?",
    a: "Starting ahead of your child's exam schedule allows steady practice in conceptual problem-solving and logical reasoning.",
  },
  {
    q: "Do you provide mock tests and progress reports?",
    a: "Yes. Students receive assessments, timed mock tests and parent progress reports covering key topics.",
  },
  {
    q: "How do we get started?",
    a: "Book a free diagnostic assessment or trial class. Our team evaluates your child's level and recommends a structured CBSE or ICSE plan.",
  },
];

export default function InExamPrepHubPage() {
  return (
    <div className="xp xp-exam-hub">
      <section className="hub-hero">
        <svg aria-hidden="true" className="bb-line bb-line--left" fill="none" viewBox="0 0 200 260">
          <path
            d="M-20 60c40-30 70 10 60 60s-40 90 10 110 60-60 80-120 50-40 70-10"
            stroke="#FFD9B8"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
        <svg aria-hidden="true" className="bb-line bb-line--right" fill="none" viewBox="0 0 200 300">
          <path
            d="M10 120c40-40 120-90 150-60s-40 80-30 130 60 60 70 110"
            stroke="#FFD9B8"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
        <div className="wrap hub-hero-in">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/in">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Exam Prep</span>
          </nav>
          <span className="eyebrow">
            <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M9 4h6M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M8 12l2.5 2.5L16 9" />
            </svg>{" "}
            CBSE &amp; ICSE Exam Coaching
          </span>
          <h1 className="hub-title">
            Exam Preparation for <span className="grad">Classes 2 to 10</span>
          </h1>
          <p className="hub-sub">
            Structured coaching for school exams, Olympiads, entrance tests, competitive foundation and scholarship assessments in India.
          </p>
          <div className="hero-pills">
            {exams.map((exam) => (
              <Link key={exam.slug} href={exam.slug}>
                {exam.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="eH" className="sec">
        <div className="wrap">
          <div className="sec-head sec-head--stack">
            <div>
              <h2 id="eH">Select Your Exam Pathway</h2>
              <p className="muted" id="eStatus">
                Choose a class level to see relevant exam preparation options.
              </p>
            </div>
            <div aria-label="Filter by class" className="ychips" role="toolbar">
              <button aria-pressed="true" className="ychip" data-y="all">
                All
              </button>
              {[2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <button key={num} aria-pressed="false" className="ychip" data-y={String(num)}>
                  Class {num}
                </button>
              ))}
            </div>
          </div>

          <div className="exams" id="exams">
            {exams.map((exam) => (
              <Link key={exam.slug} className="exam" data-y={exam.yearsAttr} href={exam.slug}>
                <span className="exam-top">
                  <span className="topic-ic">
                    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path d="M9 4h6M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M8 12l2.5 2.5L16 9" />
                    </svg>
                  </span>
                  <span className="exam-yrs">{exam.grades}</span>
                </span>
                <b className="exam-name">{exam.name}</b>
                <span className="exam-full">{exam.full}</span>
                <span className="exam-who">{exam.desc}</span>
                <span className="exam-tags">
                  {exam.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
                <span className="exam-foot">
                  <span>{exam.footer}</span>
                  <span className="exam-go">
                    Prep plan{" "}
                    <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" viewBox="0 0 24 24" width="16">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="fH" className="sec">
        <div className="wrap faq-wrap">
          <div>
            <h2 id="fH">Exam Preparation FAQs</h2>
            <p className="muted">Have questions on CBSE, ICSE or Olympiad preparation?</p>
            <Link className="btn btn-hi" href="/in/free-assessment">
              Book Free Assessment
            </Link>
          </div>
          <div className="faqs">
            {faqs.map((faq, i) => (
              <details key={i} className="faq" open={i === 0}>
                <summary>
                  {faq.q}
                  <span aria-hidden="true" className="faq-ic"></span>
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <div className="final-img">
              <img
                alt="Indian student preparing for exams online with TutorExel"
                src="/images/cta/lady_image.webp"
                loading="lazy"
              />
            </div>
            <div className="final-txt">
              <h2>Ready to Start Exam Preparation?</h2>
              <p>
                Book a free trial class or diagnostic assessment in Maths, English and Science for Classes 2 to 10.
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
  );
}
