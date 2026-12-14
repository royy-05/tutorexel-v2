export interface HomeschoolingGlanceItem {
  label: string;
  value: string;
}

export interface HomeschoolingSubjectCard {
  id: "maths" | "english" | "science" | "music";
  title: string;
  intro: string;
  bullets: string[];
  howWeTeachIt: string;
}

export interface HomeschoolingRuleItem {
  label: string;
  description: string;
}

export interface HomeschoolingFocusItem {
  label: string;
  description: string;
}

export interface HomeschoolingSetupCard {
  title: string;
  description: string;
}

export interface HomeschoolingStep {
  title: string;
  timing: string;
  description: string;
}

export interface HomeschoolingAssessmentItem {
  title?: string;
  description: string;
}

export interface HomeschoolingHelpTile {
  title: string;
  description: string;
  href?: string;
  icon: "exam" | "subjects" | "music" | "medal";
}

export interface HomeschoolingFaqItem {
  question: string;
  answer: string;
}

export interface HomeschoolingCopy {
  breadcrumbLabel: string;
  eyebrow: string;
  h1Prefix: string;
  h1Highlight?: string;
  h1Suffix?: string;
  intro: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  glanceHeading: string;
  glanceItems: HomeschoolingGlanceItem[];
  subjectsSection: {
    heading: string;
    intro: string;
    howWeTeachLabel: string;
    cards: HomeschoolingSubjectCard[];
  };
  rulesSection: {
    heading: string;
    intro: string;
    listHeading: string;
    items: HomeschoolingRuleItem[];
    noteLabel: string;
    note: string;
  };
  waysSection: {
    heading: string;
    intro: string;
    focusHeading: string;
    focusItems: HomeschoolingFocusItem[];
    setups: HomeschoolingSetupCard[];
  };
  stepsSection: {
    heading: string;
    intro: string;
    steps: HomeschoolingStep[];
  };
  progressSection: {
    heading: string;
    intro: string;
    items: HomeschoolingAssessmentItem[];
    noteLabel?: string;
    note: string;
    ctaLabel: string;
  };
  helpSection: {
    heading: string;
    allSubjectsLabel: string;
    tiles: HomeschoolingHelpTile[];
  };
  faqSection: {
    heading: string;
    intro: string;
    whatsappButtonLabel: string;
    items: HomeschoolingFaqItem[];
  };
  finalCta: {
    heading: string;
    description: string;
    bookLabel: string;
    badges: [string, string];
  };
  countryName: string;
}
