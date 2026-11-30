import { LEGAL_TERMS_COPY } from "@/data/copy/legal-terms";
import { IN_LEGAL_TERMS_COPY } from "@/data/copy/in-legal";
import LegalPageView from "./LegalPageView";
import type { RegionCode } from "@/data/regions";

export default function TermsView({ region }: { region: RegionCode }) {
  const copy = region === "in" ? IN_LEGAL_TERMS_COPY : LEGAL_TERMS_COPY;
  return (
    <LegalPageView
      copy={copy}
      region={region}
      pageType="terms"
      pagePath="/terms"
      breadcrumbTitle="Terms & Conditions"
    />
  );
}
