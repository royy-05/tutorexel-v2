import type { Metadata } from "next";
import { buildMetadata } from "@/utils/seo";
import RegionalMockTestView, { type RegionalMockTestConfig } from "@/components/mock-test/RegionalMockTestView";
import { createBreadcrumbSchema, createFaqSchema } from "@/utils/schema";
import "@/app/(au)/mock-test/naplan/mock-test.css";

export const metadata: Metadata = buildMetadata({
  title: "Free STAAR Mock Tests | Grades 3 to 8 Texas | TutorExel",
  description: "Practice free online STAAR mock tests for Texas students in Grades 3 to 8 across math and Reading Language Arts. Unlock full mock tests with a free account.",
  path: "/mock-test/staar",
  region: "us",
});

const CONFIG: RegionalMockTestConfig = {
  region: "us",
  examName: "STAAR",
  pillText: "Grades 3 to 8",
  h1Prefix: "Free ",
  h1Highlight: "STAAR Mock Tests",
  h1Suffix: " for Grades 3 to 8",
  lead: "Practice TEKS-aligned math and Reading Language Arts online, built for the question types Texas students see on test day. Sign up free with no credit card needed.",
  examPrepHref: "/us/exam-prep/staar",
  examPrepLabel: "View STAAR Prep",
  freeAssessmentHref: "/us/free-assessment",
  enrollHref: "/us/enroll",
  phoneHref: "https://wa.me/12067977387",
  phoneDisplay: "+1 (206) 797 7387",
  glanceRows: [
    { label: "Cost", value: "Free. Sign up to unlock your mock test access" },
    { label: "Grade levels", value: "Grades 3 to 8 across Texas TEKS standards" },
    { label: "Format", value: "Online, including question types beyond multiple choice" },
    { label: "Subjects", value: "Math, Reading Language Arts, plus Science and Social Studies in some grades" },
  ],
  domainsHeading: "What the STAAR Mock Tests Cover",
  domainsSubheading: "Built on the Texas Essential Knowledge and Skills (TEKS) for Grades 3 to 8.",
  domains: [
    {
      title: "Math",
      badge: "Grades 3 to 8",
      bullets: [
        "TEKS number, operations, algebraic reasoning and geometry",
        "Multi-step word problems and on-screen response formats",
      ],
      note: "Practice solving problems with full working and checking answer reasonableness.",
    },
    {
      title: "Reading Language Arts",
      badge: "Grades 3 to 8",
      bullets: [
        "Reading comprehension across informational and literary texts",
        "Evidence-based responses and written conventions",
      ],
      note: "Build skills in close reading, inference and clear written expression.",
    },
    {
      title: "Science & Social Studies",
      badge: "Applicable grades",
      bullets: [
        "TEKS concept application in Science and Social Studies",
        "Data interpretation and test-style prompt practice",
      ],
      note: "Covered in grades where Texas administers Science and Social Studies STAAR tests.",
    },
  ],
  yearOptions: ["Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8"],
  defaultYear: "Grade 3",
  sourceLabel: "STAAR Free Mock Test",
  modalTitle: "Claim Your Free STAAR Mock Tests",
  modalSubtitle: "Tell us a little about your child to unlock free STAAR mock tests for Grades 3 to 8.",
  thankYouTitle: "You Are All Set!",
  thankYouMessage: "Next, open your free STAAR mock tests using the button below.",
  finalSubtitle: "Start with a free STAAR mock test, then book a free trial class if your child wants live tutor support.",
  faqs: [
    {
      question: "Are the STAAR mock tests really free?",
      answer: "Yes. Submit the short form to unlock free mock tests at no cost with no credit card required.",
    },
    {
      question: "Which grade levels are included?",
      answer: "Grades 3 to 8, covering Texas TEKS standards in math and Reading Language Arts, plus Science and Social Studies in applicable grades.",
    },
    {
      question: "Is the real STAAR test online?",
      answer: "Yes. STAAR is administered online and includes question types beyond multiple choice, so on-screen practice helps students prepare calmly.",
    },
    {
      question: "Do we need to enroll in tutoring to use the mock test?",
      answer: "No. Anyone can take the mock test. If your child needs help closing gaps, you can also book a free diagnostic assessment.",
    },
  ],
};

const jsonLd = [
  createBreadcrumbSchema([
    { name: "Home", url: "https://www.tutorexel.com/us" },
    { name: "Mock Test", url: "https://www.tutorexel.com/mock-test" },
    { name: "STAAR Free Mock Tests", url: "https://www.tutorexel.com/us/mock-test/staar" },
  ]),
  createFaqSchema(CONFIG.faqs),
];

export default function UsStaarMockTestPage() {
  return (
    <>
      {jsonLd.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <RegionalMockTestView config={CONFIG} />
    </>
  );
}
