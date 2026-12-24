import { TUTOREXEL_FACTS } from "@/data/facts";
import { type RegionCode } from "@/data/regions";
import "./HowLessonsWork.css";

export interface HowLessonsWorkProps {
  region: RegionCode;
}

const LESSON_FACT_ITEMS = [
  `Small groups of up to ${TUTOREXEL_FACTS.maxGroupSize}`,
  "Monthly progress report",
  `${TUTOREXEL_FACTS.rating} parent rating`,
  `${TUTOREXEL_FACTS.improvedGrades} of students improved grades`,
  `Replies ${TUTOREXEL_FACTS.replyTime}`,
  `Cancel with ${TUTOREXEL_FACTS.cancelNotice}`,
];

export default function HowLessonsWork({ region }: HowLessonsWorkProps) {
  if (region === "in") {
    return null;
  }

  return (
    <section className="how-lessons-work" aria-label="How lessons work">
      <div className="container">
        <div className="how-lessons-work__inner">
          <div className="how-lessons-work__header">
            <p className="how-lessons-work__eyebrow">Key Facts</p>
            <h2 className="how-lessons-work__title">How Lessons Work</h2>
          </div>
          <div className="how-lessons-work__grid">
            {LESSON_FACT_ITEMS.map((item) => (
              <div key={item} className="how-lessons-work__item">
                <span className="how-lessons-work__icon" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <p className="how-lessons-work__text">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
