"use client";

import RegionLink from "@/components/shared/RegionLink";
import TemplateTrustBlocks from "@/components/shared/TemplateTrustBlocks";
import LeadForm from "@/components/forms/LeadForm";
import CTA from "@/components/home/CTA";
import type { TutorHubData } from "@/data/tutor-hubs";
import "@/app/subjects/[yearId]/[subjectId]/subject-detail.css";

export default function TutorHubView({ data }: { data: TutorHubData }) {
  return (
    <>
      <section className="detail-hero">
        <div className="container">
          <nav className="detail-hero__breadcrumb" aria-label="Breadcrumb">
            <RegionLink href="/" region={data.region} className="detail-hero__crumb">
              Home
            </RegionLink>
            <span className="detail-hero__crumb-sep">/</span>
            <RegionLink href="/subjects" region={data.region} className="detail-hero__crumb">
              Subjects
            </RegionLink>
            <span className="detail-hero__crumb-sep">/</span>
            <span className="detail-hero__crumb detail-hero__crumb--active">
              {data.subjectLabel}
            </span>
          </nav>

          <div className="detail-hero__content">
            <span className="detail-hero__label">{data.hero.eyebrow}</span>
            <h1 className="detail-hero__title">{data.hero.h1}</h1>
            <p className="detail-hero__subtitle">{data.hero.subtitle}</p>
            <div className="detail-hero__actions">
              <RegionLink href="/free-assessment" region={data.region} className="btn btn-primary btn-lg">
                Book Free Assessment
              </RegionLink>
              <RegionLink href="/free-trial" region={data.region} className="btn btn-secondary btn-lg">
                Book Free Trial
              </RegionLink>
            </div>
          </div>
        </div>
      </section>

      {data.outcomes.length > 0 && (
        <section className="detail-outcomes section">
          <div className="container">
            <div className="detail-outcomes__list">
              {data.outcomes.map((item) => (
                <div key={item} className="detail-outcomes__item">
                  <span className="detail-outcomes__text">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <TemplateTrustBlocks region={data.region} includeTestimonials />

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: 640, margin: "0 auto", background: "#fff", padding: 28, borderRadius: 16, border: "1px solid #e5e7eb" }}>
            <h2 style={{ marginBottom: 16 }}>Book Your Free Assessment</h2>
            <LeadForm
              submitType="free_assessment"
              region={data.region}
              variant="assessment"
              yearOptions={data.yearOptions}
              subjectOptions={[data.subjectLabel]}
              source={`Tutor Hub ${data.subjectLabel}`}
            />
          </div>
        </div>
      </section>

      <CTA region={data.region} />
    </>
  );
}
