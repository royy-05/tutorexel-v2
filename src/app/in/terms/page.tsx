import { buildMetadata } from "@/utils/seo";
import TermsView from "@/components/legal/TermsView";

export const metadata = buildMetadata({
  path: "/terms",
  region: "in",
});

export default function InTermsPage() {
  return <TermsView region="in" />;
}
