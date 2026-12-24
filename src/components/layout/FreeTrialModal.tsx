"use client";

import { useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { getCurrentRegion } from "@/utils/regionalLinks";
import { CALENDLY_URL } from "@/utils/externalLinks";
import IndiaFreeTrialForm from "@/components/free-trial/IndiaFreeTrialForm";
import { trackLead } from "@/lib/track";
import "./FreeTrialModal.css";

interface FreeTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FreeTrialModal({ isOpen, onClose }: FreeTrialModalProps) {
  const pathname = usePathname() || "";
  const currentRegion = getCurrentRegion(pathname);
  const isIndia = currentRegion === "in";
  const calendlyUrl = isIndia
    ? process.env.NEXT_PUBLIC_IN_CALENDLY_URL
    : CALENDLY_URL;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  useEffect(() => {
    if (!isOpen || isIndia) return;
    const handleMessage = (event: MessageEvent) => {
      if (event.origin && !event.origin.includes("calendly.com")) return;
      const payload = event.data as { event?: string } | null;
      if (payload && typeof payload === "object" && payload.event === "calendly.event_scheduled") {
        trackLead("trial_booking", { region: currentRegion });
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [isOpen, isIndia, currentRegion]);

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        {isIndia && !calendlyUrl ? (
          <div style={{ position: "relative", width: "100%", maxHeight: "90vh", overflowY: "auto", padding: "16px" }}>
            <button
              onClick={onClose}
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                background: "transparent",
                border: "none",
                fontSize: "20px",
                cursor: "pointer",
                color: "#6b7280",
                zIndex: 10,
              }}
              aria-label="Close"
            >
              &times;
            </button>
            <IndiaFreeTrialForm onSuccess={onClose} />
          </div>
        ) : (
          <iframe
            loading="lazy"
            src={calendlyUrl || CALENDLY_URL}
            width="100%"
            height="100%"
            style={{
              width: "100%",
              height: "100%",
              border: "none",
            }}
            title="Claim Your FREE Trial Class"
          />
        )}
      </div>
    </div>
  );
}
