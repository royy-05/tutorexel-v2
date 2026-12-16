import type { HomeschoolingCopy } from "./homeschooling-types";

export const HOMESCHOOLING_US_COPY: HomeschoolingCopy = {
  breadcrumbLabel: "Homeschooling",
  eyebrow: "Homeschooling Support",
  h1Prefix: "Online ",
  h1Highlight: "Homeschool Tutoring",
  h1Suffix: " in the US That Lightens Your Week",
  intro:
    "You know your child best. Our homeschool tutors handle the subjects that take the most time: the Math that looks nothing like it did when you were in school, the essay feedback, the Science labs. Live online lessons for Grades 2 to 10, matched to state standards, with a record of progress every term.",
  primaryCtaLabel: "Book a Free Assessment",
  secondaryCtaLabel: "Try a Free Lesson",
  glanceHeading: "Homeschooling at a Glance",
  glanceItems: [
    {
      label: "Who it's for",
      value:
        "Homeschooled students in Grades 2 to 10, whether you use a boxed curriculum, mix resources or learn by interest.",
    },
    {
      label: "Subjects",
      value: "Math, English and Science, plus Piano and Guitar",
    },
    {
      label: "Format",
      value:
        "Live one-hour lessons online, one-on-one or in a small group of up to 4. Every lesson comes with an eBook and quizzes.",
    },
    {
      label: "Commitment",
      value: "Billed monthly. No long-term contract, and you can cancel with 2 weeks' notice.",
    },
  ],
  subjectsSection: {
    heading: "Homeschool Subjects: Pick One or Build a Week",
    intro:
      "Use a homeschool tutor for the subject you dread, or all three. Each one runs as its own yearly program of 40 lessons, matched to state standards.",
    howWeTeachLabel: "How we teach it",
    cards: [
      {
        id: "maths",
        title: "Math",
        intro:
          "The homeschool subject most parents want a hand with. Lessons build step by step, so a gap from last year gets fixed, not carried forward.",
        bullets: [
          "Number sense, fractions, decimals and percents",
          "Algebra, measurement, geometry and data",
          "Word problems and reasoning, not just drills",
        ],
        howWeTeachIt:
          "The teacher explains on screen, the student tries it right away, and a short quiz shows what stuck. Two more quizzes go home for the week.",
      },
      {
        id: "english",
        title: "English",
        intro:
          "Reading, writing, spelling and grammar, taught together so each one helps the others.",
        bullets: [
          "Reading for meaning, with books and short texts",
          "Story, opinion and informational writing",
          "Spelling patterns, punctuation and sentence building",
        ],
        howWeTeachIt:
          "Students write during the lesson, and the teacher gives feedback on the one change that will improve the piece most. You aren't left grading essays on a Sunday night.",
      },
      {
        id: "science",
        title: "Science",
        intro:
          "Curious kids ask big questions. We pair them with a teacher who can answer and a plan that covers the full course.",
        bullets: [
          "Life, physical and earth science",
          "Space and weather",
          "Asking questions, testing ideas and explaining results",
        ],
        howWeTeachIt:
          "Short demonstrations, simple at-home activities using kitchen items, and quizzes that check the thinking behind the answer.",
      },
      {
        id: "music",
        title: "Piano and Guitar",
        intro:
          "Music fits well into a flexible school week, and it's a good change of pace between subjects.",
        bullets: [
          "Beginner to confident player",
          "Reading music, chords and rhythm",
          "Short, regular practice goals",
        ],
        howWeTeachIt:
          "Live one-on-one lessons with simple pieces the student actually wants to play, and a small goal to practice each week.",
      },
    ],
  },
  rulesSection: {
    heading: "Homeschooling in the US: Every State Sets Its Own Rules",
    intro:
      "Homeschooling is legal in all 50 states, and there's no single national rule. Your state decides what you must do, from nothing at all to filing paperwork, testing or keeping records. Always check your state department of education website for current requirements. We can't give legal advice or file anything for you. What we can do is give you live lessons, quizzes and written reports that sit alongside your learning plan.",
    listHeading: "What states usually ask for",
    items: [
      {
        label: "No notice needed",
        description:
          "Some states ask for no notification to the school district or any state agency.",
      },
      {
        label: "Notice only",
        description: "Some states ask you to tell your local school district.",
      },
      {
        label: "Notice plus progress checks",
        description:
          "Some also ask for test scores or an evaluation of your child's progress.",
      },
      {
        label: "More oversight",
        description:
          "A few add curriculum approval, parent qualifications or visits from officials.",
      },
    ],
    noteLabel: "Note",
    note: "The Home School Legal Defense Association (HSLDA) and your state's homeschool groups keep state-by-state summaries that are a good place to start.",
  },
  waysSection: {
    heading: "One Program, Many Ways to Homeschool",
    intro: "Every family does it differently. Here are four common setups.",
    focusHeading: "Focus list",
    focusItems: [
      {
        label: "One subject only",
        description:
          "Keep everything else as you like it, and hand Math (or English or Science) to a teacher.",
      },
      {
        label: "A full core week",
        description:
          "Math, English and Science with us, and the afternoons free for projects, sports and your own interests.",
      },
      {
        label: "Catching up or moving ahead",
        description:
          "Start from where your child really is, not from the grade on the calendar.",
      },
      {
        label: "Preparing for state tests or school",
        description:
          "Build skills for state assessments or a move back into a classroom.",
      },
    ],
    setups: [
      {
        title: "Setup 1: You use a boxed curriculum",
        description:
          "Tell us what you use. Our lessons run alongside it, and the quizzes help you see which topics need another look.",
      },
      {
        title: "Setup 2: You mix and match",
        description:
          "Our yearly program gives a clear spine, so nothing important gets missed while you add your own books, field trips and projects.",
      },
      {
        title: "Setup 3: Your child learns in a small group",
        description:
          "Groups are capped at 4. It's a chance to talk, ask questions and work with other kids, which many homeschooled students enjoy.",
      },
    ],
  },
  stepsSection: {
    heading: "How We Get Started",
    intro: "No big forms or set start dates to wait for.",
    steps: [
      {
        title: "Step 1: Free assessment",
        timing: "Week 1",
        description:
          "A short, friendly check shows where your child is strong and what needs work. It's not a test they can fail.",
      },
      {
        title: "Step 2: Pick your plan",
        timing: "Week 1",
        description:
          "Choose the subjects, one-on-one or small group, and times that suit your routine.",
      },
      {
        title: "Step 3: Learn live",
        timing: "Every week",
        description:
          "One-hour lessons online. Each comes with an eBook for review, a quiz in class and two to take home.",
      },
      {
        title: "Step 4: Review each term",
        timing: "Every 10 lessons",
        description:
          "A mock test and a written report show how your child is going, and what to do next.",
      },
    ],
  },
  progressSection: {
    heading: "Know How Your Child Is Going, Without the Guesswork",
    intro:
      "When you're the parent and the teacher, it's hard to tell if things are really sinking in. Our program gives you something clear to look at, all in one place: lessons, eBooks, practice, tests and reports.",
    items: [
      {
        title: "Lesson quizzes",
        description: "One in class and two at home for every lesson, so gaps show up early.",
      },
      {
        title: "Term mock test",
        description:
          "Taken after every 10 lessons. It gives a real picture of the term's learning.",
      },
      {
        title: "Term report",
        description:
          "A written summary for parents of strengths, what to work on and next steps.",
      },
      {
        title: "One portal",
        description:
          "eBooks, practice and results in one login, instead of scattered across apps.",
      },
    ],
    note: "Reports are our own progress records. If your state asks for a portfolio, evaluation or test scores, check what it accepts.",
    ctaLabel: "See Where Your Child Is Now",
  },
  helpSection: {
    heading: "More Ways We Can Help",
    allSubjectsLabel: "All Subjects",
    tiles: [
      {
        title: "State Test Practice",
        description:
          "Practice for state assessments such as STAAR and CAASPP, if your child will sit one.",
        href: "/exam-prep/state-tests",
        icon: "exam",
      },
      {
        title: "Grade-by-Grade Math, English and Science",
        description: "Browse the topics for your child's grade, from Grade 2 to Grade 10.",
        href: "/subjects",
        icon: "subjects",
      },
      {
        title: "Piano and Guitar",
        description: "Live music lessons that fit around your week.",
        href: "/co-curricular",
        icon: "music",
      },
    ],
  },
  faqSection: {
    heading: "Homeschooling Questions From Parents",
    intro: "Still have questions? Message us on WhatsApp and a real person will reply.",
    whatsappButtonLabel: "Message Us on WhatsApp",
    items: [
      {
        question: "Is TutorExel a homeschool curriculum or a school?",
        answer:
          "No. We're an online homeschool tutoring program. You stay in charge of your child's education and any state paperwork, and we teach live lessons in Math, English and Science (plus music) matched to state standards.",
      },
      {
        question: "Do you file anything with our state?",
        answer:
          "No. Any notice, testing or record-keeping is handled by you, under your state's rules. Check your state department of education website for the current steps.",
      },
      {
        question: "Can we use TutorExel for just one subject?",
        answer:
          "Yes. Many families start with Math and add more later. You pay monthly for the lessons you take, and you can cancel with 2 weeks' notice.",
      },
      {
        question: "Will it work with the homeschool curriculum we use?",
        answer:
          "Most likely. Our lessons follow state standards, so they sit alongside nearly any approach. Tell us what you use and we'll suggest where we can help most.",
      },
      {
        question: "My child is behind in one area and ahead in another. Is that okay?",
        answer:
          "Completely. Homeschooling doesn't tie students to one grade level, and neither do we. Start with a free assessment and we'll work from where your child really is.",
      },
    ],
  },
  finalCta: {
    heading: "Ready to Start Homeschool Tutoring?",
    description:
      "Join American families who trust TutorExel with their child's homeschool learning. Book a free trial class today. No credit card needed.",
    bookLabel: "Book Online Now",
    badges: ["Qualified teachers", "Curriculum aligned"],
  },
  countryName: "United States",
};
