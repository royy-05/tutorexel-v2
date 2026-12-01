"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import RegionLink from "@/components/shared/RegionLink";
import CTA from "@/components/home/CTA";
import Pricing from "@/components/home/Pricing";
import CurriculumBoardTabs, { type CurriculumBoard } from "@/components/shared/CurriculumBoardTabs";
import { createBreadcrumbSchema } from "@/utils/schema";
import { getSubjectHref } from "@/utils/regionalLinks";
import type { InClassPageData } from "@/data/in-class-pages";
import "@/app/(au)/subjects/[yearId]/[subjectId]/subject-detail.css";

function CircleIcon() {
  return (
    <Image
      src="/images/icons/circle_icon.webp"
      alt=""
      width={20}
      height={20}
      className="detail-outcomes__label-icon"
    />
  );
}

interface InClassLandingViewProps {
  data: InClassPageData;
}

export default function InClassLandingView({ data }: InClassLandingViewProps) {
  const [board, setBoard] = useState<CurriculumBoard>("cbse");
  const [activeSubject, setActiveSubject] = useState<"maths" | "english" | "science">("maths");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.toLowerCase();
      if (hash === "#icse") {
        setBoard("icse");
      } else if (hash === "#cbse") {
        setBoard("cbse");
      }
    }
  }, []);

  const handleBoardChange = (newBoard: CurriculumBoard) => {
    setBoard(newBoard);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${newBoard}`);
    }
  };

  const breadcrumbsSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://www.tutorexel.com/in" },
    { name: "Subjects", url: "https://www.tutorexel.com/in/subjects" },
    { name: `Class ${data.classNum}`, url: data.meta.canonical },
  ]);

  const scienceLabel = data.classNum <= 5 ? "Science/EVS" : "Science";
  const currentBoardData = board === "icse" ? data.curriculum.icse : data.curriculum.cbse;
  const boardEntries: Array<{ id: CurriculumBoard; label: string; curriculum: typeof data.curriculum.cbse }> = [
    { id: "cbse", label: "CBSE Curriculum", curriculum: data.curriculum.cbse },
    { id: "icse", label: "ICSE Curriculum", curriculum: data.curriculum.icse },
  ];
  const getTopicSummary = (subjId: "maths" | "english" | "science") => {
    const subj = currentBoardData.subjects.find((s) => s.id === subjId);
    return subj ? subj.learningUnits.map((u) => u.title).join(", ") : data.intro.keyTopics[subjId];
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />

      {/* ===== Hero Banner Section ===== */}
      <section className="detail-banner">
        <div className="detail-banner__decoration detail-banner__decoration--left">
          <Image
            src="/images/about/left-line.webp"
            alt=""
            width={200}
            height={200}
            className="detail-banner__curve detail-banner__curve--1"
          />
        </div>
        <div className="detail-banner__decoration detail-banner__decoration--right">
          <Image
            src="/images/about/star-design.webp"
            alt=""
            width={200}
            height={200}
            className="detail-banner__curve detail-banner__curve--4"
          />
          <Image
            src="/images/about/right-line.webp"
            alt=""
            width={200}
            height={200}
            className="detail-banner__curve detail-banner__curve--3"
          />
        </div>

        <div className="container">
          <div className="detail-banner__content">
            <nav
              aria-label="Breadcrumb"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                fontSize: "14px",
                color: "#6b7280",
                marginBottom: "20px",
                flexWrap: "wrap",
              }}
            >
              <RegionLink href="/" region="in" style={{ color: "#6b7280", textDecoration: "none" }}>
                Home
              </RegionLink>
              <span>/</span>
              <RegionLink href="/subjects" region="in" style={{ color: "#6b7280", textDecoration: "none" }}>
                Subjects
              </RegionLink>
              <span>/</span>
              <span style={{ color: "#111827", fontWeight: 600 }}>Class {data.classNum}</span>
            </nav>

            <span className="detail-banner__badge">CLASSES 2 TO 10</span>
            <h1 className="detail-banner__title">{data.hero.h1}</h1>
            <p className="detail-banner__subtitle">{data.hero.subheading}</p>

            <div className="detail-banner__actions">
              <RegionLink href="/free-trial" region="in" className="btn btn-primary btn-lg">
                {data.hero.primaryBtn}
              </RegionLink>
              <a href="#curriculum" className="btn btn-outline btn-lg">
                {data.hero.secondaryBtn}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Overview & Outcomes Section ===== */}
      <section className="detail-outcomes section">
        <div className="container">
          <div className="detail-outcomes__grid">
            <div className="detail-outcomes__info">
              <p className="detail-outcomes__label">
                <CircleIcon />
                Academic Overview
              </p>
              <h2 className="detail-outcomes__title">Class {data.classNum} Learning Focus</h2>
              <p className="detail-outcomes__text">{data.intro.text}</p>
              <div
                style={{
                  background: "#f7f5f0",
                  borderLeft: "4px solid #d4654a",
                  padding: "16px 20px",
                  borderRadius: "6px",
                  marginTop: "20px",
                }}
              >
                <p style={{ margin: "0 0 8px 0", fontWeight: 600, color: "#1a2e3b", fontSize: "14px" }}>
                  Core Board Focus Areas ({board.toUpperCase()}):
                </p>
                <ul style={{ margin: 0, paddingLeft: "18px", color: "#5a6b78", fontSize: "14px", lineHeight: "1.6" }}>
                  <li><strong>Maths:</strong> {getTopicSummary("maths")}</li>
                  <li><strong>English:</strong> {getTopicSummary("english")}</li>
                  <li><strong>{scienceLabel}:</strong> {getTopicSummary("science")}</li>
                </ul>
              </div>
              <p
                style={{
                  marginTop: "16px",
                  fontStyle: "italic",
                  fontSize: "13px",
                  color: "#6b7280",
                }}
              >
                Teacher Tip: {data.intro.parentTip}
              </p>
            </div>

            <div className="detail-outcomes__box">
              <div className="detail-outcomes__header">
                <p className="detail-outcomes__label">
                  <CircleIcon />
                  {data.outcomes.eyebrow}
                </p>
                <h3 className="detail-outcomes__subtitle">{data.outcomes.h2}</h3>
              </div>
              <ul className="detail-outcomes__list">
                {data.outcomes.items.map((outcome, i) => (
                  <li key={i} className="detail-outcomes__item">
                    <span className="detail-outcomes__check">{"✓"}</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Curriculum Section with Board & Subject Toggles ===== */}
      <section id="curriculum" className="detail-curriculum section">
        <div className="container">
          <div className="detail-curriculum__header">
            <p className="detail-curriculum__label">
              <CircleIcon />
              {data.curriculum.eyebrow}
            </p>
            <h2 className="detail-curriculum__title">{data.curriculum.h2}</h2>
          </div>

          {/* Curriculum Board Tabs (CBSE / ICSE) */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
            <CurriculumBoardTabs
              activeBoard={board}
              onBoardChange={handleBoardChange}
              cbseLabel="CBSE Curriculum"
              icseLabel="ICSE Curriculum"
            />
          </div>

          {/* Subject Navigation Links Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              flexWrap: "wrap",
              marginBottom: "24px",
            }}
          >
            {currentBoardData.subjects.map((subj) => {
              const subjDisplayLabel = subj.id === "science" ? scienceLabel : subj.label;
              return (
                <RegionLink
                  key={subj.id}
                  href={`${getSubjectHref(data.classNum, subj.id, "in")}#${board}`}
                  region="in"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "6px 14px",
                    borderRadius: "20px",
                    fontSize: "13px",
                    fontWeight: 600,
                    textDecoration: "none",
                    border: "1px solid #d0d7de",
                    background: activeSubject === subj.id ? "#f0f7f5" : "#ffffff",
                    color: activeSubject === subj.id ? "#236c5b" : "#4a5568",
                    transition: "all 0.2s ease",
                  }}
                >
                  Class {data.classNum} {subjDisplayLabel} Page &rarr;
                </RegionLink>
              );
            })}
          </div>

          {/* Subject Toggle Buttons */}
          <div className="detail-curriculum__toggle">
            <button
              onClick={() => setActiveSubject("maths")}
              className={`detail-curriculum__toggle-btn${activeSubject === "maths" ? " detail-curriculum__toggle-btn--active" : ""}`}
            >
              Maths
            </button>
            <button
              onClick={() => setActiveSubject("english")}
              className={`detail-curriculum__toggle-btn${activeSubject === "english" ? " detail-curriculum__toggle-btn--active" : ""}`}
            >
              English
            </button>
            <button
              onClick={() => setActiveSubject("science")}
              className={`detail-curriculum__toggle-btn${activeSubject === "science" ? " detail-curriculum__toggle-btn--active" : ""}`}
            >
              {scienceLabel}
            </button>
          </div>

          {/* Learning Units Tables (CBSE and ICSE) */}
          <div className="detail-curriculum__all-terms">
            {boardEntries.map((entry) => {
              const isBoardActive = board === entry.id;
              const entrySubject = entry.curriculum.subjects.find((s) => s.id === activeSubject) || entry.curriculum.subjects[0];
              const entrySubjLabel = entrySubject.id === "science" ? scienceLabel : entrySubject.label;
              return (
                <div
                  key={entry.id}
                  hidden={!isBoardActive}
                  style={{ display: isBoardActive ? "block" : "none" }}
                  className={`detail-curriculum__term-panel${isBoardActive ? " detail-curriculum__term-panel--active" : ""}`}
                >
                  <p
                    style={{
                      textAlign: "center",
                      color: "#1a2e3b",
                      fontWeight: 600,
                      fontSize: "15px",
                      margin: "0 auto 10px auto",
                    }}
                  >
                    {entry.label}: Class {data.classNum} {entrySubjLabel} Learning Units
                  </p>
                  <p
                    style={{
                      textAlign: "center",
                      color: "#5a6b78",
                      fontSize: "14px",
                      maxWidth: "680px",
                      margin: "0 auto 20px auto",
                      lineHeight: "1.6",
                    }}
                  >
                    {entry.curriculum.learningFocus}
                  </p>

                  <div className="detail-curriculum__gated-wrapper">
                    <div className="detail-curriculum__table-card">
                      <table className="detail-curriculum__table" aria-label={`${entry.label} Class ${data.classNum} ${entrySubjLabel} Learning Units`}>
                        <thead>
                          <tr>
                            <th style={{ width: "15%" }}>Unit</th>
                            <th style={{ width: "35%" }}>Learning Unit</th>
                            <th style={{ width: "50%" }}>What We Cover</th>
                          </tr>
                        </thead>
                        <tbody>
                          {entrySubject.learningUnits.map((unit, i) => (
                            <tr
                              key={unit.unitNo}
                              className={`${i % 2 === 0 ? "row-light" : "row-white"}${i >= 4 ? " gated-row" : ""}`}
                            >
                              <td><strong>{unit.unitNo}</strong></td>
                              <td>{unit.title}</td>
                              <td>{unit.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Gated overlay */}
                    <div className="detail-curriculum__gate-overlay">
                      <div className="detail-curriculum__gate-content">
                        <div className="detail-curriculum__gate-icon">
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                        </div>
                        <h3 className="detail-curriculum__gate-title">{data.lockedBox.h2}</h3>
                        <p className="detail-curriculum__gate-text">{data.lockedBox.text}</p>
                        <RegionLink href="/free-trial" region="in" className="detail-curriculum__gate-btn">
                          {data.lockedBox.buttonText}
                        </RegionLink>
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: "20px", textAlign: "center" }}>
                    <RegionLink
                      href={`${getSubjectHref(data.classNum, entrySubject.id, "in")}#${entry.id}`}
                      region="in"
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#236c5b",
                        textDecoration: "underline",
                      }}
                    >
                      Explore detailed Class {data.classNum} {entrySubjLabel} syllabus &amp; study plan &rarr;
                    </RegionLink>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Lesson Structure Section ===== */}
      <section className="detail-session section">
        <div className="container">
          <div className="detail-session__header">
            <p className="detail-session__label">
              <CircleIcon />
              {data.lessonStructure.eyebrow}
            </p>
            <h2 className="detail-session__title">{data.lessonStructure.h2}</h2>
          </div>

          <div className="detail-session__grid">
            <div className="detail-session__image">
              <Image
                src="/images/subjects/detail-session__image.webp"
                alt={`Indian student learning Class ${data.classNum} online with a TutorExel teacher`}
                width={600}
                height={400}
              />
            </div>
            <div className="detail-session__timeline">
              {data.lessonStructure.steps.map((step, i) => (
                <div key={i} className="detail-timeline-item">
                  <h3 className="detail-timeline-item__title">
                    {step.title} <span className="detail-timeline-item__duration">({step.duration})</span>
                  </h3>
                  <p className="detail-timeline-item__description">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Pricing Section ===== */}
      <Pricing region="in" />

      {/* ===== Keep Exploring Section ===== */}
      <section className="detail-explore section">
        <div className="container">
          <div className="detail-explore__header">
            <h2 className="detail-explore__title">{data.keepExploring.h2}</h2>
          </div>

          <div className="detail-explore__grid">
            {data.keepExploring.cards.map((card, i) => (
              <div key={i} className="detail-explore__card">
                <span className="detail-explore__badge">{card.tag}</span>
                <h3 className="detail-explore__card-title">{card.title}</h3>
                <p className="detail-explore__card-description">{card.text}</p>
                <RegionLink href={card.href} region="in" className="detail-explore__btn">
                  {card.buttonText}
                </RegionLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Final CTA Section ===== */}
      <CTA
        region="in"
        title={data.finalCta.h2}
        description={data.finalCta.text}
        buttonText={data.finalCta.buttonText}
      />
    </>
  );
}
