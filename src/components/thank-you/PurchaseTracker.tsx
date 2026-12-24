"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { type RegionCode } from "@/data/regions";
import { trackPurchaseOnce } from "@/lib/track";

interface StoredPendingOrder {
  receiptId?: string;
  value?: number;
  currency?: string;
}

/**
 * Fires GTM/GA4 purchase exactly once when redirected from a real confirmed
 * payment (e.g. Razorpay callback with status=paid and payment_id), reading
 * value/currency from query params or stored enrolment checkout metadata.
 */
export default function PurchaseTracker({ region }: { region: RegionCode }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (region === "in") return;

    const paymentId =
      searchParams.get("razorpay_payment_id") ||
      searchParams.get("payment_id") ||
      "";
    const status =
      searchParams.get("razorpay_payment_link_status") ||
      searchParams.get("status") ||
      "";
    const referenceId =
      searchParams.get("razorpay_payment_link_reference_id") ||
      searchParams.get("order_id") ||
      searchParams.get("receiptId") ||
      "";

    const isPaid = Boolean(paymentId) && (!status || status.toLowerCase() === "paid");
    if (!isPaid) return;

    let value: number | undefined;
    let currency: string | undefined;

    const paramAmount = Number(searchParams.get("value") || searchParams.get("amount") || "");
    if (Number.isFinite(paramAmount) && paramAmount > 0) {
      value = paramAmount;
    }
    const paramCurrency = searchParams.get("currency");
    if (paramCurrency) {
      currency = paramCurrency;
    }

    try {
      const storedRaw =
        (referenceId && window.sessionStorage.getItem(`te_pending_order_${referenceId}`)) ||
        window.sessionStorage.getItem("te_pending_order");
      if (storedRaw) {
        const parsed = JSON.parse(storedRaw) as StoredPendingOrder;
        if (value == null && typeof parsed.value === "number" && Number.isFinite(parsed.value)) {
          value = parsed.value;
        }
        if (!currency && parsed.currency) {
          currency = parsed.currency;
        }
      }
    } catch {
      // Ignore malformed or unavailable sessionStorage
    }

    trackPurchaseOnce({
      transactionId: paymentId,
      value,
      currency,
      region,
    });
  }, [region, searchParams]);

  return null;
}
