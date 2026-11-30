export interface InCityData {
  slug: string;
  name: string;
  state: string;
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
    angleHeading: "CBSE and ICSE Academic Excellence Across Delhi NCR",
    angleText: "Our live online tutoring connects families across Delhi, Noida, Gurugram, Faridabad and Ghaziabad with qualified educators for CBSE, ICSE, school tests and Olympiad coaching.",
    localFact: "Delhi NCR spans several contiguous municipal regions, where online classes scheduled in IST eliminate long highway commutes across state borders.",
    highlights: [
      "Targeted preparation for CBSE and ICSE school terms and annual board exams",
      "Olympiad problem-solving modules in Maths, Science and logical reasoning",
      "Interactive 1-on-1 and small group batches with recorded revision access",
      "Personalised pace tailored to demanding academic school calendars",
    ],
    faqs: [
      {
        question: "How does online tutoring help students across Delhi NCR?",
        answer: "Students in Delhi, Gurgaon and Noida avoid exhausting daily commutes in heavy traffic while receiving high quality personalised tutoring directly from home.",
      },
      {
        question: "Do you support both CBSE and ICSE schools in Delhi NCR?",
        answer: "Yes. Our educators teach dedicated pathways tailored specifically to both CBSE and ICSE textbooks and marking guidelines.",
      },
      {
        question: "Are class timings convenient for NCR families?",
        answer: "Yes. Batches run on weekday evenings and weekends in Indian Standard Time, fitting easily around school hours.",
      },
    ],
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    angleHeading: "Comprehensive Online Tutoring for Mumbai Students",
    angleText: "Structured live online tutoring in Maths, English and Science for Mumbai learners across South Mumbai, the Western Suburbs, Central Mumbai and Navi Mumbai.",
    localFact: "Mumbai students often spend considerable time commuting between school and local classes, making home-based online tutoring a time-saving, effective alternative.",
    highlights: [
      "Rigorous CBSE and ICSE curriculum alignment across Classes 2 to 10",
      "Focus on concept application in Mathematics and scientific reasoning",
      "Regular chapter-end diagnostic tests and parent review meetings",
      "Preparation for school periodic assessments and semester finals",
    ],
    faqs: [
      {
        question: "How does TutorExel save study time for Mumbai students?",
        answer: "By learning online from home, students avoid peak-hour suburban travel and can invest those saved hours into rested revision and hobbies.",
      },
      {
        question: "Can we get separate tutors for Maths and Science in Mumbai?",
        answer: "Yes. We match students with subject-specialist educators who teach Maths, Science and English independently.",
      },
      {
        question: "Do you provide mock tests before terminal school exams in Mumbai?",
        answer: "Yes. We administer timed mock test papers modeled on typical school evaluation patterns ahead of mid-term and annual exams.",
      },
    ],
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    angleHeading: "Analytical Rigour and STEM Excellence for Bengaluru Students",
    angleText: "Bengaluru families value logical reasoning, deep conceptual understanding and early competitive foundations in CBSE and ICSE curricula.",
    localFact: "As India's leading technology and innovation hub, Bengaluru school communities prioritize strong foundations in mathematics and analytical science.",
    highlights: [
      "Deep conceptual grounding in Mathematics, Science and English",
      "Olympiad and logical reasoning modules integrated into regular learning",
      "Interactive digital whiteboards for real-time problem exploration",
      "Structured homework support and continuous progress monitoring",
    ],
    faqs: [
      {
        question: "How does TutorExel support Bengaluru students in competitive math?",
        answer: "We incorporate non-routine problem solving, mental math strategies and logical reasoning alongside the standard CBSE and ICSE syllabus.",
      },
      {
        question: "Are batch sizes small enough for individual interaction in Bengaluru?",
        answer: "Yes. We offer pure 1-on-1 tutoring as well as small group sessions with a maximum of 3 students to guarantee active participation.",
      },
      {
        question: "What technology is required for attending classes from Bengaluru?",
        answer: "A standard laptop, tablet or desktop with a stable broadband connection and headset is all that is needed.",
      },
    ],
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    angleHeading: "Structured Subject Tutoring and Regular Assessments in Hyderabad",
    angleText: "Empowering Hyderabad school students with disciplined curriculum coverage, systematic chapter assessments and personalised feedback in Maths, Science and English.",
    localFact: "Hyderabad has a rich culture of academic focus where early mastery of core science and mathematics frameworks gives learners a distinct edge.",
    highlights: [
      "Board-aligned curriculum pathways for CBSE and ICSE school students",
      "Weekly diagnostic milestone tests to ensure concept retention",
      "Comprehensive chapter notes, formula sheets and practice banks",
      "Guidance from qualified subject educators in live online sessions",
    ],
    faqs: [
      {
        question: "How do you track a student's progress in Hyderabad?",
        answer: "We conduct weekly topic assessments and provide parents with comprehensive progress dashboards and teacher feedback.",
      },
      {
        question: "Is English language support provided alongside Maths and Science?",
        answer: "Yes. Our English curriculum covers reading comprehension, grammar conventions, literature analysis and creative writing.",
      },
      {
        question: "Can we schedule classes around Hyderabad school holidays?",
        answer: "Yes. Our academic coordinators work with families to accommodate school schedules and vacation revision programmes.",
      },
    ],
  },
  {
    slug: "chandigarh",
    name: "Chandigarh",
    state: "Punjab & Haryana",
    angleHeading: "Quality Academic Mentorship and Olympiad Foundations in Chandigarh",
    angleText: "Dedicated live online tuition for Chandigarh students in Classes 2 to 10, combining complete school syllabus mastery with foundational competitive aptitude.",
    localFact: "Chandigarh is a well-planned union territory neighboring Mohali and Panchkula, known for its high academic standards across its school network.",
    highlights: [
      "Complete coverage of CBSE and ICSE syllabus for primary and middle school",
      "Specialized Olympiad foundation practice in Maths and Science",
      "Regular doubt-clearing sessions and structured homework assistance",
      "Encouraging, patient teaching methods that build child confidence",
    ],
    faqs: [
      {
        question: "How does online tutoring compare to local tuition centers in Chandigarh?",
        answer: "Our online sessions provide undivided personalised attention, experienced educators, and zero travel hassle, with recorded lessons available for revision.",
      },
      {
        question: "Do you prepare Chandigarh students for school unit tests?",
        answer: "Yes. We coordinate chapter revision directly with upcoming school tests to maximize term performance.",
      },
      {
        question: "Are classes available for primary school students in Chandigarh?",
        answer: "Yes. We teach students starting from Class 2 with engaging visual lessons and activity-based learning.",
      },
    ],
  },
  {
    slug: "mohali",
    name: "Mohali",
    state: "Punjab",
    angleHeading: "Personalised Online Learning and Parent Updates in Mohali",
    angleText: "Live interactive CBSE and ICSE tuition for Mohali students, featuring structured school exam preparation, live doubt clearance and transparent parent communication.",
    localFact: "Mohali is an expanding education and commercial hub neighboring Chandigarh, where families look for dedicated teacher feedback and regular parent reporting.",
    highlights: [
      "Curriculum-matched lessons for Classes 2 to 10 in Maths, English and Science",
      "Dedicated school exam preparation ahead of periodic and final evaluations",
      "Regular WhatsApp and email updates on attendance, tests and homework",
      "Flexible evening batch timings suited for busy family routines",
    ],
    faqs: [
      {
        question: "How closely are parents updated on progress in Mohali?",
        answer: "Parents receive regular reports after milestone assessments and can schedule one-on-one progress discussions with the tutor.",
      },
      {
        question: "Do Mohali tutors cover ICSE board schools?",
        answer: "Yes. We have dedicated faculty trained in the CISCE syllabus who cover ICSE textbooks and examination styles thoroughly.",
      },
      {
        question: "What happens if my child misses a scheduled session in Mohali?",
        answer: "We offer reschedule options or provide session notes and recap materials so the student stays completely on track.",
      },
    ],
  },
  {
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    angleHeading: "Flexible Online Schedules and Academic Excellence in Pune",
    angleText: "Supporting Pune school students with flexible evening batches in Maths, English and Science, aligned with CBSE, ICSE and state board academic goals.",
    localFact: "Known as an established educational center in Maharashtra, Pune students often balance sports and arts with demanding school curricula.",
    highlights: [
      "Convenient batch timings designed for students with diverse co-curricular activities",
      "Comprehensive Maths, Science and English tuition for Classes 2 to 10",
      "Concept-first pedagogy that encourages questions and deep inquiry",
      "Periodic mock tests with detailed grading and step-by-step corrections",
    ],
    faqs: [
      {
        question: "Can Pune students choose flexible batch timings?",
        answer: "Yes. We offer multiple weekday evening and weekend slots so tutoring never clashes with school or sports commitments.",
      },
      {
        question: "Is the tutoring aligned with Maharashtra school exam patterns?",
        answer: "Yes. Our lessons and tests match the curriculum frameworks followed by CBSE and ICSE schools in Pune.",
      },
      {
        question: "How do you help students who struggle with Mathematics in Pune?",
        answer: "We break complex mathematical topics into bite-sized visual concepts and provide ample patient guided practice.",
      },
    ],
  },
  {
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    angleHeading: "Conceptual Mastery and Olympiad Excellence in Chennai",
    angleText: "Chennai parents prize deep conceptual clarity and academic discipline. Our live online tutoring builds rock-solid foundations in Maths, Science and English.",
    localFact: "Chennai school culture places strong emphasis on conceptual rigor and fundamentals in mathematics and sciences.",
    highlights: [
      "Rigorous mathematical derivation, arithmetic accuracy and problem solving",
      "In-depth physical and biological science concepts with real-world examples",
      "Olympiad preparation and competitive problem-solving techniques",
      "Dedicated attention to English comprehension and written communication",
    ],
    faqs: [
      {
        question: "How does TutorExel emphasize conceptual learning for Chennai students?",
        answer: "Our teachers emphasize understanding the 'why' behind formulas and principles rather than encouraging passive rote memorization.",
      },
      {
        question: "Can Chennai students prepare for Olympiads through this programme?",
        answer: "Yes. Our curriculum integrates higher-order thinking and competitive questions suited for national and international Olympiad tests.",
      },
      {
        question: "Are live classes interactive for students in Chennai?",
        answer: "Yes. With 1-on-1 or small group batches, students speak directly with their educator, ask questions and solve problems live on the digital board.",
      },
    ],
  },
  {
    slug: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    angleHeading: "ICSE and CBSE Subject Tutoring and Comprehension in Kolkata",
    angleText: "Kolkata students benefit from our in-depth literature appreciation, strong English writing support and comprehensive Maths and Science coaching.",
    localFact: "Kolkata has a historic concentration of prominent ICSE and CBSE institutions, where literary appreciation, reading comprehension and written expression are highly prized.",
    highlights: [
      "Specialized ICSE and CBSE coaching with extensive textbook syllabus coverage",
      "Advanced English literature, grammar, essay writing and comprehension analysis",
      "Structured Mathematics coaching focusing on proofs, algebra and geometry",
      "Regular school exam mock tests aligned with terminal exam schedules",
    ],
    faqs: [
      {
        question: "Do you offer strong ICSE board tutoring in Kolkata?",
        answer: "Yes. We have specialized ICSE educators who understand CISCE syllabus depth, question patterns and grading standards.",
      },
      {
        question: "How do you help Kolkata students with English language and literature?",
        answer: "We teach textual analysis, poetry appreciation, grammatical conventions, letter writing and structured essay composition.",
      },
      {
        question: "Are mock examinations conducted before Kolkata school finals?",
        answer: "Yes. We administer full-syllabus timed mock papers to prepare students thoroughly for school terminal assessments.",
      },
    ],
  },
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    angleHeading: "Structured Chapter Practice and Milestone Tracking in Ahmedabad",
    angleText: "Delivering disciplined CBSE and ICSE online tuition for Ahmedabad students with weekly chapter worksheets, regular revision and performance tracking.",
    localFact: "Ahmedabad school families appreciate systematic weekly practice worksheets and clear milestone tracking to stay ahead of school term tests.",
    highlights: [
      "Chapter-wise worksheet practice reinforcing daily school classroom lessons",
      "Maths calculation speed and practical quantitative problem solving",
      "Clear milestone reports sent directly to parents after every unit test",
      "Personalised 1-on-1 support for clarifying doubts and homework hurdles",
    ],
    faqs: [
      {
        question: "How do worksheets help Ahmedabad students?",
        answer: "Our curated worksheets offer progressive difficulty levels, ensuring students master foundational exercises before attempting advanced problems.",
      },
      {
        question: "Can parents in Ahmedabad monitor weekly progress easily?",
        answer: "Yes. We send milestone assessment reports and session summaries so parents always know which topics have been mastered.",
      },
      {
        question: "Are classes conducted in English for Ahmedabad students?",
        answer: "Yes. All our live classes are taught in clear Indian English to support English-medium school requirements.",
      },
    ],
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    angleHeading: "School Exam Revision and Logical Reasoning in Jaipur",
    angleText: "Providing Jaipur students with comprehensive CBSE and ICSE tuition, dedicated school test revision and foundational mental aptitude coaching.",
    localFact: "As Rajasthan's capital, Jaipur has seen growing demand for live online coaching that combines school curriculum revision with foundational reasoning skills.",
    highlights: [
      "Complete syllabus coverage in Maths, Science and English for Classes 2 to 10",
      "Pre-exam revision marathons ahead of half-yearly and annual school tests",
      "Introduction to mental ability, number patterns and spatial reasoning",
      "Experienced educators dedicated to student confidence and academic growth",
    ],
    faqs: [
      {
        question: "How does TutorExel prepare Jaipur students for school exams?",
        answer: "We structure revision cycles around the student's school dates, working through previous papers and sample question sets.",
      },
      {
        question: "Are reasoning skills taught alongside regular subjects in Jaipur?",
        answer: "Yes. We include logical reasoning and mental aptitude exercises to sharpen quantitative and analytical thinking.",
      },
      {
        question: "How do I get started with tutoring in Jaipur?",
        answer: "You can book a free diagnostic assessment on our website to identify your child's current strengths and schedule a trial class.",
      },
    ],
  },
  {
    slug: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    angleHeading: "Personalised Learning and Concept Clarity in Lucknow",
    angleText: "Offering Lucknow students dedicated 1-on-1 and small group live online tuition in Maths, Science and English tailored to CBSE and ICSE boards.",
    localFact: "Lucknow is home to numerous large ICSE and CBSE schools where personalised small-group attention ensures individual student doubts are cleared.",
    highlights: [
      "Individualised teacher attention ensuring every concept is thoroughly understood",
      "Full coverage of CBSE and ICSE textbook chapters from Class 2 through Class 10",
      "Regular homework help, revision notes and chapter-end testing",
      "Caring, experienced tutors who adapt explanations to student learning styles",
    ],
    faqs: [
      {
        question: "Why do Lucknow families prefer online tutoring over crowded coaching centers?",
        answer: "Online tutoring provides individualised attention without crowded classrooms, personalising the pace to each child's needs.",
      },
      {
        question: "Do you support ICSE students in Lucknow?",
        answer: "Yes. We have strong ICSE curriculum pathways covering detailed sciences, literature, grammar and mathematics.",
      },
      {
        question: "Can we request homework help during live sessions in Lucknow?",
        answer: "Yes. Tutors assist students in understanding difficult homework problems while reinforcing the underlying concept.",
      },
    ],
  },
  {
    slug: "surat",
    name: "Surat",
    state: "Gujarat",
    angleHeading: "Rigorous Worksheets and Exam Readiness in Surat",
    angleText: "Empowering Surat school students with high-yield practice worksheets, timed chapter tests and comprehensive Maths and Science online tutoring.",
    localFact: "Surat is one of Gujarat's fastest-growing commercial cities, where parents value flexible home-based online classes and rigorous worksheet practice.",
    highlights: [
      "Extensive chapter practice banks with graded difficulty levels",
      "Strong emphasis on numerical problem solving and mental math",
      "Flexible online scheduling fitting around family routines",
      "Continuous assessment with detailed performance feedback for parents",
    ],
    faqs: [
      {
        question: "How does online tutoring fit into family schedules in Surat?",
        answer: "Classes are held from the comfort of home during evening and weekend hours, saving travel time and providing flexible scheduling.",
      },
      {
        question: "Do Surat students receive practice worksheets after every lesson?",
        answer: "Yes. Every lesson is followed by targeted practice sheets to reinforce key concepts and ensure independent mastery.",
      },
      {
        question: "Are primary school students supported in Surat?",
        answer: "Yes. We teach students from Class 2 upwards, building strong numerical fluency and English literacy early.",
      },
    ],
  },
  {
    slug: "indore",
    name: "Indore",
    state: "Madhya Pradesh",
    angleHeading: "Diagnostic Assessments and Progress Reporting in Indore",
    angleText: "Guiding Indore students toward academic excellence with structured diagnostic assessments, regular milestone reporting and live online tutoring.",
    localFact: "Indore is the leading educational center in Madhya Pradesh, where regular diagnostic assessments help students track concept mastery.",
    highlights: [
      "Initial diagnostic baseline testing to uncover specific subject learning gaps",
      "Personalised learning plans tailored to student strengths and target grades",
      "Experienced teachers covering CBSE and ICSE Maths, Science and English",
      "Regular progress reports providing parents with complete visibility",
    ],
    faqs: [
      {
        question: "What is the purpose of the initial diagnostic test in Indore?",
        answer: "The diagnostic test helps us identify exact conceptual strengths and gaps so the tutor can target teaching where it is needed most.",
      },
      {
        question: "Do you teach students from both CBSE and ICSE boards in Indore?",
        answer: "Yes. We support students from all major CBSE and ICSE schools across Indore with board-aligned curricula.",
      },
      {
        question: "How do tutors help Indore students overcome math anxiety?",
        answer: "By creating a supportive, positive learning environment with visual step-by-step explanations and plenty of encouragement.",
      },
    ],
  },
  {
    slug: "ludhiana",
    name: "Ludhiana",
    state: "Punjab",
    angleHeading: "School Assessments and Olympiad Foundations in Ludhiana",
    angleText: "Structured live online tuition for Ludhiana students in Classes 2 to 10, combining complete school curriculum coverage with competitive Olympiad aptitude.",
    localFact: "As Punjab's prominent industrial and commercial center, Ludhiana parents seek structured online tuition that combines board syllabus with competitive aptitude.",
    highlights: [
      "Complete school curriculum coaching aligned with CBSE and ICSE standards",
      "Olympiad reasoning and advanced problem-solving modules",
      "Frequent chapter review quizzes and full-length exam mock papers",
      "Direct teacher feedback and regular parent progress consultations",
    ],
    faqs: [
      {
        question: "How does TutorExel support school assessments in Ludhiana?",
        answer: "We structure our syllabus pacing to precede school terms, ensuring students have revised each chapter before school tests occur.",
      },
      {
        question: "Can Ludhiana students prepare for Olympiads alongside school work?",
        answer: "Yes. Our integrated modules introduce Olympiad-level challenges gradually without overburdening school homework routines.",
      },
      {
        question: "Are class timings suitable for Ludhiana school hours?",
        answer: "Yes. Classes run in the late afternoon, evening, and on weekend mornings in Indian Standard Time.",
      },
    ],
  },
];
