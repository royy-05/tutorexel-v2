import { LEGAL_PRIVACY_COPY } from "@/data/copy/legal-privacy";
import { IN_LEGAL_PRIVACY_COPY } from "@/data/copy/in-legal";
import LegalPageView from "./LegalPageView";
import type { RegionCode } from "@/data/regions";

export default function PrivacyView({ region }: { region: RegionCode }) {
  const copy = region === "in" ? IN_LEGAL_PRIVACY_COPY : LEGAL_PRIVACY_COPY;
  return (
    <LegalPageView
      copy={copy}
      region={region}
      pageType="privacy"
      pagePath="/privacy"
      breadcrumbTitle="Privacy Policy"
    />
  );
}
