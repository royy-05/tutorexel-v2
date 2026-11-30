export interface InExamPrepPageData {
  slug: string;
  badge: string;
  title: string;
  heading: string;
  subheading: string;
  targetClasses: string;
  coverageHeading: string;
  coverageSummary: string;
  coverageItems: string[];
  preparationHeading: string;
  preparationPillars: {
    title: string;
    description: string;
  }[];
  suitabilityText: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const IN_EXAM_PREP_DATA: Record<string, InExamPrepPageData> = {
  "school-exams": {
    slug: "school-exams",
    badge: "Core School Assessments",
    title: "School Exam Preparation",
    heading: "Targeted School Exam Preparation for Indian Students",
    subheading: "Structured periodic test, half-yearly and annual exam preparation covering CBSE and ICSE curricula in live interactive classes.",
    targetClasses: "Classes 2 to 10",
    coverageHeading: "Comprehensive School Exam Coverage",
    coverageSummary: "Our school exam preparation is designed around the continuous assessment cycles used across Indian schools.",
    coverageItems: [
      "Periodic unit tests and chapter-end formative assessments",
      "Half-yearly mid-term examinations and syllabus revision",
      "Annual summative examinations and full-syllabus mock tests",
      "Chapter-wise practice tests with step-by-step marking rubrics",
    ],
    preparationHeading: "How TutorExel Prepares Your Child",
    preparationPillars: [
      {
        title: "Live Interactive Subject Classes",
        description: "Engaging 1-on-1 and small group live online lessons in Maths, English and Science aligned directly with CBSE and ICSE textbooks.",
      },
      {
        title: "Chapter-Wise Diagnostic Tests",
        description: "Frequent short milestone tests to identify concept gaps early before school evaluations take place.",
      },
      {
        title: "Structured Revision Schedules",
        description: "Intensive revision cycles ahead of term exams, revisiting high-weightage chapters and standard problem types.",
      },
      {
        title: "Detailed Progress Reports",
        description: "Clear performance analytics and teacher feedback after every assessment so parents stay informed.",
      },
    ],
    suitabilityText: "Ideal for students in Classes 2 to 10 seeking structured homework help, regular revision and higher confidence in school unit tests and term exams.",
    faqs: [
      {
        question: "How does TutorExel align with my child's school test schedule?",
        answer: "Our teachers review each student's school calendar and upcoming chapter tests to prioritize relevant units during live sessions.",
      },
      {
        question: "Do you cover both CBSE and ICSE syllabus formats?",
        answer: "Yes. We offer distinct curriculum pathways for CBSE and ICSE, ensuring question types and explanation depths match the respective board guidelines.",
      },
      {
        question: "Are mock exam papers provided before half-yearly and final exams?",
        answer: "Yes. Students complete timed mock papers designed around school question formats to build speed, accuracy and answer presentation skills.",
      },
      {
        question: "What subjects are included in school exam preparation?",
        answer: "Our core programmes cover Mathematics, Science and Environmental Studies, and English language and literature.",
      },
      {
        question: "Can parents track performance and improvement?",
        answer: "Yes. Parents receive regular session summaries, assessment reports and direct updates on mastery of individual topics.",
      },
    ],
  },
  "olympiad": {
    slug: "olympiad",
    badge: "Competitive Aptitude",
    title: "Olympiad Preparation",
    heading: "Rigorous Olympiad Preparation in Maths, Science & English",
    subheading: "Develop higher-order thinking, logical deduction and competitive exam speed with specialized live tutoring and timed mock tests.",
    targetClasses: "Classes 2 to 10",
    coverageHeading: "Key Areas Covered in Olympiad Coaching",
    coverageSummary: "Our Olympiad training builds analytical competence beyond conventional school questions.",
    coverageItems: [
      "Advanced mathematical reasoning and non-routine problem solving",
      "Applied science concepts and everyday scientific inquiry",
      "Advanced English grammar, vocabulary nuances and reading comprehension",
      "Verbal and non-verbal logical reasoning, patterns and spatial puzzles",
    ],
    preparationHeading: "Our Olympiad Training Methodology",
    preparationPillars: [
      {
        title: "Concept Depth Beyond Standard Syllabi",
        description: "Going beyond rote formulas to teach the underlying logic and multi-step deduction required for competitive contests.",
      },
      {
        title: "Integrated Logical Reasoning",
        description: "Dedicated reasoning worksheets that train pattern recognition, series completion, coding-decoding and spatial thinking.",
      },
      {
        title: "Timed Mock Contests",
        description: "Full-length timed practice tests replicating competitive exam conditions to build stamina and time management.",
      },
      {
        title: "Personalised Doubt Resolution",
        description: "Live 1-on-1 explanation of tricky questions so students understand multiple solving approaches.",
      },
    ],
    suitabilityText: "Recommended for students in Classes 2 to 10 who show curiosity for challenging problems and want to compete in national and international talent evaluations.",
    faqs: [
      {
        question: "What subjects are included in Olympiad preparation?",
        answer: "We prepare students for Mathematics, Science, English, and general logical and analytical reasoning.",
      },
      {
        question: "When should my child begin preparing for Olympiad tests?",
        answer: "Starting 3 to 6 months before competition dates allows steady concept mastery without interfering with school routines.",
      },
      {
        question: "Does Olympiad preparation help regular school performance?",
        answer: "Yes. Strong conceptual clarity and logical reasoning gained in Olympiad practice make school chapter assessments easier and faster to solve.",
      },
      {
        question: "Are practice papers with step-by-step solutions provided?",
        answer: "Yes. Students receive curated problem sets and mock papers with detailed explanations for each solution method.",
      },
      {
        question: "Do you cater to beginners who have never taken an Olympiad?",
        answer: "Yes. We assess current skill levels and introduce reasoning concepts gradually, building confidence through level-appropriate challenges.",
      },
    ],
  },
  "school-entrance": {
    slug: "school-entrance",
    badge: "School Admission Prep",
    title: "School Entrance Preparation",
    heading: "Comprehensive School Entrance & Admission Test Preparation",
    subheading: "Tailored coaching for admission assessments in Mathematics, English language and general mental aptitude for Classes 5 to 9.",
    targetClasses: "Classes 5 to 9",
    coverageHeading: "Syllabus Areas for School Entrance Tests",
    coverageSummary: "Structured preparation focusing on core competencies evaluated during competitive school entrance evaluations.",
    coverageItems: [
      "Fundamental and applied Mathematics including word problems and data interpretation",
      "English reading comprehension, vocabulary, essay writing and functional grammar",
      "General intelligence, numerical series and logical reasoning",
      "Interview orientation and confidence-building communication practice",
    ],
    preparationHeading: "How We Support Entrance Aspirants",
    preparationPillars: [
      {
        title: "Diagnostic Baseline Assessment",
        description: "Pinpointing specific subject gaps in prerequisite concepts before initiating targeted entrance drills.",
      },
      {
        title: "Focused Written Expression",
        description: "Training students to write coherent paragraphs, essays and descriptive passages under examination conditions.",
      },
      {
        title: "Simulated Entrance Papers",
        description: "Full-length timed test simulations that train accuracy under pressure and familiarise students with diverse paper patterns.",
      },
      {
        title: "Structured Parent Consultations",
        description: "Regular academic counseling and strategy sessions to align preparation milestones with admission schedules.",
      },
    ],
    suitabilityText: "Designed for students in Classes 5 to 9 preparing for admissions into selective boarding schools, day academies and merit-based institutions.",
    faqs: [
      {
        question: "What grades do you support for school entrance exams?",
        answer: "Our school entrance training is focused on students in Classes 5 to 9 aiming for lateral entry into competitive schools.",
      },
      {
        question: "How do you prepare students for English writing requirements?",
        answer: "We focus on grammar accuracy, vocabulary enhancement and structured essay composition with constructive teacher feedback.",
      },
      {
        question: "Are timed mock tests included in the programme?",
        answer: "Yes. Regular timed mocks help students build speed and manage exam anxiety effectively.",
      },
      {
        question: "How many sessions per week are recommended for entrance prep?",
        answer: "Most students take 2 to 3 sessions per week to cover Maths, English and mental aptitude comfortably.",
      },
      {
        question: "Can we start preparation mid-academic year?",
        answer: "Yes. We offer flexible onboarding following an initial diagnostic test to map remaining preparation months.",
      },
    ],
  },
  "competitive-foundation": {
    slug: "competitive-foundation",
    badge: "Advanced Foundations",
    title: "Competitive Foundation",
    heading: "Competitive Foundation Programme for Classes 5 to 10",
    subheading: "Build early conceptual depth in higher-order Mathematics and Science logic, preparing students for future senior competitive examinations.",
    targetClasses: "Classes 5 to 10",
    coverageHeading: "Core Pillars of the Foundation Curriculum",
    coverageSummary: "Bridging school textbook learning with advanced analytical and mathematical applications.",
    coverageItems: [
      "Higher-order mathematical thinking and algebraic modeling",
      "Scientific methodology, physics intuition and chemical formula mastery",
      "Logical deduction, critical analysis and structured reasoning",
      "Multi-concept integrated problem solving across chapters",
    ],
    preparationHeading: "The TutorExel Foundation Approach",
    preparationPillars: [
      {
        title: "Beyond-Curriculum Concept Depth",
        description: "Introducing core scientific and mathematical ideas with mathematical rigor that deepens school comprehension.",
      },
      {
        title: "Analytical Problem Solving",
        description: "Training students to decompose complex multi-step problems into clear, solvable logical components.",
      },
      {
        title: "Diagnostic Milestone Tracking",
        description: "Regular formative assessments that test concept retention, application agility and problem-solving efficiency.",
      },
      {
        title: "Supportive Mentorship",
        description: "Passionate educators who nurture genuine intellectual curiosity while reinforcing disciplined study habits.",
      },
    ],
    suitabilityText: "Best suited for students in Classes 5 to 10 who have strong school fundamentals and want an academic challenge that prepares them for future competitive journeys.",
    faqs: [
      {
        question: "Is this programme suitable alongside regular school studies?",
        answer: "Yes. The foundation programme complements school learning by deepening understanding of school topics without creating cognitive overload.",
      },
      {
        question: "What classes can enroll in Competitive Foundation?",
        answer: "The programme is specifically structured for students in Classes 5 to 10.",
      },
      {
        question: "Does the curriculum align with CBSE and ICSE boards?",
        answer: "Yes. It takes core topics from both boards and extends them with challenging, analytical problem sets.",
      },
      {
        question: "How are classes conducted?",
        answer: "Classes are conducted live online with interactive digital whiteboards and small batches for maximum student participation.",
      },
      {
        question: "Do students receive chapter notes and reference problem sets?",
        answer: "Yes. Comprehensive chapter revision notes and graded practice sets from basic to advanced levels are provided.",
      },
    ],
  },
  "scholarship": {
    slug: "scholarship",
    badge: "Merit Assessments",
    title: "Scholarship Test Preparation",
    heading: "Scholarship & Merit Assessment Preparation in India",
    subheading: "Specialized coaching in quantitative ability, verbal logic and comprehensive mock testing for merit scholarship evaluations.",
    targetClasses: "Classes 4 to 10",
    coverageHeading: "Scholarship Preparation Focus Areas",
    coverageSummary: "Targeted training across core evaluation parameters used in merit-based student scholarship assessments.",
    coverageItems: [
      "Speed and mental calculation strategies in Mathematics",
      "Verbal ability, reading comprehension and linguistic precision",
      "Non-verbal logic, abstract reasoning and analytical puzzles",
      "Timed full-length mock evaluations under test conditions",
    ],
    preparationHeading: "Our Scholarship Training Methodology",
    preparationPillars: [
      {
        title: "Comprehensive Curriculum Review",
        description: "Strengthening all fundamental concepts in Maths and English to ensure no basic questions are missed.",
      },
      {
        title: "Speed and Accuracy Drills",
        description: "Techniques for eliminating options, mental estimation and rapid calculation to maximize scores within time limits.",
      },
      {
        title: "Timed Mock Assessments",
        description: "Simulating authentic test conditions to help students master question pacing and minimize negative marking risk.",
      },
      {
        title: "Actionable Feedback Reports",
        description: "Detailed question-by-question breakdown showing time spent per question and specific topics needing revision.",
      },
    ],
    suitabilityText: "Recommended for motivated students in Classes 4 to 10 seeking academic scholarships, talent awards and fee concessions at top schools.",
    faqs: [
      {
        question: "What class levels are covered for scholarship preparation?",
        answer: "We support students in Classes 4 to 10 aiming for merit scholarships and talent recognition assessments.",
      },
      {
        question: "What subjects are emphasized in scholarship tests?",
        answer: "Scholarship tests typically emphasize Mathematics, English reading and grammar, and general mental ability and reasoning.",
      },
      {
        question: "How do you help students improve test-taking speed?",
        answer: "We teach systematic mental arithmetic techniques, question triage strategies, and provide regular timed sectional quizzes.",
      },
      {
        question: "Are mock tests included in the course?",
        answer: "Yes. Students take multiple full-length timed mock tests with comprehensive answer keys and performance analysis.",
      },
      {
        question: "How do we book an initial evaluation?",
        answer: "You can book a free diagnostic assessment on our website to identify your child's baseline score and suitable learning plan.",
      },
    ],
  },
};
