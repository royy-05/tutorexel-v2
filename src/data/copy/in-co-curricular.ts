import { MusicHubCopy } from "./music-copy-types";

export const IN_CO_CURRICULAR_COPY: MusicHubCopy = {
  meta: {
    title: "Online Music Lessons India | Piano, Guitar | TutorExel",
    description: "Live 1-on-1 piano and guitar lessons for Indian students. Learn from foundational notes to advanced repertoire with qualified teachers. Book a free trial today.",
  },
  hero: {
    h1: "Learn Music from Home Across India",
    text: "Piano and guitar lessons taught live 1-on-1 online with qualified music teachers, convenient for students across India with flexible IST scheduling.",
    primaryCta: {
      text: "Book a Free Trial Lesson",
      href: "/free-trial",
    },
    secondaryCta: {
      text: "Enrol Now",
      href: "/enroll",
    },
  },
  chooseInstrument: {
    h2: "Choose Your Instrument",
    cards: [
      {
        title: "Piano",
        text: "Learn piano from foundational notes to advanced repertoire with structured lessons. Weekly 60-minute 1-on-1 classes with a qualified teacher.",
        bullets: [
          "Ages 5 and above",
          "Beginner through advanced levels",
          "Structured music curriculum",
        ],
        button: {
          text: "Book Piano Trial Lesson",
          href: "/free-trial",
        },
        image: {
          src: "/images/co-curricular/piano-student.png",
          alt: "Online piano lessons for Indian students with qualified teachers",
          width: 600,
          height: 400,
        },
        highlighted: false,
      },
      {
        title: "Guitar",
        text: "Progress from fundamental chords to expressive playing with a structured curriculum, taught 1-on-1 and tailored to your child by a qualified teacher.",
        bullets: [
          "Ages 8 and above",
          "Beginner through advanced levels",
          "Structured music curriculum",
        ],
        button: {
          text: "Book Guitar Trial Lesson",
          href: "/free-trial",
        },
        image: {
          src: "/images/co-curricular/guitar-student.webp",
          alt: "Online guitar lessons for Indian students with qualified teachers",
          width: 600,
          height: 400,
        },
        highlighted: true,
      },
    ],
  },
  moreThanJustLessons: {
    h2: "More Than Just Music Lessons",
    cards: [
      {
        title: "Qualified Teachers",
        desc: "Our music teachers are experienced, dedicated and passionate. They combine performance skills with patient, child-centred pedagogy.",
        icon: "tutors",
      },
      {
        title: "Structured Progression",
        desc: "Every student follows structured lessons with clear progression benchmarks, ensuring transparent progress tracking for parents.",
        icon: "progression",
      },
      {
        title: "Flexible Scheduling",
        desc: "1-on-1 lessons fit seamlessly around school, extracurricular activities and study routines. Learn from home without travel stress.",
        icon: "scheduling",
      },
      {
        title: "Comprehensive Foundation",
        desc: "Students build technique, music theory knowledge and performance confidence with personalised guidance at every stage.",
        icon: "certification",
      },
    ],
  },
  howItWorks: {
    h2: "How It Works",
    steps: [
      {
        number: 1,
        title: "Free Trial",
        description: "Your child experiences a free introductory music session with a qualified teacher.",
      },
      {
        number: 2,
        title: "Level Assessment",
        description: "We determine their current playing ability and place them at the right level.",
      },
      {
        number: 3,
        title: "Weekly Lessons",
        description: "A 60-minute 1-on-1 lesson each week, with guided practice exercises for home.",
      },
      {
        number: 4,
        title: "Skill Progression",
        description: "Your child progresses through structured levels at their own comfortable pace.",
      },
    ],
    image: {
      src: "/images/co-curricular/how_it_works_image.webp",
      alt: "Indian student learning music online with a qualified music teacher",
      width: 800,
      height: 800,
    },
  },
  finalCta: {
    h2: "Ready to Hear Your Child Excel in Music?",
    text: "Start structured online music learning in Piano or Guitar from home in India. Book a free trial lesson today.",
    button: {
      text: "Book Free Trial",
      href: "/free-trial",
    },
    whatsapp: process.env.NEXT_PUBLIC_IN_WHATSAPP
      ? {
          label: process.env.NEXT_PUBLIC_IN_PHONE || "WhatsApp Us",
          href: process.env.NEXT_PUBLIC_IN_WHATSAPP,
        }
      : undefined,
  },
};
