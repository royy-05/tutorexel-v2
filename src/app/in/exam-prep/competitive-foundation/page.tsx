import { buildMetadata } from "@/utils/seo";
import InExamPrepDetailView from "@/components/exam-prep/InExamPrepDetailView";
import { IN_EXAM_PREP_DATA } from "@/data/copy/in-exam-prep";

export const metadata = buildMetadata({
  path: "/exam-prep/competitive-foundation",
  region: "in",
});

export default function CompetitiveFoundationPrepPage() {
  const data = IN_EXAM_PREP_DATA["competitive-foundation"];
  return <InExamPrepDetailView data={data} />;
}
