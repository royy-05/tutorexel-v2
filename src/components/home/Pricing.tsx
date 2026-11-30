'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import RegionLink from '@/components/shared/RegionLink';
import { getCurrentRegion } from '@/utils/regionalLinks';
import { type RegionCode } from '@/data/regions';
import { AU_HOME_COPY } from '@/data/copy/au-home';
import { CA_HOME_COPY } from '@/data/copy/ca-home';
import { NZ_HOME_COPY } from '@/data/copy/nz-home';
import { US_HOME_COPY } from '@/data/copy/us-home';
import { IN_HOME_COPY } from '@/data/copy/in-home';
import { PRICING_DATA } from '@/data/pricing';
import { COUNTRIES, type Country } from '@/components/shared/CountryTabs';
import './Pricing.css';

interface PricingProps {
  region?: RegionCode;
}

export type PricingPlan = {
  ctaText?: string;
  ctaHref?: string;
  id: string;
  name: string;
  subtitle: string;
  currency: string;
  amount: string;
  originalAmount?: string;
  discountBadge?: string;
  period: string;
  popular: boolean;
  borderColor: string;
  features: string[];
};

export type HomePricingCopy = {
  eyebrow: string;
  title: string;
  line1: string;
  line2: string;
  footnote?: string;
  plans: PricingPlan[];
  countryTabs?: any[];
};

const pricingPlans: PricingPlan[] = [
  {
    id: 'live-online-coaching',
    name: PRICING_DATA.tutoring.name,
    subtitle: 'Mathematics, English, Science',
    currency: '$',
    amount: PRICING_DATA.tutoring.amount,
    period: 'month per subject',
    popular: true,
    borderColor: 'orange',
    features: [
      '1 hour personalized sessions',
      '4 sessions per month per subject',
      '1:1 personalised tutoring available',
      'Group sessions available (max 3 students)',
      'Weekly practice worksheets',
      'Free assessment & report',
      'Regular progress tests',
      'Flexible scheduling',
      'Recorded session access',
      'WhatsApp support',
    ],
  },
  {
    id: 'co-curricular',
    name: PRICING_DATA.music.name,
    subtitle: 'Piano & Guitar',
    currency: '$',
    amount: PRICING_DATA.music.amount,
    period: 'month (4 classes)',
    popular: false,
    borderColor: 'dark',
    features: [
      'Piano lessons',
      'Guitar lessons',
      'One-on-one instruction',
      'Flexible scheduling',
      'Recorded session access',
      'WhatsApp support',
      'All skill levels welcome',
      'Personalized curriculum',
    ],
  },
  {
    id: 'premium-plan',
    name: PRICING_DATA.premium.name,
    subtitle: 'Complete Learning Package\n3 Subjects',
    currency: '$',
    amount: PRICING_DATA.premium.amount,
    originalAmount: PRICING_DATA.premium.originalAmount,
    discountBadge: PRICING_DATA.premium.discountBadge,
    period: 'month',
    popular: false,
    borderColor: 'dark',
    features: [
      '12 live classes per month',
      '3 Subjects - Maths, English & Science',
      '1:1 personalised tutoring available',
      'Group sessions available (max 3 students)',
      'Recorded session access',
      'Weekly progress reports',
      'WhatsApp support',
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

export default function Pricing({ region }: PricingProps = {}) {
  const pathname = usePathname() || '';
  const currentRegion = region || getCurrentRegion(pathname);
  const isAu = currentRegion === 'au';
  const isCa = currentRegion === 'ca';
  const isNz = currentRegion === 'nz';
  const isUs = currentRegion === 'us';
  const isIn = currentRegion === 'in';
  const initialCountry = COUNTRIES.find((c) => c.code === currentRegion) || COUNTRIES[0];
  const [selectedCountry, setSelectedCountry] = useState<Country>(initialCountry);

  useEffect(() => {
    const current = COUNTRIES.find((c) => c.code === currentRegion) || COUNTRIES[0];
    setSelectedCountry(current);
  }, [currentRegion]);

  if (isIn) {
    return (
      <section className="pricing section" id="pricing">
        <div className="pricing__bg"></div>
        <div className="container">
          <div className="section-header section-header--center">
            <p className="section-header__label section-header__label--no-before">
              <Image src="/images/icons/circle_icon.webp" alt="" className="section-header__label-icon" width={20} height={20} />
              {IN_HOME_COPY.pricing.eyebrow}
            </p>
            <h2 className="section-header__title">{IN_HOME_COPY.pricing.title}</h2>
            <div className="pricing__discount-badge">
              <span className="pricing__discount-pulse" aria-hidden="true"></span>
              {IN_HOME_COPY.pricing.line1}
            </div>
            <p className="section-header__subtitle">
              {IN_HOME_COPY.pricing.line2}
            </p>
          </div>

          <div className="pricing__grid">
            {IN_HOME_COPY.pricing.plans.map((plan) => (
              <div
                key={plan.name}
                className={`pricing-card pricing-card--${plan.borderColor}`}
              >
                {plan.popular && (
                  <span className="pricing-card__badge">Most Popular</span>
                )}

                <div className="pricing-card__header">
                  <div className="pricing-card__name">{plan.name}</div>
                  <div className="pricing-card__subtitle">{plan.subtitle}</div>
                </div>

                <div className="pricing-card__price-wrapper">
                  <div className="pricing-card__price">
                    <span className="pricing-card__currency">{plan.currency}</span>
                    <span className="pricing-card__amount">{plan.amount}</span>
                  </div>
                  {plan.originalAmount && (
                    <div className="pricing-card__original-price">
                      <span className="pricing-card__original-amount">
                        {plan.currency}{plan.originalAmount}
                      </span>
                      {plan.discountBadge && (
                        <span className="pricing-card__discount-badge">
                          {plan.discountBadge}
                        </span>
                      )}
                    </div>
                  )}
                  <span className="pricing-card__period">{plan.period}</span>
                </div>

                <ul className="pricing-card__features">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="pricing-card__feature">
                      <svg
                        className="pricing-card__feature-icon"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <circle cx="10" cy="10" r="10" fill="#E56031" />
                        <path
                          d="M6 10L9 13L14 7"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pricing-card__cta">
                  <RegionLink
                    href={plan.ctaHref}
                    region="in"
                    className="pricing-card__btn btn btn-primary"
                  >
                    {plan.ctaText}
                  </RegionLink>
                </div>
              </div>
            ))}
          </div>

          {IN_HOME_COPY.pricing.footnote && (
            <div style={{ textAlign: "center", marginTop: "1.5rem", color: "#64748b", fontSize: "0.875rem" }}>
              {IN_HOME_COPY.pricing.footnote}
            </div>
          )}
        </div>
      </section>
    );
  }

  if (isUs) {
    return (
      <section className="pricing section" id="pricing">
        <div className="pricing__bg"></div>
        <div className="container">
          <div className="section-header section-header--center">
            <p className="section-header__label section-header__label--no-before">
              <Image src="/images/icons/circle_icon.webp" alt="" className="section-header__label-icon" width={20} height={20} />
              {US_HOME_COPY.pricing.eyebrow}
            </p>
            <h2 className="section-header__title">{US_HOME_COPY.pricing.title}</h2>
            <div className="pricing__discount-badge">
              <span className="pricing__discount-pulse" aria-hidden="true"></span>
              {US_HOME_COPY.pricing.line1}
            </div>
            <p className="section-header__subtitle">
              {US_HOME_COPY.pricing.line2}
            </p>
          </div>

          <div className="pricing__grid">
            {US_HOME_COPY.pricing.plans.map((plan) => (
              <div
                key={plan.name}
                className={`pricing-card pricing-card--${plan.borderColor}`}
              >
                {plan.popular && (
                  <span className="pricing-card__badge">Most Popular</span>
                )}

                <div className="pricing-card__header">
                  <div className="pricing-card__name">{plan.name}</div>
                  <div className="pricing-card__subtitle">{plan.subtitle}</div>
                </div>

                <div className="pricing-card__price-wrapper">
                  {plan.originalAmount && (
                    <div className="pricing-card__original-price">
                      <span className="original-price">{plan.currency}{plan.originalAmount}</span>
                      <span className="discount-badge">{plan.discountBadge}</span>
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

                <RegionLink href={plan.ctaHref} region="us" className="pricing-card__button">
                  {plan.ctaText}
                </RegionLink>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isNz) {
    return (
      <section className="pricing section" id="pricing">
        <div className="pricing__bg"></div>
        <div className="container">
          <div className="section-header section-header--center">
            <p className="section-header__label section-header__label--no-before">
              <Image src="/images/icons/circle_icon.webp" alt="" className="section-header__label-icon" width={20} height={20} />
              {NZ_HOME_COPY.pricing.eyebrow}
            </p>
            <h2 className="section-header__title">{NZ_HOME_COPY.pricing.title}</h2>
            <div className="pricing__discount-badge">
              <span className="pricing__discount-pulse" aria-hidden="true"></span>
              {NZ_HOME_COPY.pricing.line1}
            </div>
            <p className="section-header__subtitle">
              {NZ_HOME_COPY.pricing.line2}
            </p>
          </div>

          <div className="pricing__grid">
            {NZ_HOME_COPY.pricing.plans.map((plan) => (
              <div
                key={plan.name}
                className={`pricing-card pricing-card--${plan.borderColor}`}
              >
                {plan.popular && (
                  <span className="pricing-card__badge">Most Popular</span>
                )}

                <div className="pricing-card__header">
                  <div className="pricing-card__name">{plan.name}</div>
                  <div className="pricing-card__subtitle">{plan.subtitle}</div>
                </div>

                <div className="pricing-card__price-wrapper">
                  {plan.originalAmount && (
                    <div className="pricing-card__original-price">
                      <span className="original-price">{plan.currency}{plan.originalAmount}</span>
                      <span className="discount-badge">{plan.discountBadge}</span>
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

                <RegionLink href={plan.ctaHref} region="nz" className="pricing-card__button">
                  {plan.ctaText}
                </RegionLink>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isCa) {
    return (
      <section className="pricing section">
        <div className="pricing__bg"></div>
        <div className="container">
          <div className="section-header section-header--center">
            <p className="section-header__label section-header__label--no-before">
              <Image src="/images/icons/circle_icon.webp" alt="" className="section-header__label-icon" width={20} height={20} />
              {CA_HOME_COPY.pricing.eyebrow}
            </p>
            <h2 className="section-header__title">{CA_HOME_COPY.pricing.title}</h2>
            <div className="pricing__discount-badge">
              <span className="pricing__discount-pulse" aria-hidden="true"></span>
              {CA_HOME_COPY.pricing.line1}
            </div>
            <p className="section-header__subtitle">
              {CA_HOME_COPY.pricing.line2}
            </p>
          </div>

          <div className="pricing__grid">
            {CA_HOME_COPY.pricing.plans.map((plan) => (
              <div
                key={plan.name}
                className={`pricing-card pricing-card--${plan.borderColor}`}
              >
                {plan.popular && (
                  <span className="pricing-card__badge">Most Popular</span>
                )}

                <div className="pricing-card__header">
                  <div className="pricing-card__name">{plan.name}</div>
                  <div className="pricing-card__subtitle">{plan.subtitle}</div>
                </div>

                <div className="pricing-card__price-wrapper">
                  {plan.originalAmount && (
                    <div className="pricing-card__original-price">
                      <span className="original-price">{plan.currency}{plan.originalAmount}</span>
                      <span className="discount-badge">{plan.discountBadge}</span>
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

                <RegionLink href={plan.ctaHref} region="ca" className="pricing-card__button">
                  {plan.ctaText}
                </RegionLink>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isAu) {
    return (
      <section className="pricing section">
        <div className="pricing__bg"></div>
        <div className="container">
          <div className="section-header section-header--center">
            <p className="section-header__label section-header__label--no-before">
              <Image src="/images/icons/circle_icon.webp" alt="" className="section-header__label-icon" width={20} height={20} />
              {AU_HOME_COPY.pricing.eyebrow}
            </p>
            <h2 className="section-header__title">{AU_HOME_COPY.pricing.title}</h2>
            <div className="pricing__discount-badge">
              <span className="pricing__discount-pulse" aria-hidden="true"></span>
              {AU_HOME_COPY.pricing.line1}
            </div>
            <p className="section-header__subtitle">
              {AU_HOME_COPY.pricing.line2}
            </p>
          </div>

          <div className="pricing__grid">
            {AU_HOME_COPY.pricing.plans.map((plan) => (
              <div
                key={plan.name}
                className={`pricing-card pricing-card--${plan.borderColor}`}
              >
                {plan.popular && (
                  <span className="pricing-card__badge">Most Popular</span>
                )}

                <div className="pricing-card__header">
                  <div className="pricing-card__name">{plan.name}</div>
                  <div className="pricing-card__subtitle">{plan.subtitle}</div>
                </div>

                <div className="pricing-card__price-wrapper">
                  {plan.originalAmount && (
                    <div className="pricing-card__original-price">
                      <span className="original-price">{plan.currency}{plan.originalAmount}</span>
                      <span className="discount-badge">{plan.discountBadge}</span>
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

                <RegionLink href={plan.ctaHref} className="pricing-card__button">
                  {plan.ctaText}
                </RegionLink>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pricing section">
      <div className="pricing__bg"></div>
      <div className="container">
        <div className="section-header section-header--center">
          <p className="section-header__label section-header__label--no-before">
            <Image src="/images/icons/circle_icon.webp" alt="" className="section-header__label-icon" width={20} height={20} />
            Simple Pricing
          </p>
          <h2 className="section-header__title">Choose Your Plan</h2>
          <div className="pricing__discount-badge">
            <span className="pricing__discount-pulse" aria-hidden="true"></span>
            Save <strong>10%</strong> on Premium Plan!
          </div>
          <p className="section-header__subtitle">
            No contracts. No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="pricing__grid">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card pricing-card--${plan.borderColor}`}
            >
              {plan.popular && (
                <span className="pricing-card__badge">Most Popular</span>
              )}

              <div className="pricing-card__header">
                <div className="pricing-card__name">{plan.name}</div>
                <div className="pricing-card__subtitle">{plan.subtitle}</div>
              </div>

              <div className="pricing-card__price-wrapper">
                {plan.originalAmount && (
                  <div className="pricing-card__original-price">
                    <span className="original-price">{plan.currency}{plan.originalAmount}</span>
                    <span className="discount-badge">{PRICING_DATA.premium.discountBadgeTitleCase}</span>
                  </div>
                )}
                <div className="pricing-card__price">
                  <span className="currency">{plan.currency}</span>
                  <span className="amount">{plan.amount}</span>
                  <span className="period">{selectedCountry.currency}/{plan.period}</span>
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

              <RegionLink href={`/pricing?plan=${plan.id}&currency=${selectedCountry.currency}`} className="pricing-card__button">
                Get Started
              </RegionLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
