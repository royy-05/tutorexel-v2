"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import RegionLink from "@/components/shared/RegionLink";
import { REGIONS_CONFIG } from "@/data/regions";
import { getCurrentRegion, getRegionalHref } from "@/utils/regionalLinks";
import { trackLead } from "@/lib/track";
import "./MobileBottomBar.css";

export default function MobileBottomBar() {
  const pathname = usePathname() || "";
  const currentRegion = getCurrentRegion(pathname);
  const [pageTitle, setPageTitle] = useState("");

  useEffect(() => {
    setPageTitle(typeof document !== "undefined" ? document.title : "");
  }, [pathname]);

  if (currentRegion === "in") {
    return null;
  }

  const config = REGIONS_CONFIG[currentRegion] || REGIONS_CONFIG.au;
  const freeAssessmentHref = getRegionalHref("/free-assessment", currentRegion);
  const isOnFreeAssessment =
    pathname === freeAssessmentHref || pathname.endsWith("/free-assessment");

  const rawBase =
    config.phoneHref ||
    (config.phone ? `https://wa.me/${config.phone.replace(/[^0-9]/g, "")}` : "https://wa.me/61469833028");
  const separator = rawBase.includes("?") ? "&" : "?";
  const waText = encodeURIComponent(
    `Hi, I'm interested in tutoring. Page: ${pageTitle || "TutorExel"}`
  );
  const whatsappUrl = `${rawBase}${separator}text=${waText}`;

  return (
    <div className="mobile-bottom-bar" role="region" aria-label="Quick actions">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-bottom-bar__btn mobile-bottom-bar__btn--whatsapp"
        onClick={() => trackLead("whatsapp", { region: currentRegion })}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 13.81c-.25.71-1.49 1.37-2.05 1.41-.56.04-1.08.28-3.56-.74-2.98-1.23-4.84-4.27-4.98-4.47-.15-.2-1.19-1.58-1.19-3.02s.75-2.14 1.02-2.44c.27-.3.59-.37.78-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.57.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.78 1.28 1.67 2.07 1.14 1.02 2.11 1.33 2.41 1.48.3.15.47.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.12.08.71-.17 1.42z" />
        </svg>
        <span>WhatsApp</span>
      </a>

      {!isOnFreeAssessment && (
        <RegionLink
          href="/free-assessment"
          region={currentRegion}
          className="mobile-bottom-bar__btn mobile-bottom-bar__btn--assessment"
        >
          <span>Free Assessment</span>
        </RegionLink>
      )}
    </div>
  );
}
