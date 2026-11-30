// needs teacher verification against current NCERT and CISCE syllabus

import type { InCurriculumUnit, InLessonStep, InExploreCard } from "./in-class-pages";

export interface InSubjectBoardCurriculum {
  verified: boolean;
  learningFocus: string;
  learningUnits: InCurriculumUnit[];
}

export interface InSubjectPageData {
  classNum: number;
  classId: string;
  subjectId: "maths" | "english" | "science";
  subjectLabel: string;
  meta: {
    title: string;
    description: string;
    canonical: string;
  };
  hero: {
    h1: string;
    subheading: string;
    primaryBtn: string;
    secondaryBtn: string;
  };
  intro: {
    text: string;
    keyTopics: string;
    parentTip: string;
  };
  outcomes: {
    eyebrow: string;
    h2: string;
    items: string[];
  };
  curriculum: {
    eyebrow: string;
    h2: string;
    cbse: InSubjectBoardCurriculum;
    icse: InSubjectBoardCurriculum;
  };
  lockedBox: {
    h2: string;
    text: string;
    buttonText: string;
  };
  lessonStructure: {
    eyebrow: string;
    h2: string;
    steps: InLessonStep[];
  };
  keepExploring: {
    h2: string;
    cards: InExploreCard[];
  };
  finalCta: {
    h2: string;
    text: string;
    buttonText: string;
  };
}

export const IN_SUBJECT_PAGES_DATA: Record<string, Record<string, InSubjectPageData>> = {
  "class-2": {
    "maths": {
      classNum: 2,
      classId: "class-2",
      subjectId: "maths",
      subjectLabel: "Maths",
      meta: {
        title: "Class 2 Maths Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 2 Maths tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-2/maths",
      },
      hero: {
        h1: "Class 2 Maths Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 2 Maths aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 2 Maths programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Numbers up to 1000, addition, subtraction, shapes, money, time and measurement.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 2 Maths",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 2 Maths",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 2 Maths Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Numbers and Place Value",
                    "description": "Building number sense, counting forward and backward, and three-digit place value."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Addition and Subtraction Strategies",
                    "description": "Mental arithmetic, two-digit addition, subtraction with regrouping and word problems."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Multiplication Readiness",
                    "description": "Repeated addition models, skip counting sequences and early multiplication concepts."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Shapes and Spatial Reasoning",
                    "description": "Identifying basic two-dimensional shapes, lines, surfaces and geometric figures."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Measurement, Money and Time",
                    "description": "Estimating length, reading standard clock hours and recognizing Indian currency coins and notes."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Data Handling and Patterns",
                    "description": "Organizing simple pictographs, collecting everyday data and repeating shapes patterns."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Numeration and Number Concepts",
                    "description": "Understanding numerals up to 999, number names, expanded notation and number comparison."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Operations on Numbers",
                    "description": "Addition and subtraction problem solving, horizontal and column methods, and number bonds."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Equal Grouping and Multiplication",
                    "description": "Grouping arrays, basic times tables of 2, 5 and 10, and introductory word scenarios."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Geometry and Space",
                    "description": "Plane shapes, solid shapes, straight and curved lines, and spatial relationships."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Measures of Length, Weight and Capacity",
                    "description": "Non-standard and standard units, comparison of objects, reading calendar days and clocks."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Money and Practical Calculations",
                    "description": "Value of notes and coins, making small change and calculating simple shopping totals."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 2 Maths Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 2 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 2 English",
            text: "Explore syllabus units and expert tutoring for Class 2 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-2/english",
          },
          {
            tag: "Subject",
            title: "Class 2 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 2 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-2/science",
          },
          {
            tag: "Assessment",
            title: "Class 2 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 2 Maths with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "english": {
      classNum: 2,
      classId: "class-2",
      subjectId: "english",
      subjectLabel: "English",
      meta: {
        title: "Class 2 English Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 2 English tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-2/english",
      },
      hero: {
        h1: "Class 2 English Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 2 English aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 2 English programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Reading fluency, vocabulary building, foundational grammar and short writing.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 2 English",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 2 English",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 2 English Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Reading Fluency and Phonics",
                    "description": "Letter blends, phonetic decoding, sight words and guided story comprehension."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Nouns and Pronouns",
                    "description": "Naming words, common and proper nouns, singular and plural forms, and basic pronouns."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Action Words and Describing Words",
                    "description": "Action verbs, present tense forms, sensory adjectives and descriptive sentence construction."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Punctuation and Sentence Building",
                    "description": "Capitalization rules, full stops, question marks and simple sentence writing."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Vocabulary and Short Composition",
                    "description": "Opposites, rhyming words, themed word lists, picture composition and creative writing."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Oral Communication and Reading",
                    "description": "Expressive oral storytelling, reciting poetry, clear pronunciation and unseen passage reading."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Grammar Foundations",
                    "description": "Identifying nouns, gender distinctions, singular-plural rules and article usage of a and an."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Verbs and Tenses",
                    "description": "Action words, simple present tense, simple past introductory forms and helping verbs."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Sentence Structure and Mechanics",
                    "description": "Subject-predicate introduction, punctuation marks, question formation and connecting ideas."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Creative Expression and Writing",
                    "description": "Guided paragraph writing, greeting card messages, describing personal experiences and picture stories."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 2 English Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 2 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 2 Maths",
            text: "Explore syllabus units and expert tutoring for Class 2 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-2/maths",
          },
          {
            tag: "Subject",
            title: "Class 2 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 2 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-2/science",
          },
          {
            tag: "Assessment",
            title: "Class 2 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 2 English with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "science": {
      classNum: 2,
      classId: "class-2",
      subjectId: "science",
      subjectLabel: "Science/EVS",
      meta: {
        title: "Class 2 Science EVS Tuition India | CBSE & ICSE",
        description: "Live online Class 2 Science/EVS tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-2/science",
      },
      hero: {
        h1: "Class 2 Science/EVS Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 2 Science/EVS aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 2 Science/EVS programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Human body, plant life, animal diversity, everyday materials and environment.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 2 Science/EVS",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 2 Science/EVS",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 2 Science/EVS Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Our Body and Senses",
                    "description": "Human body parts, five senses, personal hygiene habits and healthy physical routines."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Plant Life Around Us",
                    "description": "Types of plants, trees, shrubs, basic plant parts and caring for green nature."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Animal World and Habitats",
                    "description": "Domestic and wild animals, animal homes, eating habits and baby animals."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Air, Water and Weather",
                    "description": "Uses and sources of water, properties of fresh air, seasons and environmental awareness."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Everyday Materials and Safety",
                    "description": "Identifying common materials, objects at home, road safety and responsible everyday habits."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "The Human Organism",
                    "description": "External body structure, sensory perception, good posture, exercise and nutritious meals."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "The World of Living Plants",
                    "description": "Plant habitats, life stages of plants, useful products derived from plants and conservation."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Animal Characteristics and Care",
                    "description": "Classification of animals, terrestrial and aquatic creatures, feeding habits and animal shelters."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Natural Resources and Surroundings",
                    "description": "Clean air essentials, potable water sources, daytime and night sky observations, and weather changes."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Materials and Basic Forces",
                    "description": "Natural versus synthetic materials, smooth and rough textures, push and pull motions, and daily safety."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 2 Science/EVS Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 2 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 2 Maths",
            text: "Explore syllabus units and expert tutoring for Class 2 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-2/maths",
          },
          {
            tag: "Subject",
            title: "Class 2 English",
            text: "Explore syllabus units and expert tutoring for Class 2 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-2/english",
          },
          {
            tag: "Assessment",
            title: "Class 2 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 2 Science/EVS with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
  },
  "class-3": {
    "maths": {
      classNum: 3,
      classId: "class-3",
      subjectId: "maths",
      subjectLabel: "Maths",
      meta: {
        title: "Class 3 Maths Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 3 Maths tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-3/maths",
      },
      hero: {
        h1: "Class 3 Maths Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 3 Maths aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 3 Maths programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Four operations, fractions, basic geometry, mental math and real-life word problems.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 3 Maths",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 3 Maths",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 3 Maths Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Numbers up to Four Digits",
                    "description": "Place value charts, face value, expanded forms, predecessor-successor and ordering numbers."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Addition and Subtraction of Four-Digit Numbers",
                    "description": "Column addition with carrying, subtraction with borrowing, estimation and multi-step word problems."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Multiplication and Division Concepts",
                    "description": "Multiplication tables up to 10, product properties, sharing equally, remainder concepts and division."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Fractions and Parts of a Whole",
                    "description": "Fractional notation, numerator and denominator, shading fractional parts and unit fractions."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Basic Geometry and Measurement",
                    "description": "Points, line segments, ray, plane shapes, perimeter overview, standard metric units of length and mass."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Time, Money and Data Representation",
                    "description": "Reading analogue time to the minute, converting rupees and paise, and interpreting bar-type charts."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Large Numbers up to 9999",
                    "description": "Indian number notation, place value patterns, comparing four-digit numbers and rounding off to tens."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Advanced Addition and Subtraction",
                    "description": "Systematic multi-digit arithmetic, checking solutions through inverse operations, and complex word problems."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Multiplication and Division Systems",
                    "description": "Multiplication by one-digit and two-digit multipliers, long division algorithm and real-life division scenarios."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Fraction Foundations",
                    "description": "Like fractions, comparing simple fractions, fractions of collections and pictorial representations."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Shapes, Space and Tessellations",
                    "description": "Properties of 2D and 3D shapes, vertices, edges, faces, lines of symmetry and pattern rotations."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Metric Measures and Financial Literacy",
                    "description": "Conversion between standard metric units, reading railway and 12-hour time, and calculating billing amounts."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 3 Maths Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 3 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 3 English",
            text: "Explore syllabus units and expert tutoring for Class 3 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-3/english",
          },
          {
            tag: "Subject",
            title: "Class 3 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 3 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-3/science",
          },
          {
            tag: "Assessment",
            title: "Class 3 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 3 Maths with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "english": {
      classNum: 3,
      classId: "class-3",
      subjectId: "english",
      subjectLabel: "English",
      meta: {
        title: "Class 3 English Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 3 English tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-3/english",
      },
      hero: {
        h1: "Class 3 English Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 3 English aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 3 English programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Reading comprehension, parts of speech, verb tenses, vocabulary and paragraph writing.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 3 English",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 3 English",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 3 English Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Reading Comprehension and Text Analysis",
                    "description": "Narrative stories, informative passages, identifying central ideas, context clues and inference."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Parts of Speech",
                    "description": "Proper, common and collective nouns, personal pronouns, qualifying adjectives and prepositions."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Verbs and Tense Systems",
                    "description": "Simple present, simple past and continuous forms, agreement of subject and verb."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Punctuation and Sentence Variety",
                    "description": "Commas in lists, apostrophes for possession, exclamation marks, declarative and interrogative sentences."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Paragraph and Creative Composition",
                    "description": "Topic sentence formation, supporting details, short narrative paragraphs and letter basics."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Literary Appreciation and Comprehension",
                    "description": "Poetry appreciation, dialogue reading, factual unseen passages, sequencing events and summary writing."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Formal Grammar Systems",
                    "description": "Abstract and concrete nouns, degrees of comparison of adjectives, adverbs of manner, time and place."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Verb Conjugation and Concord",
                    "description": "Regular and irregular verbs, past tense inflections, auxiliary verbs and subject-verb harmony."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Syntax and Sentence Construction",
                    "description": "Conjunctions joining sentences, direct speech basics, sentence restructuring and editing mechanics."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Written Composition and Formats",
                    "description": "Descriptive essays on familiar topics, informal letters to friends and family, and personal diary entries."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 3 English Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 3 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 3 Maths",
            text: "Explore syllabus units and expert tutoring for Class 3 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-3/maths",
          },
          {
            tag: "Subject",
            title: "Class 3 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 3 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-3/science",
          },
          {
            tag: "Assessment",
            title: "Class 3 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 3 English with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "science": {
      classNum: 3,
      classId: "class-3",
      subjectId: "science",
      subjectLabel: "Science/EVS",
      meta: {
        title: "Class 3 Science EVS Tuition India | CBSE & ICSE",
        description: "Live online Class 3 Science/EVS tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-3/science",
      },
      hero: {
        h1: "Class 3 Science/EVS Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 3 Science/EVS aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 3 Science/EVS programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Living and non-living things, plant parts, animal nutrition, air, water and environment.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 3 Science/EVS",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 3 Science/EVS",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 3 Science/EVS Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Living and Non-Living Entities",
                    "description": "Distinguishing characteristics of living organisms, growth, respiration, reproduction and sensitivity."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Parts of Plants and Functions",
                    "description": "Root and shoot systems, leaf photosynthesis overview, flowers, fruit formation and seed dispersal."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Animal Feeding Habits and Adaptations",
                    "description": "Herbivores, carnivores, omnivores, bird beaks, claws, feeding mechanisms and animal life cycles."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Water and Air Resources",
                    "description": "Water cycle states, evaporation, condensation, atmospheric air composition and pollution prevention."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Soil, Rocks and Our Environment",
                    "description": "Soil formation, components of healthy soil, caring for Earth and reducing waste."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Plant Biology and Ecosystems",
                    "description": "Structure and functions of roots, stems, leaves, flowers and fruits, germination processes and plant adaptations."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Animal Diversity and Habitats",
                    "description": "Insects, birds, mammals and reptiles, nesting habits, migration overviews and protective coloration."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Human Nutrition and Physiology",
                    "description": "Balanced diet components, carbohydrates, proteins, vitamins, minerals, digestive system basics and dental care."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Matter, Materials and Surroundings",
                    "description": "Solids, liquids and gases, states of water, atmospheric air properties, filtration and purification."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Earth, Weather and Solar System",
                    "description": "Sun as source of energy, Earth rotation and revolution, phases of the Moon, and environmental conservation."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 3 Science/EVS Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 3 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 3 Maths",
            text: "Explore syllabus units and expert tutoring for Class 3 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-3/maths",
          },
          {
            tag: "Subject",
            title: "Class 3 English",
            text: "Explore syllabus units and expert tutoring for Class 3 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-3/english",
          },
          {
            tag: "Assessment",
            title: "Class 3 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 3 Science/EVS with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
  },
  "class-4": {
    "maths": {
      classNum: 4,
      classId: "class-4",
      subjectId: "maths",
      subjectLabel: "Maths",
      meta: {
        title: "Class 4 Maths Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 4 Maths tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-4/maths",
      },
      hero: {
        h1: "Class 4 Maths Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 4 Maths aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 4 Maths programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Large numbers, factors, multiples, fractions, geometry, perimeter and data interpretation.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 4 Maths",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 4 Maths",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 4 Maths Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Numbers Beyond Thousand",
                    "description": "Five-digit numbers, place value, periods in Indian numeral system, expanded form and large number comparisons."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Operations on Large Numbers",
                    "description": "Addition and subtraction of five-digit figures, lattice multiplication, division algorithms and multi-step applications."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Factors, Multiples and Divisibility",
                    "description": "Prime and composite numbers, divisibility tests, finding factors, common multiples and factor trees."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Fractions and Decimals Introduction",
                    "description": "Equivalent fractions, addition and subtraction of like fractions, tenths and hundredths as introductory decimals."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Geometry, Perimeter and Area Basics",
                    "description": "Angles classification, measuring with protractor, perimeter of polygons, visual area counting and symmetry."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Measurement, Capacity and Data Analysis",
                    "description": "Units of mass, capacity and distance, converting metric units, bar graphs and tally mark tables."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Numeration and Indian-International Systems",
                    "description": "Reading and writing six-digit numerals, comparing Indian and International period groupings, and estimation."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Arithmetic Operations and Word Problems",
                    "description": "Multi-digit multiplication, division with multi-digit divisors, unit cost calculations and practical problems."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Factors, Multiples, HCF and LCM",
                    "description": "Prime factorization method, highest common factor, lowest common multiple and word applications."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Fraction Operations and Decimals",
                    "description": "Proper, improper and mixed fractions, addition-subtraction of unlike fractions, decimal conversions and money problems."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Geometry, Angles and Mensuration",
                    "description": "Types of angles, triangles classification, radius and diameter of circles, perimeter formulas and square units."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Time Calendars, Unitary Method and Graphs",
                    "description": "24-hour clock schedules, elapsed time calculation, unitary method problem solving and dual bar graphs."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 4 Maths Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 4 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 4 English",
            text: "Explore syllabus units and expert tutoring for Class 4 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-4/english",
          },
          {
            tag: "Subject",
            title: "Class 4 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 4 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-4/science",
          },
          {
            tag: "Assessment",
            title: "Class 4 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 4 Maths with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "english": {
      classNum: 4,
      classId: "class-4",
      subjectId: "english",
      subjectLabel: "English",
      meta: {
        title: "Class 4 English Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 4 English tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-4/english",
      },
      hero: {
        h1: "Class 4 English Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 4 English aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 4 English programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Advanced grammar, formal and informal letters, creative writing and detailed comprehension.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 4 English",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 4 English",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 4 English Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Complex Reading Comprehension",
                    "description": "Analytical reading of literary prose, understanding themes, character motivations and contextual vocabulary."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Advanced Parts of Speech",
                    "description": "Types of pronouns, adverbs of degree and frequency, demonstrative adjectives and prepositions of position."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Tenses and Auxiliary Verbs",
                    "description": "Present perfect and past continuous tenses, modal auxiliaries, negative and question form transformations."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Punctuation and Direct Speech",
                    "description": "Quotation marks, speech bubbles, apostrophe contractions, commas in complex sentences."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Functional and Creative Writing",
                    "description": "Informal letters, structured descriptive paragraphs, event reports and imaginative story composition."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Prose, Poetry and Critical Reading",
                    "description": "Inferential questioning, poetic devices like similes, author intention analysis and detailed comprehension."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Grammar Analysis and Transformations",
                    "description": "Relative pronouns, collective nouns in depth, comparative and superlative adjective rules, active usage."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Verb Systems and Voice Overview",
                    "description": "Past perfect tense, regular-irregular verb charts, subject-verb agreement and active verb voice."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Sentence Restructuring and Connectors",
                    "description": "Subordinating conjunctions, complex sentences, semicolon introduction and direct-indirect speech foundations."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Formal Writing Formats",
                    "description": "Formal letters to school authorities, notice writing, descriptive essays and structured book reviews."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 4 English Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 4 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 4 Maths",
            text: "Explore syllabus units and expert tutoring for Class 4 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-4/maths",
          },
          {
            tag: "Subject",
            title: "Class 4 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 4 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-4/science",
          },
          {
            tag: "Assessment",
            title: "Class 4 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 4 English with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "science": {
      classNum: 4,
      classId: "class-4",
      subjectId: "science",
      subjectLabel: "Science/EVS",
      meta: {
        title: "Class 4 Science EVS Tuition India | CBSE & ICSE",
        description: "Live online Class 4 Science/EVS tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-4/science",
      },
      hero: {
        h1: "Class 4 Science/EVS Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 4 Science/EVS aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 4 Science/EVS programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Human body systems, matter, energy, natural resources, ecosystems and conservation.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 4 Science/EVS",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 4 Science/EVS",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 4 Science/EVS Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Human Organ Systems",
                    "description": "Digestive system, respiratory system, circulatory functions and teeth care."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Plant Adaptations and Photosynthesis",
                    "description": "Terrestrial, aquatic and desert plants, chlorophyll function, food storage and reproduction."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Animal Adaptations and Life Cycles",
                    "description": "Reproduction in animals, mammals, birds, amphibians, insect metamorphosis and habitat survival."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Matter, Materials and States",
                    "description": "Properties of solids, liquids and gases, physical state transitions, solutions and solubility."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Forces, Energy and Earth Resources",
                    "description": "Gravitational force, frictional force, sources of energy, conservation of forests and water bodies."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Human Physiology and Health",
                    "description": "Internal organs, skeletal system, muscular movement, dietary nutrition and disease prevention."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Plant Ecology and Life Processes",
                    "description": "Chloroplast functions, transpiration overview, non-green plants, insectivorous plants and adaptation."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Animal Physiology and Habitats",
                    "description": "Egg-laying animals versus mammals, embryonic development, protective camouflages and animal migration."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Solids, Liquids, Gases and Solutions",
                    "description": "Molecular arrangement in matter, solubility factors, sedimentation, decantation and filtration."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Friction, Simple Machines and Environment",
                    "description": "Types of friction, levers, pulleys, renewable energy sources and waste management practices."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 4 Science/EVS Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 4 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 4 Maths",
            text: "Explore syllabus units and expert tutoring for Class 4 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-4/maths",
          },
          {
            tag: "Subject",
            title: "Class 4 English",
            text: "Explore syllabus units and expert tutoring for Class 4 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-4/english",
          },
          {
            tag: "Assessment",
            title: "Class 4 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 4 Science/EVS with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
  },
  "class-5": {
    "maths": {
      classNum: 5,
      classId: "class-5",
      subjectId: "maths",
      subjectLabel: "Maths",
      meta: {
        title: "Class 5 Maths Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 5 Maths tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-5/maths",
      },
      hero: {
        h1: "Class 5 Maths Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 5 Maths aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 5 Maths programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Fractions, decimals, percentages, geometry, measurement, volume and Olympiad foundations.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 5 Maths",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 5 Maths",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 5 Maths Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Large Numbers and Operations",
                    "description": "Seven-digit numbers, Indian and International place value, rounding off and complex arithmetic operations."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Fractions and Decimals Mastery",
                    "description": "Multiplication and division of fractions, decimal place value, decimal operations and real-life currency applications."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Factors, Multiples, HCF and LCM",
                    "description": "Prime factorization, finding HCF and LCM through division, factor trees and word problem applications."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Percentages and Unitary Method",
                    "description": "Understanding percentages as hundredths, converting fractions to percentages and solving unitary method problems."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Geometry, Angles and Shapes",
                    "description": "Angle types, measuring angles with protractor, symmetry axes, reflection and rotational patterns."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Perimeter, Area and Volume",
                    "description": "Perimeter and area of rectangles and squares, introductory volume of cubes and cuboids using unit cubes."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Number Systems and Estimation",
                    "description": "Eight-digit numerals, place value comparisons, Roman numerals, rounding to thousands and estimation."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Operations on Fractions and Decimals",
                    "description": "Fractional simplification, order of operations, decimal division, recurring decimals overview and money problems."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Number Theory, HCF and LCM",
                    "description": "Divisibility rules, index notation, prime factors, practical HCF and LCM applications in word problems."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Percentages, Ratios and Averages",
                    "description": "Percentage calculations, ratio comparison, calculating averages and rate problem solving."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Plane and Solid Geometry",
                    "description": "Triangles by sides and angles, circles terminology, constructing geometric figures and nets of 3D solids."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Mensuration and Data Interpretation",
                    "description": "Area of composite shapes, volume calculations, metric conversion grids and double bar graph interpretation."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 5 Maths Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 5 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 5 English",
            text: "Explore syllabus units and expert tutoring for Class 5 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-5/english",
          },
          {
            tag: "Subject",
            title: "Class 5 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 5 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-5/science",
          },
          {
            tag: "Assessment",
            title: "Class 5 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 5 Maths with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "english": {
      classNum: 5,
      classId: "class-5",
      subjectId: "english",
      subjectLabel: "English",
      meta: {
        title: "Class 5 English Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 5 English tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-5/english",
      },
      hero: {
        h1: "Class 5 English Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 5 English aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 5 English programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Literature analysis, advanced grammar, formal essays, comprehension and creative composition.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 5 English",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 5 English",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 5 English Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Literature Comprehension and Analysis",
                    "description": "Analysing narrative structures, character traits, themes, figurative language and inferential reasoning."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Advanced Grammar Concepts",
                    "description": "Correlative conjunctions, indefinite pronouns, adjective clauses, transitive and intransitive verbs."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Tense Systems and Modals",
                    "description": "Future tenses, present and past perfect tenses, modal verbs expressing permission, ability and obligation."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Punctuation and Direct Speech Rules",
                    "description": "Inverted commas, reporting verbs, capitalizing quotes and converting basic statements to reported form."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Structured Composition and Writing",
                    "description": "Formal applications, descriptive narrative essays, dialogue writing and opinion writing on current topics."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Critical Prose and Poetry Study",
                    "description": "Poetic devices, metaphorical language, tone analysis, analytical unseen passage comprehension and summaries."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Comprehensive Grammar Principles",
                    "description": "Phrasal verbs, interrogative adverbs, conditional clauses, prepositional phrases and concord rules."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Verb Conjugation and Active Voice",
                    "description": "Complete tense paradigms, perfect continuous tenses, active to passive conversion foundations."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Sentence Transformations and Mechanics",
                    "description": "Simple, compound and complex sentence structures, synthesis using conjunctions, and reported speech."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Advanced Writing Formats",
                    "description": "Formal letters to editors, event reports, structured story writing from prompts, and book analysis essays."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 5 English Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 5 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 5 Maths",
            text: "Explore syllabus units and expert tutoring for Class 5 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-5/maths",
          },
          {
            tag: "Subject",
            title: "Class 5 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 5 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-5/science",
          },
          {
            tag: "Assessment",
            title: "Class 5 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 5 English with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "science": {
      classNum: 5,
      classId: "class-5",
      subjectId: "science",
      subjectLabel: "Science/EVS",
      meta: {
        title: "Class 5 Science EVS Tuition India | CBSE & ICSE",
        description: "Live online Class 5 Science/EVS tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-5/science",
      },
      hero: {
        h1: "Class 5 Science/EVS Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 5 Science/EVS aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 5 Science/EVS programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Human body systems, living organisms, matter, energy, Earth systems and scientific inquiry.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 5 Science/EVS",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 5 Science/EVS",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 5 Science/EVS Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Nervous System and Sense Organs",
                    "description": "Brain, spinal cord, sensory nerves, reflex responses and maintaining mental and sensory health."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Food, Health and Diseases",
                    "description": "Communicable and non-communicable diseases, vaccination, balanced nutrition and hygiene."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Plant and Animal Adaptations",
                    "description": "Seed germination conditions, vegetative reproduction, extreme habitat survival and food webs."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Matter, States and Chemical Changes",
                    "description": "Atoms and molecules overview, physical versus chemical changes, states of matter and solutions."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Earth, Moon, Sun and Space Exploration",
                    "description": "Earth layers, eclipses, artificial satellites, renewable energy technologies and space missions."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Human Organ Systems and Physiology",
                    "description": "Circulatory and excretory systems, kidney filtration, heart anatomy, blood components and health."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Plant Physiology and Reproduction",
                    "description": "Pollination types, fertilization, seed structure, dispersal agents and vegetative propagation methods."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Microorganisms and Ecological Balance",
                    "description": "Beneficial and harmful bacteria, fungi, viruses, decomposition, food preservation and ecological pyramids."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Solids, Liquids, Gases and Energy Forms",
                    "description": "Kinetic theory basics, expansion on heating, conduction, convection, radiation and simple circuits."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Natural Catastrophes and Conservation",
                    "description": "Earthquakes, volcanoes, tsunamis, disaster management, soil erosion control and environmental stewardship."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 5 Science/EVS Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 5 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 5 Maths",
            text: "Explore syllabus units and expert tutoring for Class 5 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-5/maths",
          },
          {
            tag: "Subject",
            title: "Class 5 English",
            text: "Explore syllabus units and expert tutoring for Class 5 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-5/english",
          },
          {
            tag: "Assessment",
            title: "Class 5 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 5 Science/EVS with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
  },
  "class-6": {
    "maths": {
      classNum: 6,
      classId: "class-6",
      subjectId: "maths",
      subjectLabel: "Maths",
      meta: {
        title: "Class 6 Maths Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 6 Maths tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-6/maths",
      },
      hero: {
        h1: "Class 6 Maths Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 6 Maths aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 6 Maths programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Integers, fractions, decimals, algebra, mensuration and data handling.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 6 Maths",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 6 Maths",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 6 Maths Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Knowing Our Numbers and Whole Numbers",
                    "description": "Large numbers in practical situations, Indian and International system comparison, estimation and properties of whole numbers."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Playing with Numbers",
                    "description": "Factors and multiples, prime and composite numbers, divisibility tests, prime factorization, HCF and LCM."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Integers and Number Line Operations",
                    "description": "Negative numbers, representation of integers on a number line, addition and subtraction of integers."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Fractions and Decimals",
                    "description": "Fraction representation, equivalent fractions, operations on fractions, decimal place value and arithmetic."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Introduction to Algebra",
                    "description": "Concept of variables, algebraic expressions, forming equations from practical statements and solving simple equations."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Mensuration and Data Handling",
                    "description": "Perimeter and area of regular and irregular figures, collection and organization of data, pictographs and bar graphs."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Number Systems and Set Theory",
                    "description": "Natural numbers, whole numbers, integers, representation of sets, elements of sets and Venn diagram foundations."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Fractions, Decimals and Rational Thinking",
                    "description": "Types of fractions, operations with BODMAS order, terminating and recurring decimals, and real-life problems."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Exponents and Algebraic Expressions",
                    "description": "Laws of exponents, algebraic terminology, like and unlike terms, addition, subtraction and evaluation of expressions."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Linear Equations in One Variable",
                    "description": "Forming simple equations, solving linear equations by transposition method and checking solutions."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Ratio, Proportion and Unitary Method",
                    "description": "Simplifying ratios, proportion properties, direct proportion problems and practical consumer applications."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Geometry, Mensuration and Statistics",
                    "description": "Angles, parallel lines, triangles, polygons, perimeter and area of quadrilaterals, frequency distribution tables."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 6 Maths Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 6 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 6 English",
            text: "Explore syllabus units and expert tutoring for Class 6 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-6/english",
          },
          {
            tag: "Subject",
            title: "Class 6 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 6 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-6/science",
          },
          {
            tag: "Assessment",
            title: "Class 6 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 6 Maths with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "english": {
      classNum: 6,
      classId: "class-6",
      subjectId: "english",
      subjectLabel: "English",
      meta: {
        title: "Class 6 English Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 6 English tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-6/english",
      },
      hero: {
        h1: "Class 6 English Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 6 English aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 6 English programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Prose, poetry, grammar, comprehension and textbook learning.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 6 English",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 6 English",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 6 English Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Prose Reading and Critical Thinking",
                    "description": "Reading middle-school prose texts, understanding central themes, character development and inferential questioning."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Poetic Devices and Appreciation",
                    "description": "Rhyme schemes, imagery, alliteration, personification and thematic analysis of classic and modern poems."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Functional Grammar and Parts of Speech",
                    "description": "Detailed review of nouns, pronouns, adjectives, verbs, adverbs, prepositions and conjunctions in context."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Tense Systems and Subject-Verb Agreement",
                    "description": "Mastering simple, continuous and perfect tenses, rules of concord and error identification in sentences."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Composition and Formal Writing",
                    "description": "Notice writing, formal and informal letters, factual descriptions and structured essay composition."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Literary Analysis and Unseen Prose",
                    "description": "In-depth comprehension of literary prose, vocabulary in context, author's tone and summarizing key narrative points."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Poetry Analysis and Figures of Speech",
                    "description": "Detailed exploration of metaphors, similes, onomatopoeia, rhythmic patterns and expressing personal response."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Rigorous Grammar and Sentence Synthesis",
                    "description": "Clause analysis, relative clauses, active and passive voice foundations, direct and indirect speech basics."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Vocabulary, Idioms and Phrasal Verbs",
                    "description": "Etymology basics, antonyms and synonyms, common idiomatic expressions and precision in word choice."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Creative Composition and Functional Formats",
                    "description": "Narrative and descriptive essays, formal letter writing, email writing formats and diary entries."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 6 English Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 6 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 6 Maths",
            text: "Explore syllabus units and expert tutoring for Class 6 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-6/maths",
          },
          {
            tag: "Subject",
            title: "Class 6 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 6 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-6/science",
          },
          {
            tag: "Assessment",
            title: "Class 6 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 6 English with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "science": {
      classNum: 6,
      classId: "class-6",
      subjectId: "science",
      subjectLabel: "Science/EVS",
      meta: {
        title: "Class 6 Science EVS Tuition India | CBSE & ICSE",
        description: "Live online Class 6 Science/EVS tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-6/science",
      },
      hero: {
        h1: "Class 6 Science/EVS Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 6 Science/EVS aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 6 Science/EVS programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Living organisms, materials, motion, measurement, magnets and electricity.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 6 Science/EVS",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 6 Science/EVS",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 6 Science/EVS Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Food Components and Sources",
                    "description": "Nutrient classes, balanced diet, deficiency diseases, tests for starch, proteins and fats in food items."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Sorting and Separation of Materials",
                    "description": "Grouping materials by properties, solubility, transparency, methods of separation like filtration, sedimentation and decantation."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Living Organisms and Their Surroundings",
                    "description": "Habitats, terrestrial and aquatic adaptations, biotic and abiotic components, characteristics of living beings."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Motion and Measurement of Distances",
                    "description": "Standard metric units of length, rectilinear, circular and periodic motion, measurement techniques."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Light, Shadows and Reflections",
                    "description": "Transparent, translucent and opaque objects, pinhole cameras, mirror reflections and rectilinear propagation of light."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Electricity, Circuits and Magnets",
                    "description": "Electric cells, open and closed circuits, conductors and insulators, magnetic poles and magnetic field properties."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Matter, Elements and Compounds",
                    "description": "Kinetic particle theory of matter, characteristics of elements, chemical symbols, compounds and mixtures."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Plant and Animal Biology",
                    "description": "Cell structure overview, plant tissues and organs, classification of plants and animals, life processes."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Health, Hygiene and Human Physiology",
                    "description": "Human digestive system, circulatory system overview, contagious diseases, hygiene practices and first aid."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Forces, Motion and Simple Machines",
                    "description": "Types of forces, measurement of force, mechanical advantage, levers of first, second and third classes."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Energy, Light and Sound",
                    "description": "Forms of energy, law of conservation of energy, light reflection laws, propagation of sound through media."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Electricity, Magnetism and Static Charges",
                    "description": "Electrostatic charges, basic electric circuits, resistance overview, magnetic induction and electromagnets."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 6 Science/EVS Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 6 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 6 Maths",
            text: "Explore syllabus units and expert tutoring for Class 6 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-6/maths",
          },
          {
            tag: "Subject",
            title: "Class 6 English",
            text: "Explore syllabus units and expert tutoring for Class 6 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-6/english",
          },
          {
            tag: "Assessment",
            title: "Class 6 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 6 Science/EVS with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
  },
  "class-7": {
    "maths": {
      classNum: 7,
      classId: "class-7",
      subjectId: "maths",
      subjectLabel: "Maths",
      meta: {
        title: "Class 7 Maths Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 7 Maths tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-7/maths",
      },
      hero: {
        h1: "Class 7 Maths Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 7 Maths aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 7 Maths programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Rational numbers, algebraic expressions, percentages, geometry and practical math.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 7 Maths",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 7 Maths",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 7 Maths Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Integers and Rational Numbers",
                    "description": "Properties of integer addition and multiplication, rational number concepts, representation on number lines and arithmetic."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Fractions and Decimals",
                    "description": "Multiplication and division of fractions, decimal division by powers of ten, and multi-step practical problems."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Simple Equations",
                    "description": "Setting up equations from word problems, solving equations through transposition, and real-life mathematical modeling."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Lines, Angles and Triangles",
                    "description": "Complementary and supplementary angles, vertically opposite angles, transversals, angle sum property and exterior angles."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Comparing Quantities",
                    "description": "Ratios, percentage calculations, profit and loss percentages, and simple interest formulas and applications."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Perimeter, Area and Exponents",
                    "description": "Area of parallelograms and triangles, circumference and area of circles, laws of exponents and standard form notation."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Integers, Rational Numbers and Set Operations",
                    "description": "Properties of rational numbers, decimal representations, union and intersection of sets with Venn diagrams."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Exponents, Powers and Scientific Notation",
                    "description": "Negative exponents, laws of indices, expressing very large and small quantities in standard scientific form."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Algebraic Expressions and Polynomial Operations",
                    "description": "Degree of polynomials, addition, subtraction, multiplication of algebraic expressions and linear inequalities."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Commercial Mathematics",
                    "description": "Percentages, profit and loss with discounts, overhead expenses, VAT/GST concepts and simple interest calculations."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Geometry and Congruence",
                    "description": "Congruence criteria of triangles (SSS, SAS, ASA, RHS), geometric constructions using compass and straightedge."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Mensuration and Statistical Graphs",
                    "description": "Area and perimeter of rectilinear figures, area of paths and borders, mean, median, mode and grouped frequency bar charts."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 7 Maths Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 7 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 7 English",
            text: "Explore syllabus units and expert tutoring for Class 7 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-7/english",
          },
          {
            tag: "Subject",
            title: "Class 7 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 7 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-7/science",
          },
          {
            tag: "Assessment",
            title: "Class 7 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 7 Maths with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "english": {
      classNum: 7,
      classId: "class-7",
      subjectId: "english",
      subjectLabel: "English",
      meta: {
        title: "Class 7 English Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 7 English tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-7/english",
      },
      hero: {
        h1: "Class 7 English Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 7 English aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 7 English programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Literature, formal letters, functional grammar, comprehension and creative writing.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 7 English",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 7 English",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 7 English Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Prose Analysis and Comprehension",
                    "description": "Analytical reading of classic and contemporary prose, tracing narrative themes, subtext and character growth."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Poetry Appreciation and Literary Forms",
                    "description": "Exploring lyrical poetry, balladic structures, figurative expressions, symbolism and poetic style comparison."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Comprehensive Grammar Principles",
                    "description": "Non-finite verbs like gerunds and participles, modal verbs, conditional sentences and active-passive voice."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Reported Speech and Sentence Synthesis",
                    "description": "Transforming statements, commands and questions into indirect speech, joining sentences using connectives."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Writing Formats and Composition",
                    "description": "Formal letters to editors and authorities, notices, biographical sketches, narrative and argumentative essays."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Literary Prose and Critical Reflection",
                    "description": "Close reading of literary extracts, stylistic evaluation, authorial perspective, unseen comprehension and precis writing."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Poetic Craft and Thematic Analysis",
                    "description": "Metaphorical extensions, oxymorons, tone shifts, rhythm patterns and comparative poetic evaluation."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Advanced Grammar and Concord",
                    "description": "Complex sentence analysis, noun, adjective and adverb clauses, subjunctive mood and pronoun-antecedent agreement."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Voice, Speech and Syntax Transformations",
                    "description": "Complete voice transformations in all tenses, reported speech with diverse reporting verbs, sentence restructuring."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Writing Skills and Formal Composition",
                    "description": "Formal business and editorial letters, narrative and argumentative compositions, book reviews and dialogue writing."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 7 English Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 7 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 7 Maths",
            text: "Explore syllabus units and expert tutoring for Class 7 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-7/maths",
          },
          {
            tag: "Subject",
            title: "Class 7 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 7 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-7/science",
          },
          {
            tag: "Assessment",
            title: "Class 7 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 7 English with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "science": {
      classNum: 7,
      classId: "class-7",
      subjectId: "science",
      subjectLabel: "Science/EVS",
      meta: {
        title: "Class 7 Science EVS Tuition India | CBSE & ICSE",
        description: "Live online Class 7 Science/EVS tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-7/science",
      },
      hero: {
        h1: "Class 7 Science/EVS Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 7 Science/EVS aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 7 Science/EVS programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Nutrition in plants and animals, heat transfer, physical and chemical changes, motion and electricity.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 7 Science/EVS",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 7 Science/EVS",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 7 Science/EVS Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Nutrition in Plants and Animals",
                    "description": "Autotrophic nutrition, photosynthesis mechanisms, heterotrophic modes, human digestive organs and animal ingestion."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Heat and Temperature",
                    "description": "Measurement of temperature, laboratory and clinical thermometers, conduction, convection, radiation and sea breeze."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Acids, Bases and Salts",
                    "description": "Natural and chemical indicators, litmus, phenolphthalein, neutralization reactions and daily life applications."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Physical and Chemical Changes",
                    "description": "Distinction between physical and chemical processes, rusting of iron, crystallization and chemical word equations."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Respiration and Transportation in Organisms",
                    "description": "Aerobic and anaerobic cellular respiration, human respiratory system, circulatory system, blood vessels and heart."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Motion, Time and Electric Current",
                    "description": "Uniform and non-uniform motion, speed calculations, distance-time graphs, magnetic and heating effects of current."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Matter, Atomic Structure and Chemical Changes",
                    "description": "Dalton's atomic theory basics, atomic number and mass number, balancing simple chemical equations, valency rules."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Plant Biology and Photosynthesis",
                    "description": "Chloroplast structure, light and dark reactions overview, factors affecting photosynthesis, plant respiration."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Human Organ Systems and Excretion",
                    "description": "Human nervous system, reflex action, urinary system anatomy, nephron filtration function and homeostasis."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Forces, Pressure and Fluids",
                    "description": "Contact and non-contact forces, pressure in liquids and gases, atmospheric pressure measurement and applications."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Heat, Thermodynamics and Light Laws",
                    "description": "Specific heat capacity overview, thermal expansion of solids, liquids and gases, reflection at spherical mirrors."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Electricity, Circuits and Magnetism",
                    "description": "Electric current, potential difference, Ohm's law introductory concepts, magnetic effects of current and electromagnets."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 7 Science/EVS Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 7 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 7 Maths",
            text: "Explore syllabus units and expert tutoring for Class 7 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-7/maths",
          },
          {
            tag: "Subject",
            title: "Class 7 English",
            text: "Explore syllabus units and expert tutoring for Class 7 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-7/english",
          },
          {
            tag: "Assessment",
            title: "Class 7 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 7 Science/EVS with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
  },
  "class-8": {
    "maths": {
      classNum: 8,
      classId: "class-8",
      subjectId: "maths",
      subjectLabel: "Maths",
      meta: {
        title: "Class 8 Maths Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 8 Maths tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-8/maths",
      },
      hero: {
        h1: "Class 8 Maths Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 8 Maths aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 8 Maths programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Exponents, algebraic identities, linear equations, mensuration and practical geometry.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 8 Maths",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 8 Maths",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 8 Maths Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Rational Numbers and Linear Equations",
                    "description": "Closure, commutativity, associativity, distributive properties of rational numbers, and linear equations in one variable."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Understanding Quadrilaterals and Practical Geometry",
                    "description": "Properties of parallelograms, rhombuses, rectangles, squares, kites and polygon angle sum theorems."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Squares, Square Roots, Cubes and Cube Roots",
                    "description": "Prime factorization method, long division method for square roots, decimal square roots and cube root properties."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Algebraic Expressions and Standard Identities",
                    "description": "Multiplying binomials and polynomials, applying standard identities (a+b)², (a-b)², a²-b² and factorization methods."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Mensuration: Surface Area and Volume",
                    "description": "Surface area and volume of cuboids, cubes and cylinders, area of general quadrilaterals and trapeziums."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Exponents, Direct-Inverse Proportions and Graphs",
                    "description": "Laws of negative exponents, direct and inverse proportion applications, and reading Cartesian coordinate graphs."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Rational Numbers, Exponents and Surds Introduction",
                    "description": "Operations on rational numbers, fractional indices, laws of exponents, simplifying surd expressions and scientific notation."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Algebraic Expansions and Factorization",
                    "description": "Expansions of (a±b)², (a±b)³, (x+a)(x+b), factoring by grouping, difference of two squares and trinomial factoring."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Linear Equations and Simultaneous Linear Equations",
                    "description": "Solving linear equations in one variable, introductory simultaneous linear equations in two variables by substitution."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Commercial Mathematics: Compound Interest",
                    "description": "Concept of compound interest, formula-based calculation, appreciation, depreciation and population problems."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Geometry: Quadrilaterals, Circles and Constructions",
                    "description": "Theorems on parallelograms, angle properties of circles, chord properties, constructions with geometric instruments."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Mensuration and Statistics",
                    "description": "Total and curved surface area of cylinders and cones, volume calculations, histograms and frequency polygons."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 8 Maths Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 8 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 8 English",
            text: "Explore syllabus units and expert tutoring for Class 8 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-8/english",
          },
          {
            tag: "Subject",
            title: "Class 8 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 8 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-8/science",
          },
          {
            tag: "Assessment",
            title: "Class 8 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 8 Maths with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "english": {
      classNum: 8,
      classId: "class-8",
      subjectId: "english",
      subjectLabel: "English",
      meta: {
        title: "Class 8 English Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 8 English tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-8/english",
      },
      hero: {
        h1: "Class 8 English Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 8 English aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 8 English programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Literature study, advanced writing formats, functional grammar and unseen passages.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 8 English",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 8 English",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 8 English Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Critical Prose and Thematic Inquiry",
                    "description": "Analyzing diverse prose narratives, identifying conflict, thematic depth, tone, character arcs and textual evidence."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Poetic Forms and Stylistic Interpretation",
                    "description": "Analyzing dramatic monologues, sonnets, free verse, rhythm, hyperbole, irony and symbolic resonance."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Advanced Grammar and Syntactic Control",
                    "description": "Finite and non-finite verbs, participle clauses, gerund phrases, prepositions and prepositional idioms."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Clauses and Sentence Synthesis",
                    "description": "Independent and dependent clauses, relative clauses, conditional clause types, transforming simple to complex sentences."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Formal Composition and Creative Writing",
                    "description": "Formal letters, newspaper reports, speech writing, debate writing, narrative and analytical essays."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Literary Prose and Classical Text Study",
                    "description": "Analyzing classical and modern prose extracts, structural analysis, thematic argumentation, unseen passages and precis."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Advanced Poetic Appreciation",
                    "description": "In-depth study of verse forms, metre, internal rhyme, paradox, juxtaposition and critical review of poems."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Grammar Mastery and Concord",
                    "description": "Subject-verb inversion, cleft sentences, advanced modal usage, subjunctive mood and idiomatic preposition usage."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Transformations and Reported Discourse",
                    "description": "Transformation of sentences without changing meaning, direct to indirect speech with complex clauses, voice shift."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Professional and Creative Writing Formats",
                    "description": "Formal editorial correspondence, argumentative essays, descriptive essays, notice and email writing formats."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 8 English Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 8 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 8 Maths",
            text: "Explore syllabus units and expert tutoring for Class 8 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-8/maths",
          },
          {
            tag: "Subject",
            title: "Class 8 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 8 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-8/science",
          },
          {
            tag: "Assessment",
            title: "Class 8 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 8 English with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "science": {
      classNum: 8,
      classId: "class-8",
      subjectId: "science",
      subjectLabel: "Science/EVS",
      meta: {
        title: "Class 8 Science EVS Tuition India | CBSE & ICSE",
        description: "Live online Class 8 Science/EVS tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-8/science",
      },
      hero: {
        h1: "Class 8 Science/EVS Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 8 Science/EVS aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 8 Science/EVS programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Microorganisms, cell structure, reproduction, force, friction, sound and light.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 8 Science/EVS",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 8 Science/EVS",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 8 Science/EVS Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Crop Production and Management",
                    "description": "Agricultural practices, soil preparation, sowing, irrigation methods, weeding, harvesting and crop storage."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Microorganisms: Friend and Foe",
                    "description": "Classification of microbes, commercial and medicinal uses of bacteria and fungi, pathogens, vaccines and food preservation."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Coal, Petroleum, Combustion and Flame",
                    "description": "Fossil fuels, fractional distillation of petroleum, types of combustion, structure of candle flame and calorific value."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Cell Structure and Functions",
                    "description": "Discovery of cells, cell wall, cell membrane, cytoplasm, nucleus, organelles, plant and animal cell comparison."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Reproduction in Animals and Adolescence",
                    "description": "Sexual and asexual reproduction, male and female reproductive systems, fertilization, hormones and endocrine glands."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Force, Pressure, Friction, Sound and Light",
                    "description": "Contact forces, fluid friction, sound propagation, frequency, amplitude, reflection laws, human eye and dispersion."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Atomic Structure and Chemical Bonding",
                    "description": "Fundamental subatomic particles, Rutherford and Bohr atomic models, electronic configuration, electrovalent and covalent bonding."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Chemical Reactions, Oxides and Carbon",
                    "description": "Types of chemical reactions, reactivity series, acidic, basic and neutral oxides, allotropes of carbon and carbon dioxide."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Plant Biology: Transport and Reproduction",
                    "description": "Diffusion, osmosis, active transport, xylem-phloem conduction, transpiration pull, sexual reproduction in flowering plants."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Human Physiology: Nervous and Endocrine Systems",
                    "description": "Structure of neuron, central and peripheral nervous systems, reflex arcs, endocrine glands, hormones and target organs."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Mechanics, Heat and Waves",
                    "description": "Density and relative density, flotation and Archimedes principle, heat capacity, latent heat, wave motion and sound speed."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Optics, Electricity and Magnetism",
                    "description": "Refraction through glass block, prism dispersion, critical angle, static electricity, electric power and electromagnetism."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 8 Science/EVS Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 8 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 8 Maths",
            text: "Explore syllabus units and expert tutoring for Class 8 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-8/maths",
          },
          {
            tag: "Subject",
            title: "Class 8 English",
            text: "Explore syllabus units and expert tutoring for Class 8 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-8/english",
          },
          {
            tag: "Assessment",
            title: "Class 8 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 8 Science/EVS with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
  },
  "class-9": {
    "maths": {
      classNum: 9,
      classId: "class-9",
      subjectId: "maths",
      subjectLabel: "Maths",
      meta: {
        title: "Class 9 Maths Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 9 Maths tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-9/maths",
      },
      hero: {
        h1: "Class 9 Maths Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 9 Maths aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 9 Maths programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Number systems, polynomials, coordinate geometry, linear equations, geometry and statistics.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 9 Maths",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 9 Maths",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 9 Maths Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Number Systems",
                    "description": "Real numbers, irrational numbers, representation on number line, rationalizing denominators, laws of integral exponents."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Polynomials and Algebraic Identities",
                    "description": "Definition of polynomial, zeros of polynomials, factor theorem, algebraic identities and polynomial factorization."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Coordinate Geometry and Linear Equations in Two Variables",
                    "description": "Cartesian plane, coordinates of a point, graphing linear equations in two variables and finding solutions."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Lines, Angles and Triangles",
                    "description": "Linear pairs, parallel lines with transversals, criteria for congruence of triangles (SAS, ASA, AAS, SSS, RHS)."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Quadrilaterals, Circles and Heron's Formula",
                    "description": "Mid-point theorem, angle subtended by an arc at the center, cyclic quadrilaterals and area of triangles using Heron's formula."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Surface Areas, Volumes and Statistics",
                    "description": "Surface area and volume of spheres, hemispheres, right circular cones, and grouped frequency distribution analysis."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Pure Arithmetic, Rational and Irrational Numbers",
                    "description": "Rational and irrational numbers, surds, simplifying radicals, rationalization of surds and compound interest without tables."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Expansions, Factorization and Simultaneous Equations",
                    "description": "Algebraic identities, factoring trinomials and difference of squares, solving simultaneous linear equations by algebraic methods."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Indices, Logarithms and Coordinate Geometry",
                    "description": "Laws of fractional indices, fundamental laws of logarithms, distance formula, slope of a line and coordinate geometry."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Triangles, Polygons and Theorems on Area",
                    "description": "Congruency of triangles, isosceles triangle theorems, interior and exterior angles of polygons, theorems on area of parallelograms."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Trigonometry and Circular Functions",
                    "description": "Trigonometric ratios of acute angles, standard angles (30°, 45°, 60°), trigonometric identities and simple height-distance concepts."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Mensuration and Statistical Measures",
                    "description": "Perimeter and area of plane figures, surface area and volume of three-dimensional solids, mean and median for raw and grouped data."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 9 Maths Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 9 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 9 English",
            text: "Explore syllabus units and expert tutoring for Class 9 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-9/english",
          },
          {
            tag: "Subject",
            title: "Class 9 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 9 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-9/science",
          },
          {
            tag: "Assessment",
            title: "Class 9 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 9 Maths with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "english": {
      classNum: 9,
      classId: "class-9",
      subjectId: "english",
      subjectLabel: "English",
      meta: {
        title: "Class 9 English Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 9 English tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-9/english",
      },
      hero: {
        h1: "Class 9 English Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 9 English aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 9 English programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Board-specific literature, grammar, comprehension, formal writing and creative composition.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 9 English",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 9 English",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 9 English Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Prescribed Board Literature Study",
                    "description": "In-depth textual analysis of prescribed CBSE literature prose and drama, themes, character motivation and critical appreciation."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Poetry Analysis and Poetic Craft",
                    "description": "Detailed interpretation of prescribed poems, structural patterns, symbolism, metaphors, paradoxes and central themes."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Integrated Grammar Skills",
                    "description": "Determiners, tenses, modals, subject-verb concord, reported speech commands, requests, statements and questions."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Editing, Omission and Sentence Reordering",
                    "description": "Detecting grammatical errors in passages, supply omitted words, and rearranging jumbled words into coherent sentences."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Writing Skills and Composition",
                    "description": "Descriptive paragraphs about persons, events and situations, diary entries, and imaginative story writing from prompts."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Literature Drama and Prose Analysis",
                    "description": "Close textual analysis of prescribed drama and prose works, character motives, dramatic irony, staging and textual themes."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Poetic Exploration and Critical Review",
                    "description": "Analysis of poetic form, tone, imagery, thematic progression, personal response and comparative literary essays."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Advanced Grammar and Functional Syntax",
                    "description": "Prepositions, phrasal verbs, sequence of tenses, subject-verb concord, conditional sentences and voice transformations."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Transformation of Sentences and Synthesis",
                    "description": "Transformation between affirmative, negative, interrogative and exclamatory, combining sentences without using and, but or so."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Composition, Letters and Notice-Email Formats",
                    "description": "Narrative, descriptive and argumentative compositions, formal and informal letters, ICSE notice writing and email writing."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 9 English Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 9 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 9 Maths",
            text: "Explore syllabus units and expert tutoring for Class 9 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-9/maths",
          },
          {
            tag: "Subject",
            title: "Class 9 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 9 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-9/science",
          },
          {
            tag: "Assessment",
            title: "Class 9 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 9 English with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "science": {
      classNum: 9,
      classId: "class-9",
      subjectId: "science",
      subjectLabel: "Science/EVS",
      meta: {
        title: "Class 9 Science EVS Tuition India | CBSE & ICSE",
        description: "Live online Class 9 Science/EVS tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-9/science",
      },
      hero: {
        h1: "Class 9 Science/EVS Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 9 Science/EVS aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 9 Science/EVS programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Matter, atoms, molecules, cell biology, tissues, motion, gravitation, work and sound.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 9 Science/EVS",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 9 Science/EVS",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 9 Science/EVS Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Matter in Our Surroundings and Pure Substances",
                    "description": "Physical nature of matter, states of matter, latent heat of fusion and vaporization, solutions, suspensions and colloids."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Atoms, Molecules and Chemical Formulae",
                    "description": "Laws of chemical combination, Dalton's atomic theory, atomic and molecular masses, chemical formulae writing and mole concept."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "The Fundamental Unit of Life: Cell Biology",
                    "description": "Prokaryotic and eukaryotic cells, cell organelles like mitochondria, plastids, endoplasmic reticulum, Golgi apparatus."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Plant and Animal Tissues",
                    "description": "Meristematic and permanent plant tissues, epithelial, connective, muscular and nervous animal tissues and functions."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Motion, Force and Laws of Motion",
                    "description": "Distance, displacement, velocity, acceleration, equations of motion by graphical method, Newton's three laws of motion and momentum."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Gravitation, Work, Energy and Sound",
                    "description": "Universal law of gravitation, acceleration due to gravity, mass and weight, work done, kinetic and potential energy, sound waves."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Language of Chemistry and Chemical Changes",
                    "description": "Symbols, valency, radicals, writing chemical formulae, balancing chemical equations, relative molecular mass and percentage composition."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Atomic Structure and Periodic Table",
                    "description": "Constituents of atom, atomic number, mass number, isotopes, Bohr model, periodic classification overview and valence electrons."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Cell Biology, Tissues and Plant Physiology",
                    "description": "Plant and animal cell ultrastructure, plant tissues, animal tissues, seed structure, germination stages and respiration in plants."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Diversity in Living Organisms and Health",
                    "description": "Five kingdom classification, economic importance of bacteria and fungi, personal hygiene, vector-borne diseases and immunity."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Measurements, Motion and Newton's Laws",
                    "description": "Vernier calipers, screw gauge, simple pendulum, scalar and vector quantities, equations of motion, Newton's laws and momentum."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Heat, Light, Sound and Magnetism",
                    "description": "Thermometry, thermal expansion of matter, reflection at plane and spherical mirrors, echo propagation, static and current electricity."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 9 Science/EVS Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 9 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 9 Maths",
            text: "Explore syllabus units and expert tutoring for Class 9 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-9/maths",
          },
          {
            tag: "Subject",
            title: "Class 9 English",
            text: "Explore syllabus units and expert tutoring for Class 9 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-9/english",
          },
          {
            tag: "Assessment",
            title: "Class 9 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 9 Science/EVS with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
  },
  "class-10": {
    "maths": {
      classNum: 10,
      classId: "class-10",
      subjectId: "maths",
      subjectLabel: "Maths",
      meta: {
        title: "Class 10 Maths Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 10 Maths tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-10/maths",
      },
      hero: {
        h1: "Class 10 Maths Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 10 Maths aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 10 Maths programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Quadratics, arithmetic progressions, trigonometry, coordinate geometry, circles, surface areas, probability and statistics.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 10 Maths",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 10 Maths",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 10 Maths Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Real Numbers and Polynomials",
                    "description": "Fundamental theorem of arithmetic, proofs of irrationality of square root of 2, 3 and 5, zeros of quadratic and cubic polynomials."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Pair of Linear Equations in Two Variables",
                    "description": "Graphical and algebraic methods like substitution and elimination, conditions for consistency and inconsistency."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Quadratic Equations and Arithmetic Progressions",
                    "description": "Standard form of quadratic equations, factoring, quadratic formula, nature of roots, nth term and sum of n terms of an AP."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Coordinate Geometry and Similar Triangles",
                    "description": "Distance formula, section formula, criteria for similarity of triangles (AAA, SSS, SAS), proofs and proportional theorems."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Introduction to Trigonometry and Applications",
                    "description": "Trigonometric ratios, trigonometric values for standard angles, identities (sin²θ+cos²θ=1), heights and distances problems."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Circles, Mensuration, Statistics and Probability",
                    "description": "Tangent theorems, area of sectors and segments of circles, volume of combinations of solids, mean, median, mode and probability."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Commercial Mathematics: GST and Banking",
                    "description": "Goods and Services Tax calculation, intra-state and inter-state tax, recurring deposit accounts and calculating maturity value."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Algebra: Linear Inequations, Quadratics and Matrices",
                    "description": "Solving and graphing linear inequations, quadratic equations by formula, factorization, remainder theorem and matrix operations."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Arithmetic and Geometric Progressions",
                    "description": "General term, sum of first n terms of arithmetic and geometric progressions, word problems on series and sequences."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Coordinate Geometry, Reflection and Section Formula",
                    "description": "Reflection in axes and origin, section formula, midpoint formula, equation of a straight line, intercepts and slopes."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Geometry: Similarity, Circles and Constructions",
                    "description": "Criteria for similarity of triangles, angle and cyclic properties of circles, tangent-secant theorems and geometric constructions."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Mensuration, Trigonometry, Statistics and Probability",
                    "description": "Volume and surface area of cylinders, cones and spheres, heights and distances, ogives, quartiles and single event probability."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 10 Maths Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 10 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 10 English",
            text: "Explore syllabus units and expert tutoring for Class 10 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-10/english",
          },
          {
            tag: "Subject",
            title: "Class 10 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 10 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-10/science",
          },
          {
            tag: "Assessment",
            title: "Class 10 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 10 Maths with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "english": {
      classNum: 10,
      classId: "class-10",
      subjectId: "english",
      subjectLabel: "English",
      meta: {
        title: "Class 10 English Tuition India | CBSE & ICSE | TutorExel",
        description: "Live online Class 10 English tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-10/english",
      },
      hero: {
        h1: "Class 10 English Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 10 English aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 10 English programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Board literature, critical analysis, formal writing formats, comprehensive grammar and reading practice.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 10 English",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 10 English",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 10 English Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Board Literature: Prose and Drama",
                    "description": "Comprehensive study of prescribed CBSE Class 10 prose and drama texts, thematic exposition, character analysis and long answers."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Board Literature: Poetic Appreciation",
                    "description": "In-depth textual interpretation of prescribed poems, rhyme and rhythm, symbolic resonance, central ideas and poetic questions."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Integrated Grammar and Sentence Mechanics",
                    "description": "Mastery of tenses, modals, subject-verb agreement, determiners, reported speech transformations in dialogue passages."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Analytical Paragraph Writing",
                    "description": "Writing analytical paragraphs based on given data, charts, outlines and clues, organizing evidence logically."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Formal Letter Writing and Board Preparation",
                    "description": "Letters of complaint, inquiry, placing orders, letters to editor, time management strategies and full mock exam practice."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Board Literature Drama: Classical Shakespeare",
                    "description": "Line by line textual study of prescribed ICSE drama, thematic conflicts, dramatic irony, character analysis and context questions."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Prescribed Prose and Short Story Analysis",
                    "description": "Detailed reading of prescribed stories, narrative techniques, symbolic meaning, character motivations and essay-type answers."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Prescribed Poetry Interpretation",
                    "description": "Critical analysis of prescribed poems, figures of speech, thematic exploration, poet's craft and structured answer framing."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Grammar Transformations and Prepositions",
                    "description": "Complex sentence transformations without altering meaning, phrasal verbs, prepositions in context, verb tense accuracy."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Composition, Letters, Notice, Email and Comprehension",
                    "description": "Descriptive, narrative and argumentative essays, formal and informal letters, notice and email drafting, unseen passage and precis."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 10 English Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 10 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 10 Maths",
            text: "Explore syllabus units and expert tutoring for Class 10 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-10/maths",
          },
          {
            tag: "Subject",
            title: "Class 10 Science/EVS",
            text: "Explore syllabus units and expert tutoring for Class 10 Science/EVS.",
            buttonText: "Explore Science/EVS",
            href: "/in/subjects/class-10/science",
          },
          {
            tag: "Assessment",
            title: "Class 10 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 10 English with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
    "science": {
      classNum: 10,
      classId: "class-10",
      subjectId: "science",
      subjectLabel: "Science/EVS",
      meta: {
        title: "Class 10 Science EVS Tuition India | CBSE & ICSE",
        description: "Live online Class 10 Science/EVS tuition in India. Master key topics aligned with CBSE and ICSE curriculum standards. Book your free trial lesson now.",
        canonical: "https://www.tutorexel.com/in/subjects/class-10/science",
      },
      hero: {
        h1: "Class 10 Science/EVS Online Tuition",
        subheading: "Live interactive 1-on-1 and small group classes for Class 10 Science/EVS aligned with CBSE and ICSE syllabus.",
        primaryBtn: "Book Free Trial",
        secondaryBtn: "View Learning Units",
      },
      intro: {
        text: "Our Class 10 Science/EVS programme builds deep conceptual mastery, analytical confidence and consistent exam performance through structured curriculum pathways.",
        keyTopics: "Chemical reactions, acids, metals, life processes, reproduction, genetics, light, electricity and magnetic effects.",
        parentTip: "Encourage consistent weekly application of core concepts and celebrate incremental progress to build academic enthusiasm.",
      },
      outcomes: {
        eyebrow: "Learning Outcomes",
        h2: "What Your Child Learns in Class 10 Science/EVS",
        items: [
          "Gains thorough conceptual understanding of every core topic in Class 10 Science/EVS",
          "Solves complex problems independently using structured step-by-step methodologies",
          "Builds exam readiness with regular chapter tests and personalised teacher feedback",
          "Develops analytical thinking and intellectual curiosity across all learning units",
        ],
      },
      curriculum: {
        eyebrow: "Subject Curriculum",
        h2: "Class 10 Science/EVS Learning Units",
        // needs teacher verification against current NCERT and CISCE syllabus
        cbse: {
          verified: false,
          learningFocus: "CBSE aligned curriculum emphasizing NCERT guidelines, conceptual foundations and structured problem solving.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Chemical Reactions, Equations, Acids and Bases",
                    "description": "Types of chemical reactions, balancing equations, pH scale, properties of acids and bases, preparation of sodium compounds and plaster of Paris."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Metals, Non-Metals, Carbon and Its Compounds",
                    "description": "Properties of metals and non-metals, reactivity series, ionic bonding, covalent bonding in carbon, homologous series, functional groups."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Life Processes",
                    "description": "Nutritional mechanisms in plants and humans, cellular respiration, human heart and circulation, kidney filtration and excretory processes."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Control, Coordination, Reproduction and Heredity",
                    "description": "Nervous coordination, brain structure, plant hormones, sexual reproduction in flowering plants, human reproductive systems, Mendel's laws."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Light: Reflection, Refraction and The Human Eye",
                    "description": "Spherical mirrors, mirror formula, refraction through lenses, lens formula, power of lenses, defects of vision and atmospheric refraction."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Electricity, Magnetic Effects and Our Environment",
                    "description": "Ohm's law, resistance factors, series and parallel circuits, Joule's heating effect, magnetic field lines, electromagnetic induction, ecosystems."
          }
],
        },
        // needs teacher verification against current NCERT and CISCE syllabus
        icse: {
          verified: false,
          learningFocus: "ICSE aligned curriculum delivering detailed syllabus depth, analytical exercises and CISCE framework excellence.",
          learningUnits: [
          {
                    "unitNo": "Unit 1",
                    "title": "Periodic Properties, Chemical Bonding and Metallurgy",
                    "description": "Periodic trends in atomic size, ionization energy, electron affinity, electrovalency, covalency, coordinate bonding, extraction of metals."
          },
          {
                    "unitNo": "Unit 2",
                    "title": "Study of Compounds and Organic Chemistry",
                    "description": "Preparation and properties of hydrogen chloride, ammonia, nitric acid, sulphuric acid, nomenclature of hydrocarbons and functional groups."
          },
          {
                    "unitNo": "Unit 3",
                    "title": "Plant Physiology: Absorption, Transpiration and Photosynthesis",
                    "description": "Imbibition, diffusion, osmosis, turgidity, root hair absorption, transpiration mechanism, light and dark phases of photosynthesis."
          },
          {
                    "unitNo": "Unit 4",
                    "title": "Human Anatomy, Genetics and Health",
                    "description": "Circulatory system, excretory system, nervous system, endocrine glands, chromosomes, Mendel's monohybrid and dihybrid crosses."
          },
          {
                    "unitNo": "Unit 5",
                    "title": "Force, Work, Power, Energy and Machines",
                    "description": "Moment of a force, center of gravity, work, energy, power, kinetic and potential energy forms, machines, levers and pulley systems."
          },
          {
                    "unitNo": "Unit 6",
                    "title": "Light Refraction, Spectrum, Sound and Electricity",
                    "description": "Refraction through prism, lens formula, electromagnetic spectrum, reflection of sound waves, Ohm's law, electric circuits and radioactivity."
          }
],
        },
      },
      lockedBox: {
        h2: "Access All Class 10 Science/EVS Resources",
        text: "Get chapter-wise revision notes, high-yield practice worksheets, doubt-clearing sessions and mock assessments.",
        buttonText: "Book Your Free Trial",
      },
      lessonStructure: {
        eyebrow: "Instructional Framework",
        h2: "Our 60-Minute Lesson Architecture",
        steps: [
          {
            stepNum: "01",
            title: "Concept Recall & Warm-Up",
            duration: "10 mins",
            description: "Reviewing prerequisite knowledge and establishing connections with the day's learning objective.",
          },
          {
            stepNum: "02",
            title: "In-Depth Topic Delivery",
            duration: "25 mins",
            description: "Clear explanations with diagrams, formulas, practical models and board-aligned examples.",
          },
          {
            stepNum: "03",
            title: "Supervised Problem Practice",
            duration: "15 mins",
            description: "Independent student problem solving with live error correction and customized guidance.",
          },
          {
            stepNum: "04",
            title: "Consolidation & Assessment",
            duration: "10 mins",
            description: "Quick quiz check, assignment of home practice sheets and discussion of next steps.",
          },
        ],
      },
      keepExploring: {
        h2: "Explore Related Class 10 Subjects",
        cards: [
          {
            tag: "Subject",
            title: "Class 10 Maths",
            text: "Explore syllabus units and expert tutoring for Class 10 Maths.",
            buttonText: "Explore Maths",
            href: "/in/subjects/class-10/maths",
          },
          {
            tag: "Subject",
            title: "Class 10 English",
            text: "Explore syllabus units and expert tutoring for Class 10 English.",
            buttonText: "Explore English",
            href: "/in/subjects/class-10/english",
          },
          {
            tag: "Assessment",
            title: "Class 10 Assessment",
            text: "Evaluate subject skills and pinpoint conceptual gaps with our diagnostic assessment.",
            buttonText: "Book Assessment",
            href: "/in/free-assessment",
          },
        ],
      },
      finalCta: {
        h2: "Excel in Class 10 Science/EVS with TutorExel",
        text: "Book your free trial lesson and see how our tailored CBSE and ICSE tutoring transforms your child's confidence.",
        buttonText: "Book Free Trial",
      },
    },
  },
};
