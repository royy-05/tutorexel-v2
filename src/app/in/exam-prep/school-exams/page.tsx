import { buildMetadata } from "@/utils/seo";
import InExamPrepDetailView from "@/components/exam-prep/InExamPrepDetailView";
import { IN_EXAM_PREP_DATA } from "@/data/copy/in-exam-prep";

export const metadata = buildMetadata({
  path: "/exam-prep/school-exams",
  region: "in",
});

export default function SchoolExamsPrepPage() {
  const data = IN_EXAM_PREP_DATA["school-exams"];
  return <InExamPrepDetailView data={data} />;
}
