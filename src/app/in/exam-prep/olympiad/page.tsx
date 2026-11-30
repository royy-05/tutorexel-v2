import { buildMetadata } from "@/utils/seo";
import InExamPrepDetailView from "@/components/exam-prep/InExamPrepDetailView";
import { IN_EXAM_PREP_DATA } from "@/data/copy/in-exam-prep";

export const metadata = buildMetadata({
  path: "/exam-prep/olympiad",
  region: "in",
});

export default function OlympiadPrepPage() {
  const data = IN_EXAM_PREP_DATA["olympiad"];
  return <InExamPrepDetailView data={data} />;
}
