'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { getCurrentRegion } from '@/utils/regionalLinks';
import { REGIONS_CONFIG, type RegionCode } from '@/data/regions';
import { testimonialsByRegion } from '@/data/testimonials';
import './Testimonials.css';

interface TestimonialsProps {
  region?: RegionCode;
}

export default function Testimonials({ region }: TestimonialsProps = {}) {
  const pathname = usePathname() || '';
  const currentRegion = region || getCurrentRegion(pathname);
  const config = REGIONS_CONFIG[currentRegion] || REGIONS_CONFIG.au;
  const items = testimonialsByRegion[currentRegion] || [];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 767);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!config.showTestimonials || items.length === 0) {
    return null;
  }

  const itemsPerSlide = isMobile ? 1 : 2;
  const slidesCount = Math.ceil(items.length / itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesCount);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slidesCount) % slidesCount);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const visibleTestimonials = items.slice(
    currentSlide * itemsPerSlide,
    currentSlide * itemsPerSlide + itemsPerSlide
  );

  return (
    <section className="testimonials section">
      <div className="container">
        <div className="testimonials__header">
          <div className="testimonials__header-left">
            <p className="testimonials__label">
              <Image src="/images/icons/circle_icon.webp" alt="" className="testimonials__label-icon" width={20} height={20} />
              Testimonials
            </p>
            <h2 className="testimonials__title">What Parents Are Saying</h2>
          </div>
          <div className="testimonials__nav testimonials__nav--desktop">
            <button
              className="testimonials__nav-btn testimonials__nav-btn--prev"
              onClick={prevSlide}
              aria-label="Previous testimonials"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              className="testimonials__nav-btn testimonials__nav-btn--next"
              onClick={nextSlide}
              aria-label="Next testimonials"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="testimonials__slider">
          <div className="testimonials__slider-wrapper">
            <button
              className="testimonials__nav-btn testimonials__nav-btn--prev testimonials__nav-btn--mobile"
              onClick={prevSlide}
              aria-label="Previous testimonial"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="testimonials__grid">
              {visibleTestimonials.map((testimonial) => (
                <div className="testimonial-card" key={testimonial.id}>
                  <div className="testimonial-card__header">
                    <div className="testimonial-card__avatar">
                      <img src={testimonial.image} alt={testimonial.name} />
                    </div>
                    <div className="testimonial-card__info">
                      <div className="testimonial-card__name">{testimonial.name}</div>
                      <div className="testimonial-card__location">{testimonial.location}</div>
                    </div>
                    <div className="testimonial-card__quote">
                      <Image src="/images/icons/slider_icon.webp" alt="" className="testimonial-card__quote-icon" width={24} height={24} />
                    </div>
                  </div>
                  <p className="testimonial-card__text">{testimonial.text}</p>
                </div>
              ))}
            </div>

            <button
              className="testimonials__nav-btn testimonials__nav-btn--next testimonials__nav-btn--mobile"
              onClick={nextSlide}
              aria-label="Next testimonial"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="testimonials__dots">
          {Array.from({ length: slidesCount }).map((_, index) => (
            <button
              key={index}
              className={`dot ${currentSlide === index ? 'dot--active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to testimonial page ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
