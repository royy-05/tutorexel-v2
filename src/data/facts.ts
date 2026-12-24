/**
 * Central source of truth for core TutorExel facts shared across
 * homepage copy and trust blocks (AU, US, CA, NZ).
 */
export const TUTOREXEL_FACTS = {
  maxGroupSize: 4,
  rating: "4.9/5",
  improvedGrades: "95%",
  studentsTaught: "+9k",
  replyTime: "within 24 hours",
  cancelNotice: "2 weeks' notice",
  lessonsPerMonth: 4,
  lessonDurationLabel: "1-hour",
} as const;
