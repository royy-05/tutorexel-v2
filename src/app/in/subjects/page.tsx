import { buildMetadata } from "@/utils/seo";
import SubjectsView from "@/components/subjects/SubjectsView";

export const metadata = buildMetadata({
  path: "/subjects",
  region: "in",
});

export default function SubjectsPage() {
  return <SubjectsView region="in" />;
}
