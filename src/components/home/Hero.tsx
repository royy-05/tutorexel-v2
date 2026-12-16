import Image from 'next/image';
import RegionLink from '@/components/shared/RegionLink';
import { REGIONS, type RegionCode } from '@/data/regions';
import { AU_HOME_COPY } from '@/data/copy/au-home';
import { CA_HOME_COPY } from '@/data/copy/ca-home';
import { NZ_HOME_COPY } from '@/data/copy/nz-home';
import { US_HOME_COPY } from '@/data/copy/us-home';
import { IN_HOME_COPY } from '@/data/copy/in-home';
import BookTrialButton from './BookTrialButton';
import ProvinceChips from '@/components/shared/ProvinceChips';
import './Hero.css';

interface HeroProps {
  region?: RegionCode;
}

// Server component: each regional homepage passes its region, so only that
// region's markup is rendered and none of the five regions' copy ships as JS.
// Interactive pieces (RegionLink, BookTrialButton) remain small client islands.
export default function Hero({ region = 'au' }: HeroProps = {}) {
  const currentRegionCode = region;
  const currentRegion = REGIONS.find((r) => r.code === currentRegionCode) || REGIONS[0];
  const isAu = currentRegionCode === 'au';
  const isCa = currentRegionCode === 'ca';
  const isNz = currentRegionCode === 'nz';
  const isUs = currentRegionCode === 'us';
  const isIn = currentRegionCode === 'in';

  return (
    <section className="hero">
      {/* Preload hero background image for faster LCP */}
      <link
        rel="preload"
        as="image"
        href="/images/banner/bg-banner-1200.webp"
        imageSrcSet="/images/banner/bg-banner-1200.webp 1x, /images/banner/bg-banner.webp 2x"
        type="image/webp"
        fetchPriority="high"
      />
      {/* Left decorative wave */}
      <div className="hero__decoration hero__decoration--wave">
        <Image src="/images/banner/vector-1.webp" alt="" className="decorative-wave-img" width={400} height={400} priority />
      </div>
      {/* Decorative star */}
      <div className="hero__decoration hero__decoration--star">
        <Image src="/images/banner/Vector.webp" alt="" className="decorative-star-img" width={24} height={24} />
      </div>
      {/* Right background image */}
      <div
        className="hero__bg-image"
        {...(isIn ? { role: "img", "aria-label": IN_HOME_COPY.hero.imageAlt } : {})}
      ></div>

      <div className="container">
        <div className="hero__grid">
          {/* Left Content */}
          <div className="hero__content">
            <p className="hero__countries-label">
              {isIn ? IN_HOME_COPY.hero.eyebrow : isUs ? US_HOME_COPY.hero.eyebrow : isCa ? CA_HOME_COPY.hero.eyebrow : isNz ? NZ_HOME_COPY.hero.eyebrow : "Now teaching families in"}
            </p>
            {isCa ? (
              <div className="hero__countries">
                <ProvinceChips />
              </div>
            ) : isIn ? (
              <div className="hero__countries">
                <div className="hero__country">
                  <Image
                    src={currentRegion.flagUrl}
                    alt={`${currentRegion.label} flag`}
                    width={22}
                    height={15}
                    className="hero__country-flag"
                    unoptimized
                  />
                  <span className="hero__country-name">{currentRegion.label}</span>
                </div>
              </div>
            ) : isNz ? (
              <div className="hero__countries">
                <div className="hero__nz-chips">
                  {NZ_HOME_COPY.hero.regions.map((regionName) => (
                    <span key={regionName} className="hero__nz-chip">
                      {regionName}
                    </span>
                  ))}
                </div>
              </div>
            ) : isUs ? null : (
              <div className="hero__countries">
                <div className="hero__country">
                  <Image
                    src={currentRegion.flagUrl}
                    alt={`${currentRegion.label} flag`}
                    width={22}
                    height={15}
                    className="hero__country-flag"
                    unoptimized
                  />
                  <span className="hero__country-name">{currentRegion.label}</span>
                </div>
              </div>
            )}

            {isIn ? (
              <>
                <h1 className="hero__title">
                  {IN_HOME_COPY.hero.titlePrefix}
                  <span className="hero__title-gradient">{IN_HOME_COPY.hero.titleHighlight}</span>
                  <span className="hero__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </span>
                </h1>
                <p className="hero__description">
                  {IN_HOME_COPY.hero.subtext}
                </p>
                <div className="hero__cta">
                  <RegionLink href={IN_HOME_COPY.hero.primaryCtaHref} region="in" className="hero__btn-primary">
                    {IN_HOME_COPY.hero.primaryCta}
                  </RegionLink>
                  <RegionLink href={IN_HOME_COPY.hero.secondaryCtaHref} region="in" className="hero__btn-secondary">
                    {IN_HOME_COPY.hero.secondaryCta}
                  </RegionLink>
                </div>
              </>
            ) : isUs ? (
              <>
                <h1 className="hero__title">
                  {US_HOME_COPY.hero.titlePrefix}
                  <span className="hero__title-gradient">{US_HOME_COPY.hero.titleHighlight}</span>
                  <span className="hero__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </span>
                </h1>
                <p className="hero__description">
                  {US_HOME_COPY.hero.subtext}
                </p>
                <div className="hero__cta">
                  <BookTrialButton className="hero__btn-primary">
                    {US_HOME_COPY.hero.primaryCta}
                  </BookTrialButton>
                  <RegionLink href={US_HOME_COPY.hero.secondaryCtaHref} region="us" className="hero__btn-secondary">
                    {US_HOME_COPY.hero.secondaryCta}
                  </RegionLink>
                </div>
                <div className="hero__social-proof">
                  <div className="hero__avatars">
                    <div className="hero__avatar">
                      <Image src="/avatar-priya.png" alt="Student Priya" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-rohit.png" alt="Student Rohit" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-sarah.png" alt="Student Sarah" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-michael.png" alt="Student Michael" width={40} height={40} />
                    </div>
                    <div className="hero__avatar hero__avatar--count"><span>+9k</span></div>
                  </div>
                  <span className="hero__social-proof-label">Students Taught</span>
                </div>
              </>
            ) : isNz ? (
              <>
                <h1 className="hero__title">
                  {NZ_HOME_COPY.hero.titlePrefix}
                  <span className="hero__title-gradient">{NZ_HOME_COPY.hero.titleHighlight}</span>
                  <span className="hero__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </span>
                </h1>
                <p className="hero__description">
                  {NZ_HOME_COPY.hero.subtext}
                </p>
                <div className="hero__cta">
                  <BookTrialButton className="hero__btn-primary">
                    {NZ_HOME_COPY.hero.primaryCta}
                  </BookTrialButton>
                  <RegionLink href={NZ_HOME_COPY.hero.secondaryCtaHref} region="nz" className="hero__btn-secondary">
                    {NZ_HOME_COPY.hero.secondaryCta}
                  </RegionLink>
                </div>
                <div className="hero__social-proof">
                  <div className="hero__avatars">
                    <div className="hero__avatar">
                      <Image src="/avatar-priya.png" alt="Student Priya" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-rohit.png" alt="Student Rohit" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-sarah.png" alt="Student Sarah" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-michael.png" alt="Student Michael" width={40} height={40} />
                    </div>
                    <div className="hero__avatar hero__avatar--count"><span>+9k</span></div>
                  </div>
                  <span className="hero__social-proof-label">Students Taught</span>
                </div>
              </>
            ) : isCa ? (
              <>
                <h1 className="hero__title">
                  {CA_HOME_COPY.hero.titlePrefix}
                  <span className="hero__title-gradient">{CA_HOME_COPY.hero.titleHighlight}</span>
                  <span className="hero__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </span>
                </h1>
                <p className="hero__description">
                  {CA_HOME_COPY.hero.subtext}
                </p>
                <div className="hero__cta">
                  <BookTrialButton className="hero__btn-primary">
                    {CA_HOME_COPY.hero.primaryCta}
                  </BookTrialButton>
                  <RegionLink href={CA_HOME_COPY.hero.secondaryCtaHref} region="ca" className="hero__btn-secondary">
                    {CA_HOME_COPY.hero.secondaryCta}
                  </RegionLink>
                </div>
                <div className="hero__social-proof">
                  <div className="hero__avatars">
                    <div className="hero__avatar">
                      <Image src="/avatar-priya.png" alt="Student Priya" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-rohit.png" alt="Student Rohit" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-sarah.png" alt="Student Sarah" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-michael.png" alt="Student Michael" width={40} height={40} />
                    </div>
                    <div className="hero__avatar hero__avatar--count"><span>+9k</span></div>
                  </div>
                  <span className="hero__social-proof-label">Students Taught</span>
                </div>
              </>
            ) : isAu ? (
              <>
                <h1 className="hero__title">
                  {AU_HOME_COPY.hero.titlePrefix}
                  <span className="hero__title-gradient">{AU_HOME_COPY.hero.titleHighlight}</span>
                  <span className="hero__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </span>
                </h1>
                <p className="hero__description">
                  {AU_HOME_COPY.hero.subtext}
                </p>
                <div className="hero__cta">
                  <BookTrialButton className="hero__btn-primary">
                    {AU_HOME_COPY.hero.primaryCta}
                  </BookTrialButton>
                  <RegionLink href={AU_HOME_COPY.hero.secondaryCtaHref} className="hero__btn-secondary">
                    {AU_HOME_COPY.hero.secondaryCta}
                  </RegionLink>
                </div>
                <div className="hero__social-proof">
                  <div className="hero__avatars">
                    <div className="hero__avatar">
                      <Image src="/avatar-priya.png" alt="Student Priya" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-rohit.png" alt="Student Rohit" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-sarah.png" alt="Student Sarah" width={40} height={40} />
                    </div>
                    <div className="hero__avatar">
                      <Image src="/avatar-michael.png" alt="Student Michael" width={40} height={40} />
                    </div>
                    <div className="hero__avatar hero__avatar--count"><span>+9k</span></div>
                  </div>
                  <span className="hero__social-proof-label">Students Taught</span>
                </div>
              </>
            ) : (
              <>
                <h1 className="hero__title">
                  Online Tutoring That Gets <span className="hero__title-gradient">Real Results</span>
                  <span className="hero__title-star"><Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={24} height={24} /></span>
                </h1>
                <p className="hero__description">
                  Live Online Classes With Experienced Teachers. Your School Curriculum Aligned learning. Your child deserves Excellence.
                </p>
                <div className="hero__cta">
                  <BookTrialButton className="hero__btn-primary">Book Your FREE Trial Class</BookTrialButton>
                  <RegionLink href="/pricing" className="hero__btn-secondary">Join Now →</RegionLink>
                </div>
                <div className="hero__social-proof">
                  <div className="hero__avatars">
                    <div className="hero__avatar"><img src="/images/avatars/family-1.svg" alt="" aria-hidden="true" width={40} height={40} loading="lazy" /></div>
                    <div className="hero__avatar"><img src="/images/avatars/family-2.svg" alt="" aria-hidden="true" width={40} height={40} loading="lazy" /></div>
                    <div className="hero__avatar"><img src="/images/avatars/family-3.svg" alt="" aria-hidden="true" width={40} height={40} loading="lazy" /></div>
                    <div className="hero__avatar"><img src="/images/avatars/family-4.svg" alt="" aria-hidden="true" width={40} height={40} loading="lazy" /></div>
                    <div className="hero__avatar hero__avatar--count"><span>+9k</span></div>
                  </div>
                  <span className="hero__social-proof-label">Students Taught</span>
                </div>
              </>
            )}
          </div>

          {/* Right Side - Badges */}
          <div className="hero__image-wrapper">
            {isIn ? (
              <>
                <div className="hero__badge hero__badge--verified">
                  <div className="hero__badge-icon">
                    <Image src="/images/banner/tick_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{IN_HOME_COPY.hero.badges[0].title}</span>
                    <span className="hero__badge-subtitle">{IN_HOME_COPY.hero.badges[0].subtitle}</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--prep">
                  <div className="hero__badge-icon hero__badge-icon--purple">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{IN_HOME_COPY.hero.badges[1].title}</span>
                    <span className="hero__badge-subtitle">{IN_HOME_COPY.hero.badges[1].subtitle}</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--experience">
                  <div className="hero__badge-icon hero__badge-icon--orange">
                    <Image src="/images/banner/book_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{IN_HOME_COPY.hero.badges[2].title}</span>
                    <span className="hero__badge-subtitle">{IN_HOME_COPY.hero.badges[2].subtitle}</span>
                  </div>
                </div>
              </>
            ) : isUs ? (
              <>
                <div className="hero__badge hero__badge--verified">
                  <div className="hero__badge-icon">
                    <Image src="/images/banner/tick_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{US_HOME_COPY.hero.badges[0].title}</span>
                    <span className="hero__badge-subtitle">{US_HOME_COPY.hero.badges[0].subtitle}</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--prep">
                  <div className="hero__badge-icon hero__badge-icon--purple">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{US_HOME_COPY.hero.badges[1].title}</span>
                    <span className="hero__badge-subtitle">{US_HOME_COPY.hero.badges[1].subtitle}</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--experience">
                  <div className="hero__badge-icon hero__badge-icon--orange">
                    <Image src="/images/banner/book_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{US_HOME_COPY.hero.badges[2].title}</span>
                    <span className="hero__badge-subtitle">{US_HOME_COPY.hero.badges[2].subtitle}</span>
                  </div>
                </div>
              </>
            ) : isNz ? (
              <>
                <div className="hero__badge hero__badge--prep">
                  <div className="hero__badge-icon hero__badge-icon--purple">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{NZ_HOME_COPY.hero.badges[0].title}</span>
                    <span className="hero__badge-subtitle">{NZ_HOME_COPY.hero.badges[0].subtitle}</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--verified">
                  <div className="hero__badge-icon">
                    <Image src="/images/banner/tick_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{NZ_HOME_COPY.hero.badges[1].title}</span>
                    <span className="hero__badge-subtitle">{NZ_HOME_COPY.hero.badges[1].subtitle}</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--experience">
                  <div className="hero__badge-icon hero__badge-icon--orange">
                    <Image src="/images/banner/book_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{NZ_HOME_COPY.hero.badges[2].title}</span>
                    <span className="hero__badge-subtitle">{NZ_HOME_COPY.hero.badges[2].subtitle}</span>
                  </div>
                </div>
              </>
            ) : isCa ? (
              <>
                <div className="hero__badge hero__badge--verified">
                  <div className="hero__badge-icon">
                    <Image src="/images/banner/tick_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{CA_HOME_COPY.hero.badges[0].title}</span>
                    <span className="hero__badge-subtitle">{CA_HOME_COPY.hero.badges[0].subtitle}</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--experience">
                  <div className="hero__badge-icon hero__badge-icon--orange">
                    <Image src="/images/banner/book_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{CA_HOME_COPY.hero.badges[1].title}</span>
                    <span className="hero__badge-subtitle">{CA_HOME_COPY.hero.badges[1].subtitle}</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--prep">
                  <div className="hero__badge-icon hero__badge-icon--purple">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">{CA_HOME_COPY.hero.badges[2].title}</span>
                    <span className="hero__badge-subtitle">{CA_HOME_COPY.hero.badges[2].subtitle}</span>
                  </div>
                </div>
              </>
            ) : isAu ? (
              <>
                <div className="hero__badge hero__badge--verified">
                  <div className="hero__badge-icon">
                    <Image src="/images/banner/tick_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">100%</span>
                    <span className="hero__badge-subtitle">ACARA Aligned</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--experience">
                  <div className="hero__badge-icon hero__badge-icon--orange">
                    <Image src="/images/banner/book_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">15+ Years</span>
                    <span className="hero__badge-subtitle">Teaching Experience</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--prep">
                  <div className="hero__badge-icon hero__badge-icon--purple">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">Exam-Ready Learning</span>
                    <span className="hero__badge-subtitle">NAPLAN, ICAS &amp; Selective Prep</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="hero__badge hero__badge--verified">
                  <div className="hero__badge-icon">
                    <Image src="/images/banner/tick_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">100%</span>
                    <span className="hero__badge-subtitle">Curriculum Aligned</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--experience">
                  <div className="hero__badge-icon hero__badge-icon--orange">
                    <Image src="/images/banner/book_icon.webp" alt="" aria-hidden="true" width={24} height={24} />
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">15+ Years</span>
                    <span className="hero__badge-subtitle">Qualified Teachers</span>
                  </div>
                </div>
                <div className="hero__badge hero__badge--prep">
                  <div className="hero__badge-icon hero__badge-icon--purple">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <div className="hero__badge-content">
                    <span className="hero__badge-title">Academic Excellence</span>
                    <span className="hero__badge-subtitle">School &amp; Competitive Exam Prep</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Banner Cards Section */}
        <div className="hero__cards">
          <div className="hero__cards-inner">
            {isIn ? (
              <>
                {IN_HOME_COPY.hero.serviceCards.map((card) => (
                  <div key={card.id} className={`hero-card ${card.variantClass}`}>
                    <div className={`hero-card__icon ${card.iconClass}`}>
                      <Image src={card.iconSrc} alt="" aria-hidden="true" width={card.iconWidth} height={card.iconHeight} />
                    </div>
                    <div className="hero-card__content">
                      <h2 className="hero-card__title">{card.title}</h2>
                      <p className="hero-card__subtitle">{card.subtitle}</p>
                      <RegionLink href={card.href} region="in" className="hero-card__link" aria-label={`${card.linkText}: ${card.title}`}>
                        {card.linkText}
                      </RegionLink>
                    </div>
                  </div>
                ))}
              </>
            ) : isUs ? (
              <>
                {US_HOME_COPY.hero.serviceCards.map((card) => (
                  <div key={card.id} className={`hero-card ${card.variantClass}`}>
                    <div className={`hero-card__icon ${card.iconClass}`}>
                      <Image src={card.iconSrc} alt="" aria-hidden="true" width={card.iconWidth} height={card.iconHeight} />
                    </div>
                    <div className="hero-card__content">
                      <h2 className="hero-card__title">{card.title}</h2>
                      <p className="hero-card__subtitle">{card.subtitle}</p>
                      <RegionLink href={card.href} region="us" className="hero-card__link" aria-label={`${card.linkText}: ${card.title}`}>
                        {card.linkText}
                      </RegionLink>
                    </div>
                  </div>
                ))}
              </>
            ) : isNz ? (
              <>
                {NZ_HOME_COPY.hero.serviceCards.map((card) => (
                  <div key={card.id} className={`hero-card ${card.variantClass}`}>
                    <div className={`hero-card__icon ${card.iconClass}`}>
                      <Image src={card.iconSrc} alt="" aria-hidden="true" width={card.iconWidth} height={card.iconHeight} />
                    </div>
                    <div className="hero-card__content">
                      <h2 className="hero-card__title">{card.title}</h2>
                      <p className="hero-card__subtitle">{card.subtitle}</p>
                      <RegionLink href={card.href} region="nz" className="hero-card__link" aria-label={`${card.linkText}: ${card.title}`}>
                        {card.linkText}
                      </RegionLink>
                    </div>
                  </div>
                ))}
              </>
            ) : isCa ? (
              <>
                {CA_HOME_COPY.hero.serviceCards.map((card) => (
                  <div key={card.id} className={`hero-card ${card.variantClass}`}>
                    <div className={`hero-card__icon ${card.iconClass}`}>
                      <Image src={card.iconSrc} alt="" aria-hidden="true" width={card.iconWidth} height={card.iconHeight} />
                    </div>
                    <div className="hero-card__content">
                      <h2 className="hero-card__title">{card.title}</h2>
                      <p className="hero-card__subtitle">{card.subtitle}</p>
                      <RegionLink href={card.href} region="ca" className="hero-card__link" aria-label={`${card.linkText}: ${card.title}`}>
                        {card.linkText}
                      </RegionLink>
                    </div>
                  </div>
                ))}
              </>
            ) : isAu ? (
              <>
                {/* Live Online Tutoring */}
                <div className="hero-card hero-card--blue">
                  <div className="hero-card__icon hero-card__icon--blue">
                    <Image src="/images/banner/icon-coaching.svg" alt="" aria-hidden="true" width={28} height={28} />
                  </div>
                  <div className="hero-card__content">
                    <h2 className="hero-card__title">Live Online Tutoring</h2>
                    <p className="hero-card__subtitle">Maths, English and Science</p>
                    <RegionLink href="/subjects" className="hero-card__link" aria-label="See Subjects: Live Online Tutoring">See Subjects</RegionLink>
                  </div>
                </div>

                {/* Music Lessons */}
                <div className="hero-card hero-card--green">
                  <div className="hero-card__icon hero-card__icon--green">
                    <Image src="/images/banner/icon-music.svg" alt="" aria-hidden="true" width={25} height={25} />
                  </div>
                  <div className="hero-card__content">
                    <h2 className="hero-card__title">Music Lessons</h2>
                    <p className="hero-card__subtitle">Piano and Guitar</p>
                    <RegionLink href="/co-curricular" className="hero-card__link" aria-label="See Lessons: Music Lessons">See Lessons</RegionLink>
                  </div>
                </div>

                {/* Self-Paced Learning */}
                <div className="hero-card hero-card--yellow">
                  <div className="hero-card__icon hero-card__icon--yellow">
                    <Image src="/images/banner/icon-calendar.svg" alt="" aria-hidden="true" width={27} height={27} />
                  </div>
                  <div className="hero-card__content">
                    <h2 className="hero-card__title">Self-Paced Learning</h2>
                    <p className="hero-card__subtitle">eBooks, Worksheets, Mock Tests</p>
                    <RegionLink href="/subscription" className="hero-card__link" aria-label="Explore Resources: Self-Paced Learning">Explore Resources</RegionLink>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Live Online Coaching */}
                <div className="hero-card hero-card--blue">
                  <div className="hero-card__icon hero-card__icon--blue">
                    <Image src="/images/banner/icon-coaching.svg" alt="" aria-hidden="true" width={28} height={28} />
                  </div>
                  <div className="hero-card__content">
                    <h2 className="hero-card__title">Live Online Coaching</h2>
                    <p className="hero-card__subtitle">Mathematics, English, Science</p>
                    <RegionLink href="/subjects" className="hero-card__link" aria-label="Learn More: Live Online Coaching">Learn More</RegionLink>
                  </div>
                </div>

                {/* Co-Curricular */}
                <div className="hero-card hero-card--green">
                  <div className="hero-card__icon hero-card__icon--green">
                    <Image src="/images/banner/icon-music.svg" alt="" aria-hidden="true" width={25} height={25} />
                  </div>
                  <div className="hero-card__content">
                    <h2 className="hero-card__title">Co-Curricular</h2>
                    <p className="hero-card__subtitle">Piano, Guitar</p>
                    <RegionLink href="/co-curricular" className="hero-card__link" aria-label="Learn More: Co-Curricular">Learn More</RegionLink>
                  </div>
                </div>

                {/* Self Learning */}
                <div className="hero-card hero-card--yellow">
                  <div className="hero-card__icon hero-card__icon--yellow">
                    <Image src="/images/banner/icon-calendar.svg" alt="" aria-hidden="true" width={27} height={27} />
                  </div>
                  <div className="hero-card__content">
                    <h2 className="hero-card__title">Self Learning</h2>
                    <p className="hero-card__subtitle">eBooks, Worksheets & Mock Tests</p>
                    <RegionLink href="/subscription" className="hero-card__link" aria-label="Learn More: Self Learning">Learn More</RegionLink>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

