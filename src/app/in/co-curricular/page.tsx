import { buildMetadata } from "@/utils/seo";
import CoCurricularView from "@/components/co-curricular/CoCurricularView";

export const metadata = buildMetadata({
  path: "/co-curricular",
  region: "in",
});

export default function CoCurricularPage() {
  return <CoCurricularView region="in" />;
}
