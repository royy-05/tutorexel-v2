import { LEGAL_REFUND_COPY } from "@/data/copy/legal-refund";
import { IN_LEGAL_REFUND_COPY } from "@/data/copy/in-legal";
import LegalPageView from "./LegalPageView";
import type { RegionCode } from "@/data/regions";

export default function RefundView({ region }: { region: RegionCode }) {
  const copy = region === "in" ? IN_LEGAL_REFUND_COPY : LEGAL_REFUND_COPY;
  return (
    <LegalPageView
      copy={copy}
      region={region}
      pageType="refund"
      pagePath="/refund"
      breadcrumbTitle="Refund & Cancellation Policy"
    />
  );
}
