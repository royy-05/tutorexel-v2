import RegionLink from "@/components/shared/RegionLink";
import { getRegionalPricing } from "@/data/pricing";
import { type RegionCode } from "@/data/regions";
import { TUTOREXEL_FACTS } from "@/data/facts";
import "./PriceStrip.css";

const CURRENCY_PREFIX_BY_CODE: Record<string, string> = {
  AUD: "A$",
  USD: "$",
  CAD: "C$",
  NZD: "NZ$",
};

export interface PriceStripProps {
  region: RegionCode;
}

export default function PriceStrip({ region }: PriceStripProps) {
  if (process.env.NEXT_PUBLIC_PRICE_STRIP !== "true" || region === "in") {
    return null;
  }

  const pricing = getRegionalPricing(region);
  const prefix = CURRENCY_PREFIX_BY_CODE[pricing.currency] || pricing.currencySymbol;
  const lessonsCount = pricing.tutoring.classes ?? TUTOREXEL_FACTS.lessonsPerMonth;

  return (
    <section className="price-strip" aria-label="Monthly tuition pricing">
      <div className="container">
        <div className="price-strip__card">
          <div className="price-strip__copy">
            <p className="price-strip__eyebrow">Simple Monthly Tuition</p>
            <p className="price-strip__headline">
              <span className="price-strip__amount">
                {prefix}
                {pricing.tutoring.amount}
              </span>{" "}
              per subject per month, {lessonsCount} live {TUTOREXEL_FACTS.lessonDurationLabel} lessons
            </p>
            <p className="price-strip__sub">
              {pricing.tutoring.name} ({region === "us" || region === "ca" ? pricing.tutoring.subtitleUS : pricing.tutoring.subtitleAU})
            </p>
          </div>
          <div className="price-strip__actions">
            <RegionLink
              href="/free-assessment"
              region={region}
              className="price-strip__btn price-strip__btn--primary"
            >
              Free Assessment
            </RegionLink>
            <RegionLink
              href="/free-trial"
              region={region}
              className="price-strip__btn price-strip__btn--secondary"
            >
              Free Trial
            </RegionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
