"use client";

import type { RegionCode } from "@/data/regions";

export type LeadMethod =
  | "free_assessment"
  | "mock_test"
  | "contact"
  | "enrol"
  | "whatsapp"
  | "trial_booking";

export interface TrackLeadExtra {
  region?: RegionCode | string;
  page_path?: string;
  year_level?: string;
  yearLevel?: string;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function pushDataLayer(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

/**
 * Push a standardized GA4/GTM generate_lead event on confirmed action.
 * Never touches India (/in) and omits year_level when not applicable.
 */
export function trackLead(method: LeadMethod, extra?: TrackLeadExtra): void {
  const region = (extra?.region || "au").toLowerCase();
  if (region === "in") return;

  const pagePath =
    extra?.page_path ||
    (typeof window !== "undefined" ? window.location.pathname : "");
  const rawYearLevel = (extra?.year_level ?? extra?.yearLevel ?? "").trim();

  const payload: Record<string, unknown> = {
    event: "generate_lead",
    method,
    region,
    page_path: pagePath,
  };

  if (rawYearLevel) {
    payload.year_level = rawYearLevel;
  }

  pushDataLayer(payload);
}

/** Push careers_apply event on confirmed job application submission. */
export function trackCareersApply(region?: RegionCode | string): void {
  if ((region || "").toLowerCase() === "in") return;
  pushDataLayer({ event: "careers_apply" });
}

/**
 * Push ecommerce purchase event exactly once per confirmed payment id,
 * guarded via sessionStorage so page reloads or revisits never refire.
 */
export function trackPurchaseOnce(params: {
  transactionId: string;
  value?: number;
  currency?: string;
  region?: RegionCode | string;
}): void {
  if (typeof window === "undefined") return;
  if ((params.region || "").toLowerCase() === "in") return;

  const txId = params.transactionId.trim();
  if (!txId) return;

  const guardKey = `te_purchase_tracked_${txId}`;
  try {
    if (window.sessionStorage.getItem(guardKey)) return;
    window.sessionStorage.setItem(guardKey, "1");
  } catch {
    // Proceed cleanly if sessionStorage is restricted
  }

  const payload: Record<string, unknown> = {
    event: "purchase",
    transaction_id: txId,
  };
  if (typeof params.value === "number" && Number.isFinite(params.value)) {
    payload.value = params.value;
  }
  if (params.currency) {
    payload.currency = params.currency;
  }

  pushDataLayer(payload);
}
