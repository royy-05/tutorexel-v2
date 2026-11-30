import { buildMetadata } from "@/utils/seo";
import InExamPrepDetailView from "@/components/exam-prep/InExamPrepDetailView";
import { IN_EXAM_PREP_DATA } from "@/data/copy/in-exam-prep";

export const metadata = buildMetadata({
  path: "/exam-prep/scholarship",
  region: "in",
});

export default function ScholarshipPrepPage() {
  const data = IN_EXAM_PREP_DATA["scholarship"];
  return <InExamPrepDetailView data={data} />;
}
