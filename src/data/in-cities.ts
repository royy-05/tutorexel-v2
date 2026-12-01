export interface InCityData {
  slug: string;
  name: string;
  state: string;
  shortDesc: string;
  angleHeading: string;
  angleText: string;
  localFact: string;
  highlights: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const IN_CITIES: InCityData[] = [
  {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    state: "National Capital Region",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 across Delhi NCR.",
    angleHeading: "CBSE and ICSE Online Tutoring Across Delhi NCR",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Delhi NCR, aligned with CBSE and ICSE curricula.",
    localFact: "Families across Delhi NCR can attend live 60-minute classes from home on Indian Standard Time, with separate CBSE and ICSE pathways.",
    highlights: [
      "CBSE and ICSE curriculum-aligned Maths, English and Science for Classes 2 to 10",
      "Small group batches of 4 to 6 students or 1-on-1 online classes",
      "60-minute live interactive sessions with doubt solving and chapter practice",
      "Diagnostic assessment and regular progress updates for parents",
    ],
    faqs: [
      {
        question: "Which boards and classes do you cover for students in Delhi NCR?",
        answer: "We support CBSE and ICSE students from Classes 2 to 10 across Maths, English and Science, including Science/EVS in Classes 2 to 5.",
      },
      {
        question: "What batch formats are available for Delhi NCR families?",
        answer: "Families can choose Group Classes with 4 to 6 students per batch or personalised One-to-One Classes, each 60 minutes long.",
      },
      {
        question: "How do we start online tutoring in Delhi NCR?",
        answer: "You can book a free assessment or a free trial class online so our teachers can understand your child's current learning level.",
      },
    ],
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Mumbai.",
    angleHeading: "Structured Online Tutoring for Mumbai Students",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Mumbai, aligned with CBSE and ICSE curricula.",
    localFact: "Students in Mumbai join live interactive 60-minute sessions from home in Indian Standard Time without travel between school and tuition.",
    highlights: [
      "CBSE and ICSE curriculum alignment across Classes 2 to 10",
      "Core focus across Mathematics, English and Science",
      "Group batches of 4 to 6 students or dedicated One-to-One Classes",
      "School exam preparation alongside regular chapter practice and feedback",
    ],
    faqs: [
      {
        question: "Do you teach both CBSE and ICSE students in Mumbai?",
        answer: "Yes. We provide separate CBSE and ICSE curriculum pathways across Maths, English and Science for Classes 2 to 10.",
      },
      {
        question: "Can Mumbai students join for a single subject or multiple subjects?",
        answer: "Yes. Students can enrol in Group Classes per subject, One-to-One Classes, or the three-subject Premium Plan for Maths, English and Science.",
      },
      {
        question: "Are timings scheduled in Indian Standard Time for Mumbai learners?",
        answer: "Yes. All live batches and one-to-one sessions run on Indian Standard Time around school hours.",
      },
    ],
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Bengaluru.",
    angleHeading: "Concept Clarity in Maths, English and Science for Bengaluru Students",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Bengaluru, supporting CBSE and ICSE school learners.",
    localFact: "Bengaluru students join live 60-minute online lessons designed around clear explanations, interactive practice and regular chapter revision.",
    highlights: [
      "Maths, English and Science tutoring aligned with CBSE and ICSE boards",
      "Small groups of 4 to 6 students or 1-on-1 live online classes",
      "60-minute classes with live doubt solving and guided problem solving",
      "Foundational reasoning and Olympiad support alongside school coursework",
    ],
    faqs: [
      {
        question: "How large are group batches for Bengaluru students?",
        answer: "Group Classes have 4 to 6 students per batch, and families can also choose One-to-One Classes for dedicated individual focus.",
      },
      {
        question: "Which subjects can Bengaluru students study on TutorExel?",
        answer: "Students in Classes 2 to 10 can study Maths, English and Science, with Science/EVS covered for Classes 2 to 5.",
      },
      {
        question: "Can Bengaluru students try a class before enrolling?",
        answer: "Yes. Parents can book a free trial class or book a free diagnostic assessment before selecting a plan.",
      },
    ],
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Hyderabad.",
    angleHeading: "Structured Online Tuition for Hyderabad Students",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Hyderabad, aligned with CBSE and ICSE syllabi.",
    localFact: "Students across Hyderabad attend 60-minute live online classes with teacher-led concept instruction and regular progress feedback.",
    highlights: [
      "CBSE and ICSE pathways in Maths, English and Science for Classes 2 to 10",
      "Diagnostic assessment to identify current strengths and gaps",
      "Guided chapter practice, periodic test revision and doubt solving",
      "Choice of 4 to 6 student group batches or One-to-One Classes",
    ],
    faqs: [
      {
        question: "How is a Hyderabad student's progress tracked?",
        answer: "Teachers conduct regular chapter checks and provide diagnostic feedback and progress updates to parents.",
      },
      {
        question: "Do you cover English alongside Maths and Science in Hyderabad?",
        answer: "Yes. English is a core subject across Classes 2 to 10, covering grammar, reading comprehension and structured writing.",
      },
      {
        question: "How long is each online class for Hyderabad learners?",
        answer: "Each live online session runs for 60 minutes, with Group Plans offering 8 live classes a month per subject.",
      },
    ],
  },
  {
    slug: "chandigarh",
    name: "Chandigarh",
    state: "Union Territory",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Chandigarh.",
    angleHeading: "Live Online School Tutoring in Chandigarh",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Chandigarh, aligned with CBSE and ICSE school curricula.",
    localFact: "Chandigarh students attend live interactive classes online from home with structured curriculum alignment across primary and secondary classes.",
    highlights: [
      "Full coverage of CBSE and ICSE Maths, English and Science (Classes 2 to 10)",
      "Support for periodic school tests, half-yearly and annual exams",
      "Live doubt clearing and guided practice during every 60-minute session",
      "Small group batches of 4 to 6 students or 1-on-1 tutoring",
    ],
    faqs: [
      {
        question: "Do you cover primary classes as well as higher classes in Chandigarh?",
        answer: "Yes. Programmes cover Classes 2 to 10, including Science/EVS in Classes 2 to 5 and Science in Classes 6 to 10.",
      },
      {
        question: "Are lessons aligned with CBSE and ICSE school exams in Chandigarh?",
        answer: "Yes. Teachers align topic pacing and revision practice with CBSE and ICSE school assessment patterns.",
      },
      {
        question: "Can Chandigarh students join a free assessment first?",
        answer: "Yes. Families can book a free diagnostic assessment to evaluate Maths, English and Science foundations before enrolling.",
      },
    ],
  },
  {
    slug: "mohali",
    name: "Mohali",
    state: "Punjab",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Mohali.",
    angleHeading: "Personalised Online Tutoring for Mohali Students",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Mohali, supporting both CBSE and ICSE learners.",
    localFact: "Mohali families can schedule live 60-minute classes on Indian Standard Time with clear progress updates and structured exam practice.",
    highlights: [
      "CBSE and ICSE aligned Maths, English and Science for Classes 2 to 10",
      "Structured school exam preparation for periodic and annual tests",
      "Interactive 60-minute classes with live teacher feedback",
      "Group Classes (4 to 6 students) or personalised One-to-One Classes",
    ],
    faqs: [
      {
        question: "How are parents updated on progress in Mohali?",
        answer: "Parents receive progress feedback based on class participation, chapter practice and diagnostic evaluations.",
      },
      {
        question: "Do Mohali batches follow both CBSE and ICSE curricula?",
        answer: "Yes. Students can choose either the CBSE or ICSE pathway for their class level from Class 2 to Class 10.",
      },
      {
        question: "How can Mohali families get started?",
        answer: "Book a free trial class or a free assessment online to match your child to the right class and board.",
      },
    ],
  },
  {
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Pune.",
    angleHeading: "Live CBSE and ICSE Online Tutoring in Pune",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Pune, aligned with CBSE and ICSE school boards.",
    localFact: "Pune learners can attend after-school or weekend live online sessions in Indian Standard Time from home.",
    highlights: [
      "Comprehensive Maths, English and Science tuition for Classes 2 to 10",
      "Separate curriculum support for CBSE and ICSE students",
      "Interactive 60-minute lessons focused on concept understanding",
      "Options for small Group Classes (4 to 6 students) or One-to-One Classes",
    ],
    faqs: [
      {
        question: "Can Pune students choose convenient batch timings?",
        answer: "Yes. Sessions run across weekday evening and weekend slots in Indian Standard Time.",
      },
      {
        question: "Are both CBSE and ICSE boards supported in Pune?",
        answer: "Yes. We teach dedicated CBSE and ICSE topics in Maths, English and Science across Classes 2 to 10.",
      },
      {
        question: "How do teachers help Pune students who find Maths difficult?",
        answer: "Teachers break topics into clear step-by-step concepts and provide guided practice and live doubt solving in small groups or 1-on-1.",
      },
    ],
  },
  {
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Chennai.",
    angleHeading: "Conceptual Online Learning for Chennai Students",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Chennai, following CBSE and ICSE curricula.",
    localFact: "Chennai students join live 60-minute online sessions focused on foundational clarity in Mathematics, English and Science.",
    highlights: [
      "Step-by-step Mathematics, Science and English coverage for Classes 2 to 10",
      "CBSE and ICSE aligned lesson progression and school test practice",
      "Foundation and Olympiad-style problem solving alongside school studies",
      "Group Classes (4 to 6 students) or individual One-to-One Classes",
    ],
    faqs: [
      {
        question: "How does TutorExel focus on concept clarity for Chennai students?",
        answer: "Teachers explain why formulas and rules work before moving into guided practice and chapter exercises.",
      },
      {
        question: "Is Olympiad preparation included alongside school tuition in Chennai?",
        answer: "We offer dedicated Olympiad preparation covering reasoning and higher-order thinking in Maths, Science and English.",
      },
      {
        question: "Are live classes interactive for Chennai students?",
        answer: "Yes. Both Group Classes (4 to 6 students) and One-to-One Classes allow students to ask questions and solve problems live.",
      },
    ],
  },
  {
    slug: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Kolkata.",
    angleHeading: "ICSE and CBSE Online Tuition in Kolkata",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Kolkata, supporting both ICSE and CBSE learners.",
    localFact: "Kolkata students access structured ICSE and CBSE instruction across English, Mathematics and Science in live 60-minute online sessions.",
    highlights: [
      "Dedicated ICSE and CBSE pathways for Classes 2 to 10",
      "English comprehension, grammar and structured writing support",
      "Mathematics and Science lessons aligned with school progression",
      "Small groups of 4 to 6 students or 1-on-1 personalised sessions",
    ],
    faqs: [
      {
        question: "Do you offer dedicated ICSE tuition for Kolkata students?",
        answer: "Yes. We cover ICSE topics in Maths, English and Science across Classes 2 to 10 alongside our CBSE pathways.",
      },
      {
        question: "How do you support English skills for students in Kolkata?",
        answer: "Lessons cover reading comprehension, grammar accuracy, vocabulary usage and structured composition.",
      },
      {
        question: "Do Kolkata classes help with school periodic and annual exams?",
        answer: "Yes. Revision sessions and mock practice are structured around school periodic, half-yearly and annual assessments.",
      },
    ],
  },
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Ahmedabad.",
    angleHeading: "Structured Chapter Practice Online in Ahmedabad",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Ahmedabad, aligned with CBSE and ICSE curricula.",
    localFact: "Ahmedabad students follow structured chapter-by-chapter live sessions with diagnostic feedback and regular practice.",
    highlights: [
      "Chapter-wise topic coverage aligned with CBSE and ICSE schools",
      "Strong focus on Maths problem solving, English and Science fundamentals",
      "Initial diagnostic assessment and regular parent progress updates",
      "60-minute Group Classes (4 to 6 students) or One-to-One Classes",
    ],
    faqs: [
      {
        question: "How do chapter practice exercises help Ahmedabad students?",
        answer: "Structured exercises reinforce classroom explanations step by step before moving on to the next topic.",
      },
      {
        question: "Can parents in Ahmedabad track learning progress?",
        answer: "Yes. Families receive regular progress updates and assessment feedback across covered topics.",
      },
      {
        question: "What classes are covered in Ahmedabad?",
        answer: "Live online tuition covers Classes 2 to 10 across Maths, English and Science (with Science/EVS for Classes 2 to 5).",
      },
    ],
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Jaipur.",
    angleHeading: "School Exam Preparation and Subject Clarity in Jaipur",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Jaipur, supporting CBSE and ICSE students.",
    localFact: "Jaipur families can access CBSE and ICSE online tuition from home with flexible evening and weekend timings in IST.",
    highlights: [
      "Complete Maths, English and Science programmes for Classes 2 to 10",
      "Revision support ahead of periodic tests, half-yearly and annual exams",
      "Foundational reasoning and analytical problem-solving practice",
      "Group Classes (4 to 6 students) or 1-on-1 live online tutoring",
    ],
    faqs: [
      {
        question: "How does TutorExel help Jaipur students prepare for school exams?",
        answer: "Teachers align chapter revision and practice tests with school periodic, half-yearly and annual exam topics.",
      },
      {
        question: "Are reasoning skills included alongside core subjects in Jaipur?",
        answer: "Yes. Logical reasoning and Olympiad-style problems are available through our exam preparation pathways.",
      },
      {
        question: "How do Jaipur parents get started?",
        answer: "Book a free assessment or book a free trial class online to experience a live session first.",
      },
    ],
  },
  {
    slug: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Lucknow.",
    angleHeading: "Small-Group and 1-on-1 Online Tuition in Lucknow",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Lucknow, tailored to CBSE and ICSE boards.",
    localFact: "Lucknow students learn in focused 4 to 6 student groups or 1-on-1 sessions where teachers address every doubt live.",
    highlights: [
      "Individual attention in 1-on-1 sessions or 4 to 6 student group batches",
      "CBSE and ICSE aligned Maths, English and Science from Class 2 to 10",
      "Live doubt resolution, chapter revision and regular progress reports",
      "60-minute interactive classes scheduled in Indian Standard Time",
    ],
    faqs: [
      {
        question: "How do small groups help students in Lucknow?",
        answer: "With 4 to 6 students per group batch, or in One-to-One Classes, students can ask questions directly and stay engaged.",
      },
      {
        question: "Do you support both CBSE and ICSE students in Lucknow?",
        answer: "Yes. Separate curriculum pathways cover CBSE and ICSE topics in Maths, English and Science.",
      },
      {
        question: "What subjects are included in the Lucknow tutoring programmes?",
        answer: "All core programmes cover Mathematics, English and Science (with Science/EVS for Classes 2 to 5).",
      },
    ],
  },
  {
    slug: "surat",
    name: "Surat",
    state: "Gujarat",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Surat.",
    angleHeading: "Structured Online Maths, English and Science Tuition in Surat",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Surat, aligned with CBSE and ICSE curricula.",
    localFact: "Surat students join live 60-minute classes from home in Indian Standard Time across Maths, English and Science.",
    highlights: [
      "CBSE and ICSE Maths, English and Science coverage for Classes 2 to 10",
      "Chapter practice and timed test preparation for school evaluations",
      "Live online scheduling in Indian Standard Time for weekday evenings and weekends",
      "Choice of Group Classes (4 to 6 students) or One-to-One Classes",
    ],
    faqs: [
      {
        question: "How do live online classes fit family schedules in Surat?",
        answer: "Students log in from home for 60-minute live sessions during weekday evenings or weekends on Indian Standard Time.",
      },
      {
        question: "Which subjects can Surat students take on TutorExel?",
        answer: "We teach Maths, English and Science across Classes 2 to 10, including Science/EVS in Classes 2 to 5.",
      },
      {
        question: "Are primary school students supported in Surat?",
        answer: "Yes. Our programmes cover Classes 2 to 10, starting with foundational primary classes in Class 2.",
      },
    ],
  },
  {
    slug: "indore",
    name: "Indore",
    state: "Madhya Pradesh",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Indore.",
    angleHeading: "Diagnostic Assessments and Live Online Tuition in Indore",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Indore, guided by initial diagnostics and board alignment.",
    localFact: "Indore families can begin with a free diagnostic assessment to understand a student's level before joining CBSE or ICSE classes.",
    highlights: [
      "Free diagnostic baseline assessment to identify strengths and gaps",
      "CBSE and ICSE Maths, English and Science instruction for Classes 2 to 10",
      "60-minute interactive sessions with live teacher doubt solving",
      "Regular parent progress reports across covered units",
    ],
    faqs: [
      {
        question: "What is included in the free diagnostic assessment in Indore?",
        answer: "The assessment checks current understanding across core topics so teachers can tailor lesson pacing to your child's needs.",
      },
      {
        question: "Do you teach both CBSE and ICSE students in Indore?",
        answer: "Yes. We support students from both CBSE and ICSE school boards across Classes 2 to 10.",
      },
      {
        question: "Can Indore students book a free trial class first?",
        answer: "Yes. Parents can book a free trial class or book a free assessment before choosing a learning plan.",
      },
    ],
  },
  {
    slug: "ludhiana",
    name: "Ludhiana",
    state: "Punjab",
    shortDesc: "Live online Maths, English and Science tutoring for Classes 2 to 10 in Ludhiana.",
    angleHeading: "Board Curriculum and Exam Foundations Online in Ludhiana",
    angleText: "Live online tutoring in Maths, English and Science for Classes 2 to 10 in Ludhiana, supporting CBSE and ICSE school learners.",
    localFact: "Ludhiana students attend live interactive online classes in Indian Standard Time covering school curriculum topics and reasoning foundations.",
    highlights: [
      "CBSE and ICSE aligned Maths, English and Science for Classes 2 to 10",
      "School test revision alongside Olympiad and reasoning foundations",
      "Group batches of 4 to 6 students or 1-on-1 individual classes",
      "Consistent teacher feedback and parent progress visibility",
    ],
    faqs: [
      {
        question: "How does TutorExel support school assessments in Ludhiana?",
        answer: "Teachers cover board-aligned chapters steadily and schedule revision practice ahead of periodic and terminal school tests.",
      },
      {
        question: "Can Ludhiana students prepare for Olympiads as well?",
        answer: "Yes. Alongside school tuition, students can prepare for Maths, Science and English Olympiads and reasoning assessments.",
      },
      {
        question: "What timings are available for students in Ludhiana?",
        answer: "Sessions run in Indian Standard Time across after-school weekday evening and weekend slots.",
      },
    ],
  },
];
