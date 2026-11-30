/**
 * Shared pricing logic for the enrollment flow and calculator.
 * Used by both the enroll page (client) and /api/enroll (server) so the
 * server can re-derive totals instead of trusting client input.
 */

import { getRegionalPricing } from "@/data/pricing";

export type Offering = "live-online-coaching" | "co-curricular" | "premium-plan" | "";
export type ClassType = "one-to-one" | "group" | "";

export interface PricingInput {
  offering: Offering;
  classType?: ClassType;
  subjects?: { Mathematics?: boolean; English?: boolean; Science?: boolean };
  activities?: { piano?: boolean; guitar?: boolean };
  region?: string;
}

export interface PricingResult {
  /** Whole-currency amount (e.g. AUD dollars). null when selection is incomplete. */
  total: number | null;
  /** "/month" or "/session" - append next to the amount in the UI. */
  period: "/month" | "/session" | "";
}

export function computePricing(input: PricingInput, regionCode?: string): PricingResult {
  const region = (regionCode || input.region || "").toLowerCase();
  const pricingData = getRegionalPricing(region);
  const { offering, classType, subjects, activities } = input;

  if (region === "in") {
    if (offering === "premium-plan") {
      return { total: 15120, period: "/month" };
    }
    if (offering === "live-online-coaching") {
      if (!classType) return { total: null, period: "/month" };
      const subjectCount = [subjects?.Mathematics, subjects?.English, subjects?.Science].filter(Boolean).length;
      if (subjectCount === 0) return { total: null, period: "/month" };

      if (classType === "one-to-one") {
        // One-to-One is 1,500 INR per class, no monthly bundle
        return { total: 1500, period: "/session" };
      }

      if (classType === "group") {
        // Group: 1 subject = 5600 INR, 3 subjects = 15120 INR. No 2-subject option for India.
        if (subjectCount === 1) {
          return { total: 5600, period: "/month" };
        }
        if (subjectCount === 3) {
          return { total: 15120, period: "/month" };
        }
        return { total: null, period: "/month" };
      }
      return { total: null, period: "/month" };
    }
    return { total: null, period: "" };
  }

  if (offering === "live-online-coaching") {
    if (!classType) return { total: null, period: "/month" };
    const subjectCount = [subjects?.Mathematics, subjects?.English, subjects?.Science].filter(Boolean).length;
    if (subjectCount === 0) return { total: null, period: "/month" };
    if (classType === "one-to-one") {
      // 1:1 pricing: 1 subject = tutoring amount, 2 subjects = twoSubjects amount, 3 subjects = premium plan
      const price =
        subjectCount === 3
          ? pricingData.premium.amountNumber
          : subjectCount === 2
            ? pricingData.twoSubjects.amountNumber
            : pricingData.tutoring.amountNumber;
      return { total: price, period: "/month" };
    }
    if (classType === "group") {
      // Group pricing: $39/1 subject, $69/2 subjects, $99/3 subjects
      const price = subjectCount === 3 ? 99 : subjectCount === 2 ? 69 : 39;
      return { total: price, period: "/month" };
    }
    return { total: null, period: "/month" };
  }

  if (offering === "co-curricular") {
    const activityCount = [activities?.piano, activities?.guitar].filter(Boolean).length;
    if (activityCount === 0) return { total: null, period: "/session" };
    return {
      total: activityCount === 1 ? pricingData.music.amountNumber : pricingData.activityBundle.amountNumber,
      period: activityCount === 1 ? "/session" : "/month",
    };
  }

  if (offering === "premium-plan") {
    return { total: pricingData.premium.amountNumber, period: "/month" };
  }

  return { total: null, period: "" };
}
