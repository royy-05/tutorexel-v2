"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import LeadForm from "@/components/forms/LeadForm";
import type { RegionCode } from "@/data/regions";

export interface MockTestDomainCard {
  title: string;
  badge: string;
  bullets: string[];
  note: string;
}

export interface RegionalMockTestConfig {
  region: RegionCode;
  examName: string;
  pillText: string;
  h1Prefix: string;
  h1Highlight: string;
  h1Suffix: string;
  lead: string;
  examPrepHref: string;
  examPrepLabel: string;
  freeAssessmentHref: string;
  enrollHref: string;
  phoneHref: string;
  phoneDisplay: string;
  glanceRows: Array<{ label: string; value: string }>;
  domainsHeading: string;
  domainsSubheading: string;
  domains: MockTestDomainCard[];
  yearOptions: string[];
  defaultYear: string;
  sourceLabel: string;
  modalTitle: string;
  modalSubtitle: string;
  thankYouTitle: string;
  thankYouMessage: string;
  faqs: Array<{ question: string; answer: string }>;
  finalSubtitle: string;
}

export default function RegionalMockTestView({
  config,
}: {
  config: RegionalMockTestConfig;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  const openModal = () => {
    setModalKey((k) => k + 1);
    setModalOpen(true);
  };

  const homeHref = `/${config.region}`;

  return (
    <div className="mt-page">
      <main id="top">
        <section className="mt-hero">
          <div className="mt-wrap mt-hgrid">
            <div>
              <nav className="mt-crumb" aria-label="Breadcrumb">
                <Link href={homeHref}>Home</Link>
                <span>/</span>
                <Link href="/mock-test">Mock Test</Link>
                <span>/</span>
                <b>{config.examName} Free Mock Tests</b>
              </nav>

              <span className="mt-pill">
                <i />
                {config.pillText}
              </span>

              <h1>
                {config.h1Prefix}
                <span className="mt-grad">{config.h1Highlight}</span>
                {config.h1Suffix}
              </h1>

              <p className="mt-lead">{config.lead}</p>

              <div className="mt-hero-actions">
                <button
                  className="mt-btn mt-btn-primary"
                  type="button"
                  onClick={openModal}
                >
                  Claim Your Free Mock Test
                </button>
                <Link className="mt-btn mt-btn-secondary" href={config.examPrepHref}>
                  {config.examPrepLabel}
                </Link>
              </div>
            </div>

            <aside className="mt-glance" aria-label={`Free ${config.examName} mock tests at a glance`}>
              <div className="mt-lab">Free Mock Tests at a Glance</div>
              {config.glanceRows.map((row) => (
                <div key={row.label} className="mt-grow">
                  <div className="mt-ico">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 4h6l1 2h3v14H5V6h3z" />
                      <path d="M9 13l2 2 4-4" />
                    </svg>
                  </div>
                  <div>
                    <small>{row.label}</small>
                    <span>{row.value}</span>
                  </div>
                </div>
              ))}
            </aside>
          </div>
        </section>

        <section className="mt-sec" id="inside">
          <div className="mt-wrap">
            <div className="mt-eb">What is inside</div>
            <h2>{config.domainsHeading}</h2>
            <p className="mt-sub">{config.domainsSubheading}</p>

            <div className="mt-c4">
              {config.domains.map((domain) => (
                <article key={domain.title} className="mt-dc">
                  <div className="mt-ico">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z" />
                      <path d="M12 6v13" />
                    </svg>
                  </div>
                  <h3>{domain.title}</h3>
                  <div className="mt-cnt">{domain.badge}</div>
                  <ul>
                    {domain.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="mt-how2">
                    <b>How it works</b>
                    <p>{domain.note}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-sec" id="how">
          <div className="mt-wrap mt-hw">
            <div>
              <div className="mt-eb">How it works</div>
              <h2>Start in 3 Simple Steps</h2>
              <p className="mt-sub">Same easy process as our Free Assessment Test.</p>
              <button
                className="mt-btn mt-btn-primary"
                type="button"
                onClick={openModal}
              >
                Claim Your Free Mock Test
              </button>
            </div>
            <div className="mt-tint">
              <div className="mt-tc mt-t1">
                <h3>
                  <em>01</em>Claim your free test
                </h3>
                <p>Fill in the short form with your details and your child&apos;s grade level.</p>
              </div>
              <div className="mt-tc mt-t2">
                <h3>
                  <em>02</em>Practise online
                </h3>
                <p>Complete timed practice in a format built to match test day.</p>
              </div>
              <div className="mt-tc mt-t3">
                <h3>
                  <em>03</em>Plan next steps
                </h3>
                <p>Book a free assessment with our tutors to close any learning gaps.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-sec" id="faq">
          <div className="mt-wrap">
            <div className="mt-eb">FAQ</div>
            <h2>Frequently Asked Questions</h2>
            <div className="mt-faqs" style={{ marginTop: 24 }}>
              {config.faqs.map((faq, idx) => (
                <details key={faq.question} className="mt-faq" open={idx === 0}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-sec">
          <div className="mt-wrap">
            <div className="mt-sp">
              <div className="mt-sp-l">
                <Image
                  src="/images/cta/lady_image.webp"
                  alt="Tutor helping an online student"
                  width={420}
                  height={420}
                  className="mt-final-lady"
                />
              </div>

              <div className="mt-sp-r">
                <h2>Ready to See Your Child Excel?</h2>
                <p>{config.finalSubtitle}</p>
                <div className="mt-row">
                  <button
                    className="mt-btn mt-btn-primary"
                    type="button"
                    onClick={openModal}
                  >
                    Claim Your Free Mock Test
                  </button>
                  <a className="mt-tel" href={config.phoneHref} target="_blank" rel="noopener noreferrer">
                    <i>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                        <path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.6.3.1.2.1.8-.2 1.4z" />
                      </svg>
                    </i>
                    {config.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {modalOpen && (
        <div
          className="mt-ov"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="mt-modal">
            <button
              className="mt-modal-close"
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>

            <div>
              <div className="mt-modal-icon">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 4h6l1 2h3v14H5V6h3z" />
                  <path d="M9 13l2 2 4-4" />
                </svg>
              </div>
              <h2 id="modal-title">{config.modalTitle}</h2>
              <p className="mt-modal-sub">{config.modalSubtitle}</p>

              <LeadForm
                key={modalKey}
                submitType="mock_test"
                region={config.region}
                variant="modal"
                yearOptions={config.yearOptions}
                defaultYear={config.defaultYear}
                source={config.sourceLabel}
                thankYouTitle={config.thankYouTitle}
                thankYouMessage={config.thankYouMessage}
                thankYouCtaLabel="Take your free mock test"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
