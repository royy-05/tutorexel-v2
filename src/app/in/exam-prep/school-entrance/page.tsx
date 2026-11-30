import { buildMetadata } from "@/utils/seo";
import InExamPrepDetailView from "@/components/exam-prep/InExamPrepDetailView";
import { IN_EXAM_PREP_DATA } from "@/data/copy/in-exam-prep";

export const metadata = buildMetadata({
  path: "/exam-prep/school-entrance",
  region: "in",
});

export default function SchoolEntrancePrepPage() {
  const data = IN_EXAM_PREP_DATA["school-entrance"];
  return <InExamPrepDetailView data={data} />;
}
