/**
 * First-touch attribution capture (30-day first-party cookie) + submit-time context.
 */

import { getCurrentRegion } from "@/utils/regionalLinks";

const ATTRIBUTION_COOKIE = "te_first_touch";
const COOKIE_MAX_AGE_SECONDS = 30 * 24 * 60 * 60; // 30 days

export interface AttributionData {
  page_url: string;
  region: string;
  first_landing_page: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  gclid: string;
  device: "mobile" | "tablet" | "desktop";
}

interface FirstTouchCookiePayload {
  first_landing_page?: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  gclid?: string;
}

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${name}=`;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

function writeCookie(name: string, value: string): void {
  if (typeof document === "undefined") return;
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${COOKIE_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;
}

function readFirstTouchCookie(): FirstTouchCookiePayload | null {
  try {
    const raw = readCookie(ATTRIBUTION_COOKIE);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FirstTouchCookiePayload;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Stores first-touch attribution in a 30-day first-party cookie on first visit.
 * Never overwrites first-touch values on later page views.
 */
export function captureFirstTouchAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    const existing = readFirstTouchCookie();
    if (existing && existing.first_landing_page) {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const payload: FirstTouchCookiePayload = {
      first_landing_page: window.location.pathname || "/",
      referrer: document.referrer || "",
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
      gclid: params.get("gclid") || "",
    };

    writeCookie(ATTRIBUTION_COOKIE, JSON.stringify(payload));
  } catch {
    // Cookie storage unavailable
  }
}

export function detectDevice(): "mobile" | "tablet" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  const width = window.innerWidth || 0;
  const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";

  if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (width >= 768 && width <= 1024)) {
    return "tablet";
  }
  if (/Mobi|Android|iPhone|iPod/i.test(ua) || (width > 0 && width < 768)) {
    return "mobile";
  }
  return "desktop";
}

export function getAttributionForSubmit(region?: string): AttributionData {
  if (typeof window === "undefined") {
    return {
      page_url: "",
      region: region || "au",
      first_landing_page: "",
      referrer: "",
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      gclid: "",
      device: "desktop",
    };
  }

  captureFirstTouchAttribution();
  const cookieData = readFirstTouchCookie();
  const params = new URLSearchParams(window.location.search);
  const resolvedRegion = (region || getCurrentRegion(window.location.pathname)).toLowerCase();

  return {
    page_url: window.location.href,
    region: resolvedRegion,
    first_landing_page: cookieData?.first_landing_page || window.location.pathname || "/",
    referrer: cookieData?.referrer ?? (document.referrer || ""),
    utm_source: cookieData?.utm_source || params.get("utm_source") || "",
    utm_medium: cookieData?.utm_medium || params.get("utm_medium") || "",
    utm_campaign: cookieData?.utm_campaign || params.get("utm_campaign") || "",
    gclid: cookieData?.gclid || params.get("gclid") || "",
    device: detectDevice(),
  };
}
