import type { Metadata } from "next";
import { buildMetadata } from "@/utils/seo";
import RegionalMockTestView, { type RegionalMockTestConfig } from "@/components/mock-test/RegionalMockTestView";
import { createBreadcrumbSchema, createFaqSchema } from "@/utils/schema";
import "@/app/(au)/mock-test/naplan/mock-test.css";

export const metadata: Metadata = buildMetadata({
  title: "Free EQAO Mock Tests | Grades 3, 6 & 9 Ontario | TutorExel",
  description: "Practise free online EQAO mock tests for Ontario students in Grades 3, 6 and 9 across reading, writing and math. Unlock online mock tests at no cost today.",
  path: "/mock-test/eqao",
  region: "ca",
});

const CONFIG: RegionalMockTestConfig = {
  region: "ca",
  examName: "EQAO",
  pillText: "Grades 3, 6 and 9",
  h1Prefix: "Free ",
  h1Highlight: "EQAO Mock Tests",
  h1Suffix: " for Grades 3, 6 and 9",
  lead: "Practise Ontario curriculum reading, writing and math in the same online assessment format students see on test day. Free access with no credit card needed.",
  examPrepHref: "/ca/exam-prep/eqao",
  examPrepLabel: "View EQAO Prep",
  freeAssessmentHref: "/ca/free-assessment",
  enrollHref: "/ca/enroll",
  phoneHref: "https://wa.me/12067977387",
  phoneDisplay: "+1 (206) 797 7387",
  glanceRows: [
    { label: "Cost", value: "Free. Sign up to unlock your mock test access" },
    { label: "Grade levels", value: "Grades 3, 6 and 9 (Grade 9 is Math only)" },
    { label: "Format", value: "Online assessment format aligned to Ontario curriculum" },
    { label: "Results scale", value: "Built around Ontario Achievement Levels 1 to 4" },
  ],
  domainsHeading: "What the EQAO Mock Tests Cover",
  domainsSubheading: "Skills drawn from the Ontario curriculum for Grades 3, 6 and 9.",
  domains: [
    {
      title: "Reading",
      badge: "Grades 3 and 6",
      bullets: [
        "Comprehension across fiction, non-fiction and graphic texts",
        "Making inferences and explaining ideas using evidence",
      ],
      note: "Practise reading passages carefully and answering both multiple-choice and open-response prompts.",
    },
    {
      title: "Writing",
      badge: "Grades 3 and 6",
      bullets: [
        "Clear topic development, organisation and conventions",
        "Structured responses matched to Ontario standards",
      ],
      note: "Work through prompt planning and written response structure.",
    },
    {
      title: "Math",
      badge: "Grades 3, 6 and 9",
      bullets: [
        "Number, algebra, spatial sense and problem solving",
        "Grade 9 EQAO math assessment format and practice",
      ],
      note: "Show complete reasoning and check multi-step solutions calmly.",
    },
  ],
  yearOptions: ["Grade 3", "Grade 6", "Grade 9"],
  defaultYear: "Grade 3",
  sourceLabel: "EQAO Free Mock Test",
  modalTitle: "Claim Your Free EQAO Mock Tests",
  modalSubtitle: "Tell us a little about your child to unlock free EQAO mock tests for Grades 3, 6 and 9.",
  thankYouTitle: "You Are All Set!",
  thankYouMessage: "Next, open your free EQAO mock tests using the button below.",
  finalSubtitle: "Start with a free EQAO mock test, then book a free trial class if your child wants live tutor support.",
  faqs: [
    {
      question: "Are the EQAO mock tests really free?",
      answer: "Yes. Submit the short form to unlock free mock tests at no cost with no credit card required.",
    },
    {
      question: "Which grades are available?",
      answer: "Grades 3, 6 and 9. Grades 3 and 6 cover Reading, Writing and Math, while Grade 9 is Math only.",
    },
    {
      question: "Is the real EQAO assessment taken online?",
      answer: "Yes. EQAO assessments are taken online, so practising on screen builds familiarity and confidence.",
    },
    {
      question: "Does EQAO count toward report card marks?",
      answer: "The Grade 9 math assessment may count toward the course mark depending on the school, while Grades 3 and 6 do not count.",
    },
  ],
};

const jsonLd = [
  createBreadcrumbSchema([
    { name: "Home", url: "https://www.tutorexel.com/ca" },
    { name: "Mock Test", url: "https://www.tutorexel.com/mock-test" },
    { name: "EQAO Free Mock Tests", url: "https://www.tutorexel.com/ca/mock-test/eqao" },
  ]),
  createFaqSchema(CONFIG.faqs),
];

export default function CaEqaoMockTestPage() {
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
