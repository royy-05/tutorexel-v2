"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import RegionLink from "@/components/shared/RegionLink";
import CTA from "@/components/home/CTA";
import JsonLd from "@/components/seo/JsonLd";
import { createFaqSchema } from "@/utils/schema";
import CountryTabs, { getCountries, type Country } from "@/components/shared/CountryTabs";
import { REGIONS_CONFIG, type RegionCode } from "@/data/regions";
import { PRICING_DATA, getRegionalPricing, US_PRICING_DATA, AU_PRICING_DATA, NZ_PRICING_DATA, CA_PRICING_DATA, IN_PRICING_DATA } from "@/data/pricing";
import { AU_PRICING_COPY } from "@/data/copy/au-pricing";
import { US_PRICING_COPY } from "@/data/copy/us-pricing";
import { CA_PRICING_COPY } from "@/data/copy/ca-pricing";
import { NZ_PRICING_COPY } from "@/data/copy/nz-pricing";
import "@/app/pricing/pricing.css";

type PricingPlan = {
  id: string;
  name: string;
  subtitle: string;
  badge?: string;
  currency: string;
  amount: string;
  originalAmount?: string;
  discountBadge?: string;
  period: string;
  popular: boolean;
  borderColor: string;
  features: string[];
  buttonText?: string;
};

const usPricingPlans: PricingPlan[] = [
  {
    id: "live-online-coaching",
    name: US_PRICING_DATA.tutoring.name,
    subtitle: US_PRICING_DATA.tutoring.subtitleUS,
    currency: "$",
    amount: US_PRICING_DATA.tutoring.amount,
    period: "per month, per subject",
    popular: true,
    borderColor: "orange",
    features: US_PRICING_COPY.plansSection.plans[0].features,
  },
  {
    id: "co-curricular",
    name: US_PRICING_DATA.music.name,
    subtitle: US_PRICING_DATA.music.subtitle,
    currency: "$",
    amount: US_PRICING_DATA.music.amount,
    period: "per month (4 lessons)",
    popular: false,
    borderColor: "dark",
    features: US_PRICING_COPY.plansSection.plans[1].features,
  },
  {
    id: "premium-plan",
    name: US_PRICING_DATA.premium.name,
    subtitle: US_PRICING_DATA.premium.subtitle,
    currency: "$",
    amount: US_PRICING_DATA.premium.amount,
    originalAmount: US_PRICING_DATA.premium.originalAmount,
    discountBadge: US_PRICING_DATA.premium.discountBadgeTitleCase,
    period: "per month",
    popular: false,
    borderColor: "dark",
    features: US_PRICING_COPY.plansSection.plans[2].features,
  },
];

const inPricingPlans: PricingPlan[] = [
  {
    id: "live-online-coaching",
    name: "Group Classes",
    subtitle: "Any 1 subject",
    currency: "₹",
    amount: "5,600",
    period: "per month (8 classes)",
    popular: true,
    borderColor: "orange",
    features: [
      "Small-group instruction (4 to 6 students)",
      "8 live classes per month (1 subject)",
      "60-minute interactive sessions",
      "CBSE & ICSE curriculum aligned",
      "Diagnostic assessment & learning gap feedback",
      "Regular progress tests & parent updates",
      "Live doubt solving during class",
      "Guided chapter practice & revision",
    ],
    buttonText: "Enrol in Group Class",
  },
  {
    id: "one-to-one",
    name: "One-to-One Classes",
    subtitle: "Any subject",
    currency: "₹",
    amount: "1,500",
    period: "per class",
    popular: false,
    borderColor: "dark",
    features: [
      "Personalised 1:1 instruction",
      "Flexible per-class booking",
      "60-minute dedicated sessions",
      "CBSE & ICSE curriculum aligned",
      "Customised pacing & individual attention",
      "Diagnostic assessment & progress tracking",
      "Live doubt solving during class",
      "Guided chapter practice & revision",
    ],
    buttonText: "Book 1:1 Class",
  },
  {
    id: "premium-plan",
    name: "Premium Plan (Group)",
    subtitle: "Maths + English + Science",
    currency: "₹",
    amount: "15,120",
    originalAmount: "16,800",
    discountBadge: "Save 10% (Save ₹1,680)",
    period: "per month (24 classes)",
    popular: false,
    borderColor: "dark",
    features: [
      "All 3 subjects: Maths, English & Science",
      "24 live classes per month (8 per subject)",
      "Small-group instruction (4 to 6 students)",
      "60-minute interactive sessions",
      "CBSE & ICSE board-aligned learning",
      "10% package discount (save ₹1,680/month)",
      "Diagnostic assessments across subjects",
      "Regular progress updates & test tracking",
    ],
    buttonText: "Enrol in Premium Plan",
  },
];


const pricingPlans: PricingPlan[] = [
  {
    id: "live-online-coaching",
    name: AU_PRICING_DATA.tutoring.name,
    subtitle: "Mathematics, English, Science",
    currency: "$",
    amount: AU_PRICING_DATA.tutoring.amount,
    period: "month per subject",
    popular: true,
    borderColor: "orange",
    features: [
      "1 hour personalized sessions",
      "4 sessions per month per subject",
      "1:1 personalised tutoring available",
      "Group sessions available (up to 4 students)",
      "Weekly practice worksheets",
      "Free assessment & report",
      "Regular progress tests",
      "Flexible scheduling",
      "Recorded session access",
      "WhatsApp support",
    ],
  },
  {
    id: "co-curricular",
    name: AU_PRICING_DATA.music.name,
    subtitle: "Piano & Guitar",
    currency: "$",
    amount: AU_PRICING_DATA.music.amount,
    period: "month (4 classes)",
    popular: false,
    borderColor: "dark",
    features: [
      "Piano lessons",
      "Guitar lessons",
      "One-on-one instruction",
      "Flexible scheduling",
      "Recorded session access",
      "WhatsApp support",
      "All skill levels welcome",
      "Personalized curriculum",
    ],
  },
  {
    id: "premium-plan",
    name: AU_PRICING_DATA.premium.name,
    subtitle: AU_PRICING_DATA.premium.subtitle,
    currency: "$",
    amount: AU_PRICING_DATA.premium.amount,
    originalAmount: AU_PRICING_DATA.premium.originalAmount,
    discountBadge: AU_PRICING_DATA.premium.discountBadgeTitleCase,
    period: "month",
    popular: false,
    borderColor: "dark",
    features: [
      "12 live classes per month",
      "3 Subjects: Maths, English & Science",
      "1:1 personalised tutoring available",
      "Group sessions available (up to 4 students)",
      "Recorded session access",
      "Weekly progress reports",
      "WhatsApp support",
    ],
  },
];

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.333 4L6 11.333 2.667 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GreenCheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="9" fill="#4CAF50" />
      <path d="M5.5 9L8 11.5L12.5 6.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 1V13" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path d="M1 7H13" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 7H13" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="12" y1="0" x2="12" y2="24" stroke="#E56031" strokeWidth="0.6" />
      <line x1="0" y1="12" x2="24" y2="12" stroke="#E56031" strokeWidth="0.6" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke="#E56031" strokeWidth="0.6" />
      <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" stroke="#E56031" strokeWidth="0.6" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const inIncludedFeatures = [
  "Diagnostic assessment to understand your child's current level",
  "CBSE and ICSE curriculum-aligned Maths, English and Science",
  "60-minute live online classes in small groups (4 to 6 students) or 1-on-1",
  "Live doubt solving during every session",
  "Regular progress tests and parent updates",
  "Convenient Indian Standard Time (IST) evening and weekend batches",
];

const inFaqItems = [
  {
    question: "How much do Group Classes cost in India?",
    answer:
      "Group Classes are ₹5,600 per month per subject and include 8 live 60-minute classes per month (₹700 per class) in small batches of 4 to 6 students.",
  },
  {
    question: "How does One-to-One Class pricing work?",
    answer:
      "One-to-One Classes are ₹1,500 per 60-minute class with flexible booking based on your child's subject needs.",
  },
  {
    question: "What is included in the Premium Plan (Group)?",
    answer:
      "The Premium Plan (Group) covers all 3 core subjects (Maths, English and Science) with 24 live classes per month at ₹15,120 per month, saving 10% (₹1,680 off the ₹16,800 regular price).",
  },
  {
    question: "Which boards and classes are covered?",
    answer:
      "Our India programmes support CBSE and ICSE students from Classes 2 to 10 in Maths, English and Science (with Science/EVS in Classes 2 to 5).",
  },
  {
    question: "Can we try a free class or assessment before enrolling?",
    answer:
      "Yes. You can book a free diagnostic assessment or a free trial class online so our teachers can understand your child's learning needs first.",
  },
  {
    question: "Does the listed pricing include taxes?",
    answer:
      "Pricing excludes any taxes unless otherwise specified.",
  },
];

const includedFeatures = [
  "Free diagnostic assessment before you start",
  "Personalised learning plan based on assessment results",
  "Qualified, trained tutor matched to your child",
  "Structured curriculum aligned to national standards",
  "Regular progress updates and parent communication",
  "Make-up sessions if your child misses a class",
  "Cancel with 2 weeks' notice",
];

const faqItems = [
  {
    question: "Is there a minimum commitment?",
    answer:
      "No long-term contracts. You pay monthly in advance and can cancel with 2 weeks' notice.",
  },
  {
    question: "What if my child misses a class?",
    answer:
      "We offer make-up sessions for any missed classes. Simply let us know in advance and we will schedule a replacement session at a time that works for your family.",
  },
  {
    question: "Can I switch between plans?",
    answer:
      "Absolutely. You can upgrade or downgrade your plan at any time. Changes take effect from the next billing cycle. Our team will help you find the right fit for your child's needs.",
  },
  {
    question: "Are there sibling discounts?",
    answer:
      "Yes, we offer a 10% discount for each additional sibling enrolled. Contact our team to set up sibling pricing. The discount applies to all plans.",
  },
  {
    question: "Is the assessment really free?",
    answer:
      "Yes, 100% free with no obligation. The diagnostic assessment helps us understand your child's current level and identify learning gaps. You will receive a detailed report regardless of whether you enrol.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards, as well as direct bank transfers. Payments are processed securely and you will receive a receipt for every transaction.",
  },
];

function PricingUrlParams({
  onPlan,
  onCurrency,
}: {
  onPlan: (plan: string) => void;
  onCurrency: (currency: string) => void;
}) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const planParam = searchParams.get("plan");
    const currencyParam = searchParams.get("currency");
    if (planParam) onPlan(planParam);
    if (currencyParam) onCurrency(currencyParam);
  }, [searchParams, onPlan, onCurrency]);
  return null;
}

function PricingContent({ region }: { region: RegionCode }) {
  const isAu = region === "au";
  const isUs = region === "us";
  const isCa = region === "ca";
  const isNz = region === "nz";
  const isIn = region === "in";

  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [selectedOffering, setSelectedOffering] = useState<string | null>(null);

  const regionCountries = getCountries(region);
  const initialCountry = regionCountries.find((c) => c.code === region) || regionCountries[0];
  const [selectedCountry, setSelectedCountry] = useState<Country>(initialCountry);
  const subOptionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const matched = regionCountries.find((c) => c.code === region);
    if (matched) {
      setSelectedCountry(matched);
    }
  }, [region]);

  const regPricing = getRegionalPricing(region);
  const nzPricing = getRegionalPricing("nz");
  const nzPlansConfig = REGIONS_CONFIG.nz.pricing?.plans;
  const nzPlans: PricingPlan[] = [
    {
      id: NZ_PRICING_COPY.plansSection.plans[0].id,
      name: NZ_PRICING_COPY.plansSection.plans[0].name,
      subtitle: NZ_PRICING_COPY.plansSection.plans[0].subtitle,
      currency: "NZ$",
      amount: nzPricing.tutoring.amount,
      period: NZ_PRICING_COPY.plansSection.plans[0].periodText,
      popular: true,
      borderColor: "orange",
      features: NZ_PRICING_COPY.plansSection.plans[0].features,
    },
    {
      id: NZ_PRICING_COPY.plansSection.plans[1].id,
      name: NZ_PRICING_COPY.plansSection.plans[1].name,
      subtitle: NZ_PRICING_COPY.plansSection.plans[1].subtitle,
      currency: "NZ$",
      amount: nzPricing.music.amount,
      period: NZ_PRICING_COPY.plansSection.plans[1].periodText,
      popular: false,
      borderColor: "dark",
      features: NZ_PRICING_COPY.plansSection.plans[1].features,
    },
    {
      id: NZ_PRICING_COPY.plansSection.plans[2].id,
      name: NZ_PRICING_COPY.plansSection.plans[2].name,
      subtitle: NZ_PRICING_COPY.plansSection.plans[2].subtitle,
      currency: "NZ$",
      amount: nzPricing.premium.amount,
      originalAmount: nzPricing.premium.originalAmount,
      discountBadge: nzPricing.premium.discountBadgeTitleCase,
      period: NZ_PRICING_COPY.plansSection.plans[2].periodText,
      popular: false,
      borderColor: "dark",
      features: NZ_PRICING_COPY.plansSection.plans[2].features,
    },
  ];

  const activePlans = isAu
    ? AU_PRICING_COPY.plans
    : isUs
    ? usPricingPlans
    : isNz
    ? nzPlans
    : isIn
    ? inPricingPlans
    : pricingPlans;

  const activeIncludedFeatures = isAu
    ? AU_PRICING_COPY.included.features
    : isUs
    ? US_PRICING_COPY.included.features
    : isCa
    ? CA_PRICING_COPY.included.features
    : isNz
    ? NZ_PRICING_COPY.included.features
    : isIn
    ? inIncludedFeatures
    : includedFeatures;

  const activeIncludedTitle = isAu
    ? AU_PRICING_COPY.included.h2
    : isUs
    ? US_PRICING_COPY.included.title
    : isCa
    ? CA_PRICING_COPY.included.title
    : isNz
    ? NZ_PRICING_COPY.included.title
    : "Every TutorExel Student Gets";

  const activeFaqTitle = isAu
    ? AU_PRICING_COPY.faq.h2
    : isUs
    ? US_PRICING_COPY.faq.title
    : isNz
    ? NZ_PRICING_COPY.faq.title
    : "Frequently Asked Questions";

  const activeFaqItems = isAu
    ? AU_PRICING_COPY.faq.items
    : isUs
    ? US_PRICING_COPY.faq.items
    : isCa
    ? CA_PRICING_COPY.faqs
    : isNz
    ? NZ_PRICING_COPY.faq.items
    : isIn
    ? inFaqItems
    : faqItems;

  const handlePlanParam = (planParam: string) => {
    if (activePlans.some((p) => p.id === planParam)) {
      setSelectedOffering(planParam);
      setTimeout(() => {
        subOptionsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  };

  const handleCurrencyParam = (currencyParam: string) => {
    const matchedCountry = regionCountries.find((c) => c.currency === currencyParam);
    if (matchedCountry) {
      setSelectedCountry(matchedCountry);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? -1 : index);
  };

  const handleSelect = (planId: string) => {
    if (selectedOffering === planId) {
      setSelectedOffering(null);
      return;
    }
    setSelectedOffering(planId);
    setTimeout(() => {
      subOptionsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <>
      <Suspense fallback={null}>
        <PricingUrlParams onPlan={handlePlanParam} onCurrency={handleCurrencyParam} />
      </Suspense>
      {!isAu && !isUs && !isCa && !isNz && (
        <div className="pricing-flash" role="region" aria-label="Promotion">
          <div className="container">
            <p className="pricing-flash__text">
              <span className="pricing-flash__pulse" aria-hidden="true"></span>
              Save <strong>10%</strong> on Premium Plan!
            </p>
          </div>
        </div>
      )}

      <section className="pricing-banner">
        <div className="pricing-banner__decoration pricing-banner__decoration--left">
          <Image
            src="/images/about/left-line.webp"
            alt=""
            width={200}
            height={200}
            className="pricing-banner__curve pricing-banner__curve--1"
          />
        </div>
        <div className="pricing-banner__decoration pricing-banner__decoration--right">
          <Image
            src="/images/about/star-design.webp"
            alt=""
            width={200}
            height={200}
            className="pricing-banner__curve pricing-banner__curve--4"
          />
          <Image
            src="/images/about/right-line.webp"
            alt=""
            width={200}
            height={200}
            className="pricing-banner__curve pricing-banner__curve--3"
          />
        </div>

        <div className="container">
          <div className="pricing-banner__content">
            <h1 className="pricing-banner__title">
              {isAu ? (
                <>
                  Tutoring Prices Australia:{" "}
                  <span className="pricing-banner__title-highlight">About A$23 per Hour</span>, No Lock-In
                </>
              ) : isUs ? (
                <>
                  Online Tutoring Prices:{" "}
                  <span className="pricing-banner__title-highlight">$84/Month</span>, About $21 an Hour{" "}
                  <span className="pricing-banner__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={20} height={20} />
                  </span>
                </>
              ) : isCa ? (
                <>
                  Tutoring Prices Canada:{" "}
                  <span className="pricing-banner__title-highlight">About C$23 per Hour</span>, No Lock-In
                </>
              ) : isNz ? (
                <>
                  Online Tutoring Prices NZ:{" "}
                  <span className="pricing-banner__title-highlight">NZ$100/Month</span>, 4 Live Lessons{" "}
                  <span className="pricing-banner__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={20} height={20} />
                  </span>
                </>
              ) : isIn ? (
                <>
                  Clear, Fair{" "}
                  <span className="pricing-banner__title-highlight">Pricing</span>{" "}
                  for Indian Families
                </>
              ) : (
                <>
                  Clear, Affordable{" "}
                  <span className="pricing-banner__title-highlight">Pricing</span>{" "}
                  for Every Family
                </>
              )}
            </h1>
            <p className="pricing-banner__subtitle">
              {isAu
                ? AU_PRICING_COPY.hero.subtitle
                : isUs
                ? US_PRICING_COPY.hero.subtitle
                : isCa
                ? CA_PRICING_COPY.hero.subtitle
                : isNz
                ? NZ_PRICING_COPY.hero.subtitle
                : isIn
                ? "Transparent INR pricing for Classes 2 to 10 across CBSE and ICSE. Choose Group Classes, One-to-One Classes, or our 3-subject Premium Plan."
                : "No contracts. No hidden fees. Cancel with 2 weeks' notice."}
            </p>
          </div>
        </div>
      </section>

      <section className="pricing section">
        <div className="container">
          <div className="pricing__country-row">
            <CountryTabs selected={selectedCountry} onChange={setSelectedCountry} />
          </div>

          <div className="pricing__grid">
            {isIn
              ? inPricingPlans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`pricing-card pricing-card--${plan.borderColor}`}
                  >
                    {plan.popular && (
                      <span className="pricing-card__badge">{plan.badge || "Most Popular"}</span>
                    )}

                    <div className="pricing-card__header">
                      <div className="pricing-card__name">{plan.name}</div>
                      <div className="pricing-card__subtitle">{plan.subtitle}</div>
                    </div>

                    <div className="pricing-card__price-wrapper">
                      {plan.originalAmount && (
                        <div className="pricing-card__original-price">
                          <span className="original-price">₹{plan.originalAmount}</span>
                          {plan.discountBadge && (
                            <span className="discount-badge">{plan.discountBadge}</span>
                          )}
                        </div>
                      )}
                      <div className="pricing-card__price">
                        <span className="currency">{plan.currency}</span>
                        <span className="amount">{plan.amount}</span>
                        <span className="period">{plan.period}</span>
                      </div>
                    </div>

                    <div className="pricing-card__features">
                      {plan.features.map((feature) => (
                        <div className="pricing-card__feature" key={feature}>
                          <span className="feature-check">
                            <CheckIcon />
                          </span>
                          {feature}
                        </div>
                      ))}
                    </div>

                    <RegionLink
                      href={
                        plan.id === "premium-plan"
                          ? "/enroll?offering=premium-plan&currency=INR"
                          : plan.id === "one-to-one"
                          ? "/enroll?offering=live-online-coaching&type=one-to-one&currency=INR"
                          : "/enroll?offering=live-online-coaching&type=group&currency=INR"
                      }
                      region={region}
                      className="pricing-card__button"
                    >
                      {plan.buttonText || "Get Started"}
                    </RegionLink>
                  </div>
                ))
              : isCa
              ? CA_PRICING_COPY.plans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`pricing-card pricing-card--${
                      plan.id === "live-online-coaching" ? "orange" : "dark"
                    }`}
                  >
                    {plan.badge && (
                      <span className="pricing-card__badge">{plan.badge}</span>
                    )}

                    <div className="pricing-card__header">
                      <div className="pricing-card__name">{plan.name}</div>
                      <div className="pricing-card__subtitle">{plan.subtitle}</div>
                    </div>

                    <div className="pricing-card__price-wrapper">
                      {plan.originalAmount && (
                        <div className="pricing-card__original-price">
                          <span className="original-price">${plan.originalAmount} CAD</span>
                          {plan.discountBadge && (
                            <span className="discount-badge">{plan.discountBadge}</span>
                          )}
                        </div>
                      )}
                      <div className="pricing-card__price">
                        <span className="currency">$</span>
                        <span className="amount">{plan.amount}</span>
                        <span className="period">{plan.periodText}</span>
                      </div>
                    </div>

                    <div className="pricing-card__features">
                      {plan.features.map((feature) => (
                        <div className="pricing-card__feature" key={feature}>
                          <span className="feature-check">
                            <CheckIcon />
                          </span>
                          {feature}
                        </div>
                      ))}
                    </div>

                    <RegionLink
                      href="/enroll"
                      region={region}
                      className="pricing-card__button"
                    >
                      {plan.buttonText}
                    </RegionLink>
                  </div>
                ))
              : activePlans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`pricing-card pricing-card--${plan.borderColor} ${
                      selectedOffering === plan.id ? "pricing-card--selected" : ""
                    }`}
                  >
                    {plan.popular && (
                      <span className="pricing-card__badge">{plan.badge || "Most Popular"}</span>
                    )}

                    <div className="pricing-card__header">
                      <div className="pricing-card__name">{plan.name}</div>
                      <div className="pricing-card__subtitle">{plan.subtitle}</div>
                    </div>

                    <div className="pricing-card__price-wrapper">
                      {plan.originalAmount && (
                        <div className="pricing-card__original-price">
                          <span className="original-price">{plan.currency}{plan.originalAmount}</span>
                          <span className="discount-badge">{plan.discountBadge || PRICING_DATA.premium.discountBadgeTitleCase}</span>
                        </div>
                      )}
                      <div className="pricing-card__price">
                        <span className="currency">{plan.currency}</span>
                        <span className="amount">{plan.amount}</span>
                        <span className="period">{isAu ? `AUD ${plan.period}` : isUs ? `USD ${plan.period}` : isNz ? `NZD ${plan.period}` : `${selectedCountry.currency}/${plan.period}`}</span>
                      </div>
                    </div>

                    <div className="pricing-card__features">
                      {plan.features.map((feature) => (
                        <div className="pricing-card__feature" key={feature}>
                          <span className="feature-check">
                            <CheckIcon />
                          </span>
                          {feature}
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => handleSelect(plan.id)}
                      className={`pricing-card__button ${
                        selectedOffering === plan.id ? "pricing-card__button--selected" : ""
                      }`}
                    >
                      {selectedOffering === plan.id ? "Selected" : (plan.buttonText || "Get Started")}
                    </button>
                  </div>
                ))}
          </div>

          {isIn && (
            <p className="pricing__footnote" style={{ textAlign: "center", marginTop: "1.5rem", color: "#6b7280", fontSize: "0.875rem" }}>
              Pricing excludes any taxes unless otherwise specified.
            </p>
          )}

          {!isCa && !isIn && selectedOffering && (
            <div ref={subOptionsRef} className="pricing-suboptions">
              <div className="pricing-suboptions__header">
                <h2 className="pricing-suboptions__title">
                  Choose Your{" "}
                  {selectedOffering === "live-online-coaching"
                    ? "Class Type"
                    : selectedOffering === "co-curricular"
                      ? "Activity"
                      : "Plan"}
                </h2>
                <p className="pricing-suboptions__subtitle">
                  {selectedOffering === "live-online-coaching"
                    ? (isUs
                        ? "Select between personalized one-on-one coaching or affordable group sessions."
                        : "Select between personalised one-on-one coaching or affordable group sessions.")
                    : selectedOffering === "co-curricular"
                      ? "Choose from our music programs: learn Piano, Guitar, or both at a discount."
                      : (isUs
                          ? "Get the complete learning package with Math, English and Science included."
                          : "Get the complete learning package with both Maths and English included.")}
                </p>
              </div>

              {selectedOffering === "live-online-coaching" && (
                <div className="pricing-suboptions__grid">
                  <div className="pricing-subcard pricing-subcard--teal">
                    <h3 className="pricing-subcard__title">1:1 Coaching</h3>
                    <p className="pricing-subcard__desc">
                      {isUs
                        ? "Personalized one-on-one sessions with a dedicated tutor"
                        : "Personalised one-on-one sessions with a dedicated tutor"}
                    </p>
                    <div className="pricing-subcard__prices">
                      <div className="pricing-subcard__price-row">
                        <span className="pricing-subcard__amount">${regPricing.tutoring.amount}</span>
                        <span className="pricing-subcard__detail">{selectedCountry.currency}/month - 1 Subject</span>
                      </div>
                      <div className="pricing-subcard__price-row">
                        <span className="pricing-subcard__amount">${regPricing.twoSubjects.amount}</span>
                        <span className="pricing-subcard__detail">{selectedCountry.currency}/month - 2 Subjects</span>
                      </div>
                      <div className="pricing-subcard__price-row">
                        <span className="pricing-subcard__amount">${regPricing.premium.amount}</span>
                        <span className="pricing-subcard__detail">{selectedCountry.currency}/month - 3 Subjects</span>
                      </div>
                      <p className="pricing-subcard__note">4 sessions per month per subject</p>
                    </div>
                    <RegionLink
                      href={`/enroll?offering=live-online-coaching&type=one-to-one&currency=${selectedCountry.currency}`}
                      region={region}
                      className="pricing-subcard__btn"
                    >
                      Join <ArrowRight />
                    </RegionLink>
                  </div>

                  <div className="pricing-subcard pricing-subcard--orange">
                    <h3 className="pricing-subcard__title">Group Coaching 4:1</h3>
                    <p className="pricing-subcard__desc">
                      Small group sessions with up to 4 students per tutor
                    </p>
                    <div className="pricing-subcard__prices">
                      <div className="pricing-subcard__price-row">
                        <span className="pricing-subcard__amount">$39</span>
                        <span className="pricing-subcard__detail">{selectedCountry.currency}/month - 1 Subject</span>
                      </div>
                      <div className="pricing-subcard__price-row">
                        <span className="pricing-subcard__amount">$69</span>
                        <span className="pricing-subcard__detail">{selectedCountry.currency}/month - 2 Subjects</span>
                      </div>
                      <div className="pricing-subcard__price-row">
                        <span className="pricing-subcard__amount">$99</span>
                        <span className="pricing-subcard__detail">{selectedCountry.currency}/month - 3 Subjects</span>
                      </div>
                      <p className="pricing-subcard__note">4 sessions per month per subject</p>
                    </div>
                    <RegionLink
                      href={`/enroll?offering=live-online-coaching&type=group&currency=${selectedCountry.currency}`}
                      region={region}
                      className="pricing-subcard__btn"
                    >
                      Join <ArrowRight />
                    </RegionLink>
                  </div>
                </div>
              )}

              {selectedOffering === "co-curricular" && (
                <div className="pricing-suboptions__grid">
                  <div className="pricing-subcard pricing-subcard--teal">
                    <h3 className="pricing-subcard__title">Piano Lessons</h3>
                    <p className="pricing-subcard__desc">
                      One-on-one piano instruction for all skill levels
                    </p>
                    <div className="pricing-subcard__prices">
                      <div className="pricing-subcard__price-row">
                        <span className="pricing-subcard__amount">${regPricing.music.amount}</span>
                        <span className="pricing-subcard__detail">{selectedCountry.currency}/month (4 classes)</span>
                      </div>
                    </div>
                    <RegionLink
                      href={`/enroll?offering=co-curricular&activity=piano&currency=${selectedCountry.currency}`}
                      region={region}
                      className="pricing-subcard__btn"
                    >
                      Join <ArrowRight />
                    </RegionLink>
                  </div>

                  <div className="pricing-subcard pricing-subcard--orange">
                    <h3 className="pricing-subcard__title">Guitar Lessons</h3>
                    <p className="pricing-subcard__desc">
                      One-on-one guitar instruction for all skill levels
                    </p>
                    <div className="pricing-subcard__prices">
                      <div className="pricing-subcard__price-row">
                        <span className="pricing-subcard__amount">${regPricing.music.amount}</span>
                        <span className="pricing-subcard__detail">{selectedCountry.currency}/month (4 classes)</span>
                      </div>
                    </div>
                    <RegionLink
                      href={`/enroll?offering=co-curricular&activity=guitar&currency=${selectedCountry.currency}`}
                      region={region}
                      className="pricing-subcard__btn"
                    >
                      Join <ArrowRight />
                    </RegionLink>
                  </div>

                  <div className="pricing-subcard pricing-subcard--navy">
                    <h3 className="pricing-subcard__title">Piano + Guitar Bundle</h3>
                    <p className="pricing-subcard__desc">
                      Learn both instruments and save with bundle pricing
                    </p>
                    <div className="pricing-subcard__prices">
                      <div className="pricing-subcard__price-row">
                        <span className="pricing-subcard__amount">${regPricing.activityBundle.amount}</span>
                        <span className="pricing-subcard__detail">{selectedCountry.currency}/month - both activities</span>
                      </div>
                    </div>
                    <RegionLink
                      href={`/enroll?offering=co-curricular&activity=both&currency=${selectedCountry.currency}`}
                      region={region}
                      className="pricing-subcard__btn"
                    >
                      Join <ArrowRight />
                    </RegionLink>
                  </div>
                </div>
              )}

              {selectedOffering === "premium-plan" && (
                <div className="pricing-suboptions__grid pricing-suboptions__grid--single">
                  <div className="pricing-subcard pricing-subcard--navy">
                    <h3 className="pricing-subcard__title">Complete Learning Package</h3>
                    <p className="pricing-subcard__desc">
                      {isUs
                        ? "12 live classes per month covering Math, English and Science, with recorded session access, monthly reports, and WhatsApp support."
                        : "12 live classes per month covering Maths, English and Science, with recorded session access, monthly reports, and WhatsApp support."}
                    </p>
                    <div className="pricing-subcard__prices">
                      <div className="pricing-subcard__original-row">
                        <span className="pricing-subcard__original-amount">${regPricing.premium.originalAmount}</span>
                        <span className="pricing-subcard__discount-badge">{regPricing.premium.discountBadgeTitleCase}</span>
                      </div>
                      <div className="pricing-subcard__price-row">
                        <span className="pricing-subcard__amount">${regPricing.premium.amount}</span>
                        <span className="pricing-subcard__detail">{selectedCountry.currency}/month - 3 subjects included</span>
                      </div>
                    </div>
                    <RegionLink
                      href={`/enroll?offering=premium-plan&currency=${selectedCountry.currency}`}
                      region={region}
                      className="pricing-subcard__btn"
                    >
                      Join <ArrowRight />
                    </RegionLink>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="pricing-includes">
        <div className="container">
          <div className="pricing-includes__grid">
            <div className="pricing-includes__image-col">
              <div className="pricing-includes__header">
                <div className="pricing-includes__label">
                  <StarIcon />
                  <span>Everything Included</span>
                </div>
                <h2 className="pricing-includes__title">
                  {activeIncludedTitle}
                </h2>
              </div>
              <Image
                src="/images/pricing/student-tutor.webp"
                alt="Student learning online with TutorExel"
                width={500}
                height={400}
                className="pricing-includes__image"
              />
            </div>

            <div className="pricing-includes__card">
              <ul className="pricing-includes__list">
                {activeIncludedFeatures.map((feature) => (
                  <li key={feature} className="pricing-includes__item">
                    <span className="pricing-includes__item-check">
                      <GreenCheckIcon />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="pricing-faq">
        <div className="container">
          <div className="pricing-faq__header">
            <div className="pricing-faq__label">
              <StarIcon />
              <span>Got Questions?</span>
            </div>
            <h2 className="pricing-faq__title">{activeFaqTitle}</h2>
          </div>

          <div className="pricing-faq__list">
            {activeFaqItems.map((item, index) => (
              <div
                key={index}
                className={`pricing-faq__item ${openFaqIndex === index ? "pricing-faq__item--open" : ""}`}
              >
                <button
                  className="pricing-faq__question"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openFaqIndex === index}
                >
                  <span className="pricing-faq__question-text">{item.question}</span>
                  <span className="pricing-faq__icon">
                    {openFaqIndex === index ? <MinusIcon /> : <PlusIcon />}
                  </span>
                </button>
                {openFaqIndex === index && (
                  <div className="pricing-faq__answer">{item.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {isIn ? (
        <JsonLd data={createFaqSchema(inFaqItems)} />
      ) : (
        !isAu && !isUs && !isCa && !isNz && <JsonLd data={createFaqSchema(faqItems)} />
      )}

      <CTA
        region={region}
        title={
          isAu
            ? AU_PRICING_COPY.cta.h2
            : isUs
            ? US_PRICING_COPY.cta.title
            : isCa
            ? CA_PRICING_COPY.cta.title
            : isNz
            ? NZ_PRICING_COPY.cta.title
            : isIn
            ? "Ready to See Your Child Excel?"
            : undefined
        }
        description={
          isAu
            ? AU_PRICING_COPY.cta.description
            : isUs
            ? US_PRICING_COPY.cta.description
            : isCa
            ? CA_PRICING_COPY.cta.description
            : isNz
            ? NZ_PRICING_COPY.cta.description
            : isIn
            ? "Join Indian families who trust TutorExel for CBSE and ICSE success. Book your free trial class today."
            : undefined
        }
        buttonText={
          isAu
            ? AU_PRICING_COPY.cta.buttonText
            : isUs
            ? US_PRICING_COPY.cta.buttonText
            : isCa
            ? CA_PRICING_COPY.cta.buttonText
            : isNz
            ? NZ_PRICING_COPY.cta.buttonText
            : isIn
            ? "Book a Free Trial"
            : undefined
        }
      />
    </>
  );
}


export default function PricingView({ region }: { region: RegionCode }) {
  return <PricingContent region={region} />;
}
