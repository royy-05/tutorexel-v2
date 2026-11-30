import { buildMetadata } from "@/utils/seo";
import RefundView from "@/components/legal/RefundView";

export const metadata = buildMetadata({
  path: "/refund",
  region: "in",
});

export default function InRefundPage() {
  return <RefundView region="in" />;
}
