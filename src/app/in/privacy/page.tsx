import { buildMetadata } from "@/utils/seo";
import PrivacyView from "@/components/legal/PrivacyView";

export const metadata = buildMetadata({
  path: "/privacy",
  region: "in",
});

export default function InPrivacyPage() {
  return <PrivacyView region="in" />;
}
