// SEO titles and meta descriptions for the site's commercial ("money") pages, from the
// "Titles and Meta" sheet (Search Console review, 5 Dec 2026). Keyed by region, then the
// path without the region prefix. buildMetadata uses these ahead of any older per-page
// title or description, for the <title>, meta description, Open Graph and Twitter tags.
// Blog posts are edited in WordPress (Rank Math), and legal pages are not included here.

export interface SheetMetaItem {
  title: string;
  description: string;
}

export const SHEET_META: Record<string, Record<string, SheetMetaItem>> = {
  au: {
    "/about": {
      title: "About Us: Qualified Online Tutors for Years 2 to 10",
      description: "Meet the teachers behind our live online tutoring for Australian students in Years 2 to 10: structured lessons and monthly progress reports. Free trial.",
    },
    "/blog": {
      title: "NAPLAN Tips, Study Guides and Parent Advice | Blog",
      description: "Free NAPLAN practice tips, past paper guides, maths and English study help and tutoring advice for Australian parents of Years 2 to 10. Read the guides.",
    },
    "/careers": {
      title: "Online Teaching Opportunities Australia: Online Tutor Jobs",
      description: "Join our team of passionate Australian educators. Tutor students online in primary and middle school Maths, English, or Creative Arts with flexible hours.",
    },
    "/co-curricular": {
      title: "Online Music Lessons Australia | Piano & Guitar, Free Trial",
      description: "Online music lessons in Australia: live 1-on-1 piano and guitar for kids and adults on the Trinity College London syllabus, Initial to Grade 8. Free trial.",
    },
    "/co-curricular/guitar": {
      title: "Online Guitar Lessons Australia | Trinity Grades, Free Trial",
      description: "Live 1-on-1 online guitar lessons for Australians aged 8+, Initial to Grade 8 on the Trinity College London syllabus. A$92/month for 4 classes. Free trial.",
    },
    "/co-curricular/piano": {
      title: "Online Piano Lessons Australia | Trinity Grades, Free Trial",
      description: "Live 1-on-1 online piano lessons for Australian kids and adults, Initial to Grade 8, Trinity College London syllabus. A$92/month for 4 classes. Free trial.",
    },
    "/contact": {
      title: "Contact Us | Book a Free Online Tutoring Trial, Australia",
      description: "Contact an online tutor about Years 2 to 10 maths, English or science by form, email or WhatsApp, and book a free 60-minute trial. We reply within 24 hours.",
    },
    "/exam-prep": {
      title: "Exam Prep Online: NAPLAN, ICAS, OC and Selective Tests",
      description: "Online exam prep for Years 2 to 10: NAPLAN, ICAS, OC, selective school and scholarship tests, with mock tests and live tutors. Free assessment.",
    },
    "/exam-prep/icas": {
      title: "ICAS Preparation Online Australia | ICAS Tutor, Years 2-10",
      description: "Online ICAS preparation for Years 2 to 10. Live maths, English and science lessons, practice papers and mock tests. Book a free assessment today.",
    },
    "/exam-prep/naplan": {
      title: "NAPLAN Tutoring Online | Years 3, 5, 7, 9 Prep for 2027",
      description: "NAPLAN tutoring online for Years 3, 5, 7 and 9: live numeracy, reading, writing and conventions lessons plus mock tests before March 2027. Free trial.",
    },
    "/exam-prep/oc-test": {
      title: "OC Test Preparation Online NSW | Year 4 Tutoring and Mocks",
      description: "OC test preparation for NSW Year 4: reading, mathematical reasoning and thinking skills with live tutors and timed mock tests. Free assessment.",
    },
    "/exam-prep/scholarship": {
      title: "Scholarship Test Preparation Online | ACER, Years 5 to 9",
      description: "Scholarship test preparation for Years 5 to 9: ACER and school scholarship exams in reading, writing, maths and reasoning, with live tutors. Free trial.",
    },
    "/exam-prep/selective": {
      title: "Selective School Test Preparation NSW & VIC | Mock Tests",
      description: "Selective test preparation for NSW Year 6 and Victorian Year 8: reading, writing, maths and thinking skills with live tutors and mocks. Free assessment.",
    },
    "/free-assessment": {
      title: "Free Diagnostic Maths & English Test | Years 2 to 10",
      description: "Find your child's learning gaps with a free online maths and English diagnostic test and a report mapped to the Australian Curriculum. Start free.",
    },
    "/free-trial": {
      title: "Free Online Tutoring Trial Class | 60 Minutes, No Cost",
      description: "Book a free online tutoring trial: a 60-minute live class with an Australian teacher for Years 2-10 in maths, English or science. No cost, no obligation.",
    },
    "/mock-test/naplan": {
      title: "Free NAPLAN Practice Test Online | Years 3, 5, 7 and 9",
      description: "Take a free NAPLAN practice test online for Years 3, 5, 7 and 9: numeracy, reading, conventions and writing questions with answers and explanations.",
    },
    "/online-tutoring": {
      title: "Online Tutoring Services Across Australia | Find Your City",
      description: "Online tutoring services for Years 2 to 10 in Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra and the Gold Coast. From A$92/month. Free trial.",
    },
    "/online-tutoring/adelaide": {
      title: "Tutoring Adelaide: Online Maths & English Tutor, Free Trial",
      description: "Online tutoring for Adelaide students in Years 2 to 10: SA-aligned maths, English and science plus NAPLAN and ICAS prep. From A$92/month. Free trial.",
    },
    "/online-tutoring/brisbane": {
      title: "Tutoring Brisbane: Online Maths & English Tutor, Free Trial",
      description: "Online tutoring for Brisbane students in Years 2 to 10: QLD-aligned maths, English and science plus NAPLAN and ICAS prep. From A$92/month. Free trial.",
    },
    "/online-tutoring/canberra": {
      title: "Tutoring Canberra: Online Maths & English Tutor, Free Trial",
      description: "Online tutoring for Canberra students in Years 2 to 10: ACT-aligned maths, English and science plus NAPLAN and ICAS prep. From A$92/month. Free trial.",
    },
    "/online-tutoring/gold-coast": {
      title: "Tutoring Gold Coast: Online Maths and English Tutor",
      description: "Online tutoring for Gold Coast students in Years 2 to 10: QLD-aligned maths, English and science plus NAPLAN and ICAS prep. From A$92/month. Free trial.",
    },
    "/online-tutoring/melbourne": {
      title: "Tutoring Melbourne: Online Maths & English Tutor, Free Trial",
      description: "Online tutoring for Melbourne kids in Years 2 to 10: Victorian Curriculum maths, English and science plus NAPLAN and selective entry prep. From A$92/month.",
    },
    "/online-tutoring/perth": {
      title: "Tutoring Perth: Online Maths & English Tutor, Free Trial",
      description: "Online tutoring for Perth students in Years 2-10: WA Curriculum (SCSA) maths, English and science plus NAPLAN and ICAS prep. From A$92/month. Free trial.",
    },
    "/online-tutoring/sydney": {
      title: "Tutoring Sydney: Online Maths & English Tutor, Free Trial",
      description: "Online tutoring for Sydney students in Years 2-10: NSW-aligned maths, English and science plus NAPLAN, OC and selective prep. From A$92/month. Free trial.",
    },
    "/pricing": {
      title: "Tutoring Prices Australia: About A$23 per Hour, No Lock-In",
      description: "Tutoring prices per hour from about A$23: A$92 a month per subject for 4 live 1-hour lessons, 1-on-1 or up to 4 students. No lock-in. Book a free trial.",
    },
    "/research": {
      title: "Tutoring Research Australia | Reports on Learning and NAPLAN",
      description: "Research reports and parent surveys on Australian schooling, tutoring trends and online learning, compiled by our education team. Read the latest findings.",
    },
    "/research/australian-tutoring-report-2026": {
      title: "Australian Tutoring Report 2026: Statistics, Parent Survey",
      description: "Read the comprehensive 2026 Australian tutoring report. Key findings on parent sentiment, student academic progress, and primary online learning outcomes.",
    },
    "/results": {
      title: "Online Tutoring Results | Real Student Progress, Australia",
      description: "See real student results and parent feedback from live online tutoring across Australia in Years 2 to 10. Book a free trial and track progress every month.",
    },
    "/subjects": {
      title: "Maths, English and Science Tutor Online | Years 2 to 10",
      description: "Online maths, English and science tutoring for Years 2-10, matched to the Australian Curriculum. 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-10": {
      title: "Year 10 Tutor Online Australia | Maths, English, Science",
      description: "Year 10 tutor online for maths, English and science on the Australian Curriculum. 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-10/english": {
      title: "Year 10 English Tutor Online Australia | Free Trial",
      description: "Year 10 English tutor online for Australian students: sustained argument, literary analysis and senior pathways. Book a free trial class.",
    },
    "/subjects/year-10/maths": {
      title: "Year 10 Maths Tutor Online Australia | Free Trial",
      description: "Year 10 maths tutor online for Australian students: simultaneous equations, trigonometry and senior pathways. Book a free trial class.",
    },
    "/subjects/year-10/science": {
      title: "Year 10 Science Tutoring Online Australia | Free Trial",
      description: "Live online Year 10 science tutoring aligned to the Australian Curriculum. Genetics, evolution, the Big Bang, Newton's laws and chemistry. Book a free trial.",
    },
    "/subjects/year-2": {
      title: "Year 2 Tutor Online Australia | Maths, English, Science",
      description: "Year 2 tutor online for maths, English and science on the Australian Curriculum with NAPLAN prep. 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-2/english": {
      title: "Year 2 English Tutor Online Australia | Free Trial",
      description: "Year 2 English tutor online for Australian students: phonics, reading and writing. Live 1-on-1 or up to 4 students from A$92/month. Book a free trial.",
    },
    "/subjects/year-2/maths": {
      title: "Year 2 Maths Tutor Online Australia | Free Trial",
      description: "Year 2 maths tutor online for Australian students: number, algebra, measurement and statistics. Live 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-2/science": {
      title: "Year 2 Science Tutor Online Australia | Free Trial",
      description: "Year 2 science tutor online for Australian students: sky patterns, sound and changing materials. Live 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-3": {
      title: "Year 3 Tutor Online Australia | Maths, English, Science",
      description: "Year 3 tutor online for maths, English and science on the Australian Curriculum with NAPLAN prep. 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-3/english": {
      title: "Year 3 English Tutor Online | NAPLAN Prep, Free Trial",
      description: "Year 3 English tutor online for Australian students: reading, writing, spelling and grammar built for NAPLAN. Book a free trial class.",
    },
    "/subjects/year-3/maths": {
      title: "Year 3 Maths Tutor Online | NAPLAN Prep, Free Trial",
      description: "Year 3 maths tutor online for Australian students: times tables, fractions, money and NAPLAN numeracy skills. Book a free trial class.",
    },
    "/subjects/year-3/science": {
      title: "Year 3 Science Tutor Online Australia | Free Trial",
      description: "Year 3 science tutor online for Australian students: life cycles, soils, heat and states of matter. Live 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-4": {
      title: "Year 4 Tutor Online Australia | Maths, English, Science",
      description: "Year 4 tutor online for maths, English and science on the Australian Curriculum with NAPLAN prep. 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-4/english": {
      title: "Year 4 English Tutor Online Australia | Free Trial",
      description: "Year 4 English tutor online for Australian students: reading, writing, grammar and spelling for Year 5 NAPLAN. Book a free trial class.",
    },
    "/subjects/year-4/maths": {
      title: "Year 4 Maths Tutor Online Australia | Free Trial",
      description: "Year 4 maths tutor online for Australian students: decimals, fractions and times tables for Year 5 NAPLAN. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/year-4/science": {
      title: "Year 4 Science Tutor Online Australia | Free Trial",
      description: "Year 4 science tutor online for Australian students: food chains, the water cycle, forces and materials. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/year-5": {
      title: "Year 5 Tutor Online Australia | Maths, English, Science",
      description: "Year 5 tutor online for maths, English and science on the Australian Curriculum with NAPLAN prep. 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-5/english": {
      title: "Year 5 English Tutor Online | NAPLAN Prep, Free Trial",
      description: "Year 5 English tutor online for Australian students: reading, persuasive writing, grammar and spelling for NAPLAN. Book a free trial class.",
    },
    "/subjects/year-5/maths": {
      title: "Year 5 Maths Tutor Online | NAPLAN Prep, Free Trial",
      description: "Year 5 maths tutor online for Australian students: decimals to thousandths, fractions and percentages for NAPLAN. Book a free trial class.",
    },
    "/subjects/year-5/science": {
      title: "Year 5 Science Tutor Online Australia | Free Trial",
      description: "Year 5 science tutor online for Australian students: adaptations, erosion, light and states of matter. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/year-6": {
      title: "Year 6 Tutor Online Australia | Maths, English, Science",
      description: "Year 6 tutor online for maths, English and science on the Australian Curriculum with NAPLAN prep. 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-6/english": {
      title: "Year 6 English Tutor Online Australia | Free Trial",
      description: "Year 6 English tutor online for Australian students: essay writing, grammar and reading analysis for Year 7. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/year-6/maths": {
      title: "Year 6 Maths Tutor Online Australia | Free Trial",
      description: "Year 6 maths tutor online for Australian students: integers, fractions, percentages and algebra for Year 7. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/year-6/science": {
      title: "Year 6 Science Tutor Online Australia | Free Trial",
      description: "Year 6 science tutor online for Australian students: habitats, Earth and space, circuits and chemical change. Book a free trial class.",
    },
    "/subjects/year-7": {
      title: "Year 7 Tutor Online Australia | Maths, English, Science",
      description: "Year 7 tutor online for maths, English and science on the Australian Curriculum with NAPLAN prep. 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-7/english": {
      title: "Year 7 English Tutor Online | NAPLAN Prep, Free Trial",
      description: "Year 7 English tutor online for Australian students: analytical writing, literature, grammar and NAPLAN skills. Book a free trial class.",
    },
    "/subjects/year-7/maths": {
      title: "Year 7 Maths Tutor Online | NAPLAN Prep, Free Trial",
      description: "Year 7 maths tutor online for Australian students: integers, ratios, algebra, percentages and NAPLAN numeracy skills. Book a free trial class.",
    },
    "/subjects/year-7/science": {
      title: "Year 7 Science Tutor Online Australia | Free Trial",
      description: "Year 7 science tutor online for Australian students: classification, ecosystems, forces and particle theory. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/year-8": {
      title: "Year 8 Tutor Online Australia | Maths, English, Science",
      description: "Year 8 tutor online for maths, English and science on the Australian Curriculum with NAPLAN prep. 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-8/english": {
      title: "Year 8 English Tutor Online Australia | Free Trial",
      description: "Year 8 English tutor online for Australian students: analytical reading, persuasive writing and literature. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/year-8/maths": {
      title: "Year 8 Maths Tutor Online Australia | Free Trial",
      description: "Year 8 maths tutor online for Australian students: integers, linear algebra, Pythagoras, ratios and probability. Book a free trial class.",
    },
    "/subjects/year-8/science": {
      title: "Year 8 Science Tutor Online Australia | Free Trial",
      description: "Year 8 science tutor online for Australian students: cells, organ systems, plate tectonics, energy and matter. Book a free trial class.",
    },
    "/subjects/year-9": {
      title: "Year 9 Tutor Online Australia | Maths, English, Science",
      description: "Year 9 tutor online for maths, English and science on the Australian Curriculum with NAPLAN prep. 1-on-1 or up to 4 students from A$92/month. Free trial.",
    },
    "/subjects/year-9/english": {
      title: "Year 9 English Tutor Online | NAPLAN Prep, Free Trial",
      description: "Year 9 English tutor online for Australian students: analytical writing, representation and NAPLAN writing. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/year-9/maths": {
      title: "Year 9 Maths Tutor Online | NAPLAN Prep, Free Trial",
      description: "Year 9 maths tutor online for Australian students: quadratics, trigonometry, exponents and probability for NAPLAN. Book a free trial class.",
    },
    "/subjects/year-9/science": {
      title: "Year 9 Science Tutor Online Australia | Free Trial",
      description: "Year 9 science tutor online for Australian students: body regulation, the carbon cycle, atoms and chemical reactions. Book a free trial class.",
    },
    "/subscription": {
      title: "Self Learning eBooks and NAPLAN Worksheets, Years 2 to 10",
      description: "Australian Curriculum eBooks, maths and English worksheets and NAPLAN-style mock tests for self-paced study in Years 2 to 10. Launching soon.",
    },
  },
  us: {
    "/about": {
      title: "About Us: Online Tutors for US Students, Grades 2 to 10",
      description: "Meet the teachers behind our live online tutoring for US students in Grades 2-10: structured lessons, monthly progress reports, small groups. Free trial.",
    },
    "/blog": {
      title: "State Test Guides: STAAR, FAST, CAASPP Study Tips | Blog",
      description: "State test study tips and free guides for STAAR, FAST, CAASPP, NY State Tests, SHSAT and ISEE, plus math and reading help for Grades 2 to 10.",
    },
    "/careers": {
      title: "Online Tutor Jobs USA | Teach Math and Reading From Home",
      description: "Online tutoring jobs for US teachers: teach Grades 2 to 10 math, English or science live from home with flexible hours. See open roles and apply online.",
    },
    "/co-curricular": {
      title: "Online Music Lessons USA | Piano and Guitar, Free Trial",
      description: "Online music lessons for kids and adults in the US: live 1-on-1 piano and guitar on the Trinity College London syllabus, Initial to Grade 8. Free trial.",
    },
    "/co-curricular/guitar": {
      title: "Online Guitar Lessons for Kids and Adults | Free Trial, US",
      description: "Live 1-on-1 online guitar lessons for US students aged 8+, Initial to Grade 8 on the Trinity College London syllabus, with graded exam prep. Free trial.",
    },
    "/co-curricular/piano": {
      title: "Online Piano Lessons for Kids and Adults | Free Trial, US",
      description: "Live 1-on-1 online piano lessons for US kids and adults, Initial to Grade 8 on the Trinity College London syllabus, with graded exam prep. Free trial.",
    },
    "/contact": {
      title: "Contact Us | Book a Free Online Tutoring Trial, USA",
      description: "Contact an online tutor about Grades 2 to 10 math, reading or science by form, email or WhatsApp, and book a free 60-minute trial with a US tutor.",
    },
    "/exam-prep": {
      title: "State Test, MAP, SHSAT and ISEE Prep Online | Free Trial",
      description: "Online test prep for Grades 2 to 10: STAAR, FAST, CAASPP, NY State Tests, MAP Growth, CogAT, SHSAT and ISEE, with mock tests and live tutors.",
    },
    "/exam-prep/caaspp": {
      title: "CAASPP Test Prep and Tutoring Online | Grades 3 to 8",
      description: "CAASPP test prep for California Grades 3 to 8: Smarter Balanced math and ELA tutoring, practice questions and mock tests. Book a free assessment today.",
    },
    "/exam-prep/cogat": {
      title: "CogAT Test Prep Online | Gifted and Talented, Grades 2 to 6",
      description: "Online CogAT test prep for gifted and talented screening in Grades 2 to 6. Verbal, quantitative and nonverbal practice for calm, confident students.",
    },
    "/exam-prep/fast": {
      title: "FAST Test Prep Florida | PM3 Tutoring, Grades 3 to 10",
      description: "Florida FAST test prep online for Grades 3 to 10: B.E.S.T.-aligned reading and math tutoring, practice tests and PM3 mock tests. Book a free assessment.",
    },
    "/exam-prep/map-growth": {
      title: "MAP Test Prep Online | MAP Growth Math and Reading Tutoring",
      description: "MAP Growth test prep for Grades 2 to 10: raise RIT scores in math and reading with live tutors, practice tests and goal tracking. Book a free assessment.",
    },
    "/exam-prep/staar": {
      title: "STAAR Test Prep and Tutoring Online | Grades 3 to 8, 2027",
      description: "STAAR test prep online for Texas Grades 3 to 8: TEKS-aligned math and reading tutoring, practice tests and mock tests before spring 2027. Free assessment.",
    },
    "/exam-prep/state-tests": {
      title: "State Test Prep Online | Grades 3 to 8 Math and ELA Tutoring",
      description: "State test prep for Grades 3 to 8: live math and ELA tutoring plus mock tests for STAAR, FAST, CAASPP, NY State Tests and more. Book a free assessment.",
    },
    "/free-assessment": {
      title: "Free Online Math and Reading Assessment | Grades 2 to 10",
      description: "Find your child's learning gaps with a free online diagnostic assessment in math and reading, with a report mapped to US state standards. Start free today.",
    },
    "/free-trial": {
      title: "Free Online Tutoring Trial Class | 60 Minutes, No Card",
      description: "Book a free online tutoring trial: a 60-minute live class for Grades 2 to 10 in math, reading or science with a US-curriculum tutor. No credit card needed.",
    },
    "/online-tutoring": {
      title: "Virtual Tutoring Near You | Online Tutors in 8 US Cities",
      description: "Virtual tutoring for Grades 2 to 10 in New York, Los Angeles, Chicago, Houston, Dallas, Miami, San Diego and San Jose. Live math and reading. Free trial.",
    },
    "/online-tutoring/chicago": {
      title: "Tutoring Chicago: Online Math & Reading Tutor, Free Trial",
      description: "Online tutoring for Chicago kids in Grades 2 to 10: Illinois-standards math and reading with live tutors. From $84/month. Free trial.",
    },
    "/online-tutoring/dallas": {
      title: "Tutoring Dallas: Online Math & Reading Tutor, Free Trial",
      description: "Online tutoring for Dallas kids in Grades 2 to 10: STAAR math and reading prep with live TEKS tutors, 1-on-1 or up to 4 students. From $84/month. Free trial.",
    },
    "/online-tutoring/houston": {
      title: "Tutoring Houston: Online Math & Reading Tutor, Free Trial",
      description: "Online tutoring for Houston kids in Grades 2 to 10: STAAR math and reading prep with live TEKS tutors, 1-on-1 or up to 4 students. From $84/month. Free trial.",
    },
    "/online-tutoring/los-angeles": {
      title: "Tutoring Los Angeles: Online Math and Reading Tutor",
      description: "Online tutoring for Los Angeles kids in Grades 2 to 10: CAASPP math and ELA prep with live tutors, 1-on-1 or up to 4 students. From $84/month. Free trial.",
    },
    "/online-tutoring/miami": {
      title: "Tutoring Miami: Online Math & Reading Tutor, Free Trial",
      description: "Online tutoring for Miami kids in Grades 2 to 10: Florida FAST reading and math prep with live tutors, 1-on-1 or up to 4 students. From $84/month. Free trial.",
    },
    "/online-tutoring/new-york": {
      title: "Tutoring New York: Online Math & Reading Tutor, Free Trial",
      description: "Online tutoring for New York kids in Grades 2 to 10: NY State Test and SHSAT math and reading prep with live tutors. From $84/month. Book a free trial.",
    },
    "/online-tutoring/san-diego": {
      title: "Tutoring San Diego: Online Math & Reading Tutor, Free Trial",
      description: "Online tutoring for San Diego kids in Grades 2 to 10: CAASPP math and ELA prep with live tutors, 1-on-1 or up to 4 students. From $84/month. Free trial.",
    },
    "/online-tutoring/san-jose": {
      title: "Tutoring San Jose: Online Math & Reading Tutor, Free Trial",
      description: "Online tutoring for San Jose kids in Grades 2 to 10: CAASPP math and ELA prep with live tutors, 1-on-1 or up to 4 students. From $84/month. Free trial.",
    },
    "/pricing": {
      title: "Online Tutoring Prices | $84/Month, About $21 an Hour",
      description: "Tutoring prices from about $21 an hour: $84 a month per subject for 4 live 1-hour lessons, 1-on-1 or up to 4 students. No lock-in contract. Book a free trial.",
    },
    "/research": {
      title: "US Tutoring Research and Reports | K-12 Learning Trends",
      description: "Research and parent surveys on US K-12 learning, tutoring costs and online tutoring outcomes from our education team. Read the latest reports and findings.",
    },
    "/results": {
      title: "Online Tutoring Results | Real Student Progress in the US",
      description: "See real student results and parent feedback from live online tutoring for Grades 2 to 10 in the US. Book a free trial and get monthly progress reports.",
    },
    "/subjects": {
      title: "K-12 Tutoring Online | Math, Reading, Science, Grades 2-10",
      description: "K-12 tutoring online in math, reading and science for Grades 2 to 10, aligned to Common Core and NGSS. Elementary and middle school. From $84/month.",
    },
    "/subjects/grade-10": {
      title: "10th Grade Tutor Online | Math, Reading and Science",
      description: "10th grade tutoring online in math, reading and science, aligned to Common Core and state tests. Live 1-on-1 or up to 4 students from $84/month. Free trial.",
    },
    "/subjects/grade-10/english": {
      title: "10th Grade English Tutor Online | ELA, Free Trial",
      description: "10th grade English and ELA tutor online: rhetoric, analysis and essays. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-10/math": {
      title: "Geometry Tutor Online for 10th Grade | Free Trial",
      description: "Geometry tutor online for 10th graders: proofs, trigonometry and circles. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-10/science": {
      title: "10th Grade Science Tutor Online | NGSS, Free Trial",
      description: "10th grade science tutor online for US kids: chemistry, physics, space and climate. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-2": {
      title: "2nd Grade Tutor Online | Math, Reading and Science",
      description: "2nd grade tutoring online in math, reading and science, aligned to Common Core and state tests. Live 1-on-1 or up to 4 students from $84/month. Free trial.",
    },
    "/subjects/grade-2/english": {
      title: "2nd Grade Reading Tutor Online | ELA Help, Free Trial",
      description: "2nd grade reading and ELA tutor online: phonics, fluent reading and early writing. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-2/math": {
      title: "2nd Grade Math Tutor Online | Common Core, Free Trial",
      description: "2nd grade math tutor online for US kids: number sense, algebra, geometry and data. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-2/science": {
      title: "2nd Grade Science Tutor Online | NGSS, Free Trial",
      description: "2nd grade science tutor online for US kids: matter, plants, habitats and landforms. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-3": {
      title: "3rd Grade Tutor Online | Math, Reading and Science",
      description: "3rd grade tutoring online in math, reading and science, aligned to Common Core and state tests. Live 1-on-1 or up to 4 students from $84/month. Free trial.",
    },
    "/subjects/grade-3/english": {
      title: "3rd Grade Reading Tutor Online | ELA Help, Free Trial",
      description: "3rd grade reading and ELA tutor online: reading, writing and grammar. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-3/math": {
      title: "3rd Grade Math Tutor Online | Common Core, Free Trial",
      description: "3rd grade math tutor online for US kids: multiplication, fractions and more. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-3/science": {
      title: "3rd Grade Science Tutor Online | NGSS, Free Trial",
      description: "3rd grade science tutor online for US kids: life cycles, forces, weather and more. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-4": {
      title: "4th Grade Tutor Online | Math, Reading and Science",
      description: "4th grade tutoring online in math, reading and science, aligned to Common Core and state tests. Live 1-on-1 or up to 4 students from $84/month. Free trial.",
    },
    "/subjects/grade-4/english": {
      title: "4th Grade Reading Tutor Online | ELA Help, Free Trial",
      description: "4th grade reading and ELA tutor online: reading, writing and grammar. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-4/math": {
      title: "4th Grade Math Tutor Online | Common Core, Free Trial",
      description: "4th grade math tutor online for US kids: fractions, decimals and multi-digit operations. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-4/science": {
      title: "4th Grade Science Tutor Online | NGSS, Free Trial",
      description: "4th grade science tutor online for US kids: energy, waves, Earth's surface and design. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-5": {
      title: "5th Grade Tutor Online | Math, Reading and Science",
      description: "5th grade tutoring online in math, reading and science, aligned to Common Core and state tests. Live 1-on-1 or up to 4 students from $84/month. Free trial.",
    },
    "/subjects/grade-5/english": {
      title: "5th Grade Reading Tutor Online | ELA Help, Free Trial",
      description: "5th grade reading and ELA tutor online: reading, writing and grammar. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-5/math": {
      title: "5th Grade Math Tutor Online | Common Core, Free Trial",
      description: "5th grade math tutor online for US kids: decimals, fractions and volume. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-5/science": {
      title: "5th Grade Science Tutor Online | NGSS, Free Trial",
      description: "5th grade science tutor online for US kids: matter, ecosystems, Earth and space. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-6": {
      title: "6th Grade Tutor Online | Math, Reading and Science",
      description: "6th grade tutoring online in math, reading and science, aligned to Common Core and state tests. Live 1-on-1 or up to 4 students from $84/month. Free trial.",
    },
    "/subjects/grade-6/english": {
      title: "6th Grade English Tutor Online | ELA, Free Trial",
      description: "6th grade English and ELA tutor online: reading, argument writing and grammar. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-6/math": {
      title: "6th Grade Math Tutor Online | Common Core, Free Trial",
      description: "6th grade math tutor online for US kids: ratios, integers, algebra and statistics. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-6/science": {
      title: "6th Grade Science Tutor Online | NGSS, Free Trial",
      description: "6th grade science tutor online for US kids: ecosystems, space, matter and energy. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-7": {
      title: "7th Grade Tutor Online | Math, Reading and Science",
      description: "7th grade tutoring online in math, reading and science, aligned to Common Core and state tests. Live 1-on-1 or up to 4 students from $84/month. Free trial.",
    },
    "/subjects/grade-7/english": {
      title: "7th Grade English Tutor Online | ELA, Free Trial",
      description: "7th grade English and ELA tutor online: analysis, argument writing and grammar. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-7/math": {
      title: "7th Grade Math Tutor Online | Common Core, Free Trial",
      description: "7th grade math tutor online for US kids: proportions, rational numbers and equations. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-7/science": {
      title: "7th Grade Science Tutor Online | NGSS, Free Trial",
      description: "7th grade science tutor online for US kids: cells, body systems, genetics and evolution. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-8": {
      title: "8th Grade Tutor Online | Math, Reading and Science",
      description: "8th grade tutoring online in math, reading and science, aligned to Common Core and state tests. Live 1-on-1 or up to 4 students from $84/month. Free trial.",
    },
    "/subjects/grade-8/english": {
      title: "8th Grade English Tutor Online | ELA, Free Trial",
      description: "8th grade English and ELA tutor online: analysis, argument writing and grammar. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-8/math": {
      title: "8th Grade Math Tutor Online | Common Core, Free Trial",
      description: "8th grade math tutor online for US kids: linear equations, functions and geometry. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-8/science": {
      title: "8th Grade Science Tutor Online | NGSS, Free Trial",
      description: "8th grade science tutor online for US kids: matter, forces, energy, waves and Earth science. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-9": {
      title: "9th Grade Tutor Online | Math, Reading and Science",
      description: "9th grade tutoring online in math, reading and science, aligned to Common Core and state tests. Live 1-on-1 or up to 4 students from $84/month. Free trial.",
    },
    "/subjects/grade-9/english": {
      title: "9th Grade English Tutor Online | ELA, Free Trial",
      description: "9th grade English and ELA tutor online: analysis, argument and writing. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-9/math": {
      title: "Algebra 1 Tutor Online for 9th Grade | Free Trial",
      description: "Algebra 1 tutor online for 9th graders: quadratics, systems and modeling. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subjects/grade-9/science": {
      title: "9th Grade Science Tutor Online | NGSS, Free Trial",
      description: "9th grade science tutor online for US kids: cells, genetics and evolution. Live 1-on-1 or up to 4 students from $84/month. Book a free trial.",
    },
    "/subscription": {
      title: "Math and Reading Worksheets and eBooks, Grades 2 to 10",
      description: "Math and reading worksheets, eBooks and state-test-style practice for self-paced study in Grades 2 to 10, aligned to Common Core. Launching soon.",
    },
  },
  ca: {
    "/": {
      title: "Online Tutoring in Canada | Grades 2 to 10 | TutorExel",
      description: "Live online tutoring in math, English and science for Grades 2-10 on the Ontario, BC and Alberta curricula, with EQAO prep. From C$92/month. Free trial.",
    },
    "/about": {
      title: "About Us: Online Tutors for Canadian Students, Grades 2-10",
      description: "Meet the teachers behind our live online tutoring for Canadian students in Grades 2 to 10: provincial curriculum lessons and monthly progress reports.",
    },
    "/blog": {
      title: "EQAO, OSSLT and PAT Study Guides | Canadian Parent Blog",
      description: "Free study guides for EQAO, OSSLT, Alberta PATs and BC FSA, plus math, science and essay help for Canadian parents of Grades 2 to 10. Read the latest.",
    },
    "/careers": {
      title: "Online Tutor Jobs Canada | Teach Math and English From Home",
      description: "Online tutoring jobs for Canadian teachers: teach Grades 2 to 10 math, English or science live from home with flexible hours. See open roles and apply.",
    },
    "/co-curricular": {
      title: "Online Music Lessons Canada | Piano and Guitar, Free Trial",
      description: "Online music lessons in Canada: live 1-on-1 piano and guitar for kids and adults on the Trinity College London syllabus, Initial to Grade 8. Free trial.",
    },
    "/co-curricular/guitar": {
      title: "Online Guitar Lessons Canada | Trinity Grades, Free Trial",
      description: "Live 1-on-1 online guitar lessons for Canadian students aged 8+, Initial to Grade 8 on the Trinity College London syllabus. C$92/month. Book a free trial.",
    },
    "/co-curricular/piano": {
      title: "Online Piano Lessons Canada | Trinity Grades, Free Trial",
      description: "Live 1-on-1 online piano lessons for Canadian kids and adults, Initial to Grade 8 on the Trinity College London syllabus. C$92/month. Book a free trial.",
    },
    "/contact": {
      title: "Contact Us | Book a Free Online Tutoring Trial, Canada",
      description: "Contact an online tutor about Grades 2 to 10 math, English or science by form, email or WhatsApp, and book a free 60-minute trial with a Canadian tutor.",
    },
    "/exam-prep": {
      title: "EQAO, OSSLT, PAT and FSA Test Prep Online | Free Trial",
      description: "Online test prep in Canada: Ontario EQAO and OSSLT, Alberta PATs, BC FSA and gifted CCAT tests, with mock tests and live tutors. Book a free assessment.",
    },
    "/exam-prep/eqao": {
      title: "EQAO Tutoring and Test Prep Online | Grades 3, 6 and 9",
      description: "EQAO tutoring online for Ontario Grades 3, 6 and 9: reading, writing and math practice, Grade 9 math mock tests and live tutors. Free assessment.",
    },
    "/exam-prep/fsa": {
      title: "BC FSA Practice Test and Prep | Grades 4 and 7",
      description: "BC FSA prep online for Grades 4 and 7: reading, writing and numeracy practice tests with live tutors who know the BC curriculum. Free assessment.",
    },
    "/exam-prep/gifted": {
      title: "Gifted Test Prep Ontario | CCAT Practice, Grades 2 to 6",
      description: "Gifted test prep for Ontario Grades 2 to 6: CCAT verbal, quantitative and nonverbal practice with live tutors and mock tests. Book a free assessment.",
    },
    "/exam-prep/osslt": {
      title: "OSSLT Test Prep Online Ontario | Grade 9 and 10, Free Trial",
      description: "Online OSSLT prep for Ontario students in Grades 9 and 10. Reading and writing practice for the literacy requirement. Book a free assessment.",
    },
    "/exam-prep/pat": {
      title: "Alberta PAT Test Prep Online | Grades 6 and 9, Free Trial",
      description: "Online Alberta PAT prep for Grades 6 and 9. Programs of study aligned English, math and science lessons with mock tests. Book a free assessment.",
    },
    "/free-assessment": {
      title: "Free Online Math and English Assessment | Grades 2 to 10",
      description: "Get a free math and English assessment online: find your child's learning gaps with a diagnostic test and report mapped to your province's curriculum.",
    },
    "/free-trial": {
      title: "Free Online Tutoring Trial Class Canada | 60 Minutes",
      description: "Book a free online tutoring trial: a 60-minute live class for Grades 2-10 in math, English or science with a tutor who knows your province. No obligation.",
    },
    "/online-tutoring": {
      title: "Tutors for Kids Near Me | Online Tutoring Across Canada",
      description: "Tutors for kids near me? Online tutors in Toronto, Mississauga, Brampton, Ottawa, Vancouver, Calgary and Edmonton for Grades 2-10. Free trial.",
    },
    "/online-tutoring/brampton": {
      title: "Tutoring Brampton: Online Math & English Tutor, Free Trial",
      description: "Online tutoring for Brampton students in Grades 2-10: Ontario curriculum math, English and science plus EQAO and OSSLT prep. From C$92/month. Free trial.",
    },
    "/online-tutoring/calgary": {
      title: "Tutoring Calgary: Online Math & English Tutor, Free Trial",
      description: "Online tutoring for Calgary students in Grades 2 to 10: Alberta curriculum math, English and science plus PAT prep. From C$92/month, 1-on-1 or up to 4 students.",
    },
    "/online-tutoring/edmonton": {
      title: "Online Tutoring in Edmonton | Math, English & Science",
      description: "Live online tutoring for Edmonton students in Grades 2 to 10: math, English and science on the Alberta Programs of Study, plus PAT prep. Book a free assessment.",
    },
    "/online-tutoring/mississauga": {
      title: "Tutoring Mississauga: Online Math and English Tutor",
      description: "Online tutoring for Mississauga students in Grades 2 to 10: Ontario curriculum math, English and science plus EQAO and OSSLT prep. From C$92/month.",
    },
    "/online-tutoring/ottawa": {
      title: "Tutoring Ottawa: Online Math & English Tutor, Free Trial",
      description: "Online tutoring for Ottawa students in Grades 2 to 10: Ontario curriculum math, English and science plus EQAO and OSSLT prep. From C$92/month. Free trial.",
    },
    "/online-tutoring/toronto": {
      title: "Tutoring Toronto: Online Math & English Tutor, Free Trial",
      description: "Online tutoring for Toronto students in Grades 2 to 10: Ontario curriculum math, English and science plus EQAO and OSSLT prep. From C$92/month. Free trial.",
    },
    "/online-tutoring/vancouver": {
      title: "Tutoring Vancouver: Online Math & English Tutor, Free Trial",
      description: "Online tutoring for Vancouver students in Grades 2 to 10: BC curriculum math, English and science plus FSA prep. From C$92/month, 1-on-1 or up to 4 students.",
    },
    "/pricing": {
      title: "Tutoring Prices Canada: About C$23 per Hour, No Lock-In",
      description: "Tutoring prices per hour from about C$23: C$92 a month per subject for 4 live 1-hour lessons, 1-on-1 or up to 4 students. No lock-in. Book a free trial.",
    },
    "/research": {
      title: "Canadian Tutoring Research and Reports | Learning Trends",
      description: "Research and parent surveys on Canadian schooling, tutoring costs and online learning outcomes from our education team. Read the findings.",
    },
    "/results": {
      title: "Online Tutoring Results | Student Progress in Canada",
      description: "See real student results and parent feedback from live online tutoring for Grades 2 to 10 in Canada. Book a free trial and get monthly progress reports.",
    },
    "/subjects": {
      title: "Elementary and Middle School Tutoring Online Canada",
      description: "Elementary and middle school tutoring online in math, English and science, Grades 2-10, matched to your province's curriculum. From C$92/month. Free trial.",
    },
    "/subjects/grade-10": {
      title: "Grade 10 Tutor Online Canada | Math, English, Science",
      description: "Grade 10 tutoring online in math, English and science, matched to your province's curriculum. Live 1-on-1 or up to 4 students from C$92/month. Free trial.",
    },
    "/subjects/grade-10/english": {
      title: "Grade 10 English Tutor Online | OSSLT Prep, Free Trial",
      description: "Grade 10 English tutor online, matched to your province's curriculum: analysis, argument and literacy test skills. Book a free trial class.",
    },
    "/subjects/grade-10/math": {
      title: "Grade 10 Math Tutor Online Canada | Free Trial",
      description: "Grade 10 math tutor online, matched to your province's curriculum: quadratics, trigonometry and geometry. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-10/science": {
      title: "Grade 10 Science Tutor Online Canada | Free Trial",
      description: "Grade 10 science tutor online, matched to your province's curriculum: genetics, space, climate, forces and chemistry. Book a free trial class.",
    },
    "/subjects/grade-2": {
      title: "Grade 2 Tutor Online Canada | Math, English, Science",
      description: "Grade 2 tutoring online in math, English and science, matched to your province's curriculum. Live 1-on-1 or up to 4 students from C$92/month. Book a free trial.",
    },
    "/subjects/grade-2/english": {
      title: "Grade 2 English Tutor Online Canada | Free Trial",
      description: "Grade 2 English tutor online, matched to your province's curriculum: phonics, reading, writing and spelling. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-2/math": {
      title: "Grade 2 Math Tutor Online Canada | Free Trial",
      description: "Grade 2 math tutor online, matched to your province's curriculum: number sense, algebra, geometry and data. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-2/science": {
      title: "Grade 2 Science Tutor Online Canada | Free Trial",
      description: "Grade 2 science tutor online, matched to your province's curriculum: animals, materials, water and machines. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-3": {
      title: "Grade 3 Tutor Online Canada | Math, English, Science",
      description: "Grade 3 tutoring online in math, English and science, matched to your province's curriculum. Live 1-on-1 or up to 4 students from C$92/month. Book a free trial.",
    },
    "/subjects/grade-3/english": {
      title: "Grade 3 English Tutor Online Canada | EQAO Prep, Free Trial",
      description: "Grade 3 English tutor online, matched to your province's curriculum: reading, writing, grammar and spelling. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-3/math": {
      title: "Grade 3 Math Tutor Online Canada | EQAO Prep, Free Trial",
      description: "Grade 3 math tutor online, matched to your province's curriculum: multiplication, fractions, money and time. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-3/science": {
      title: "Grade 3 Science Tutor Online Canada | Free Trial",
      description: "Grade 3 science tutor online, matched to your province's curriculum: plants, structures, forces and soil. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-4": {
      title: "Grade 4 Tutor Online Canada | Math, English, Science",
      description: "Grade 4 tutoring online in math, English and science, matched to your province's curriculum. Live 1-on-1 or up to 4 students from C$92/month. Book a free trial.",
    },
    "/subjects/grade-4/english": {
      title: "Grade 4 English Tutor Online Canada | Free Trial",
      description: "Grade 4 English tutor online, matched to your province's curriculum: reading, writing, grammar and Canadian spelling. Book a free trial class.",
    },
    "/subjects/grade-4/math": {
      title: "Grade 4 Math Tutor Online Canada | Free Trial",
      description: "Grade 4 math tutor online, matched to your province's curriculum: multiplication, fractions, decimals and money. Book a free trial class.",
    },
    "/subjects/grade-4/science": {
      title: "Grade 4 Science Tutor Online Canada | Free Trial",
      description: "Grade 4 science tutor online, matched to your province's curriculum: habitats, light, sound, gears and rocks. Book a free trial class.",
    },
    "/subjects/grade-5": {
      title: "Grade 5 Tutor Online Canada | Math, English, Science",
      description: "Grade 5 tutoring online in math, English and science, matched to your province's curriculum. Live 1-on-1 or up to 4 students from C$92/month. Book a free trial.",
    },
    "/subjects/grade-5/english": {
      title: "Grade 5 English Tutor Online Canada | Free Trial",
      description: "Grade 5 English tutor online, matched to your province's curriculum: reading, writing, grammar and spelling. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-5/math": {
      title: "Grade 5 Math Tutor Online Canada | Free Trial",
      description: "Grade 5 math tutor online, matched to your province's curriculum: decimals, fractions, percent and volume. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-5/science": {
      title: "Grade 5 Science Tutor Online Canada | Free Trial",
      description: "Grade 5 science tutor online, matched to your province's curriculum: body systems, matter, forces and energy. Book a free trial class.",
    },
    "/subjects/grade-6": {
      title: "Grade 6 Tutor Online Canada | Math, English, Science",
      description: "Grade 6 tutoring online in math, English and science, matched to your province's curriculum. Live 1-on-1 or up to 4 students from C$92/month. Book a free trial.",
    },
    "/subjects/grade-6/english": {
      title: "Grade 6 English Tutor Online Canada | EQAO Prep, Free Trial",
      description: "Grade 6 English tutor online, matched to your province's curriculum: reading, essays, grammar and spelling. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-6/math": {
      title: "Grade 6 Math Tutor Online Canada | EQAO Prep, Free Trial",
      description: "Grade 6 math tutor online, matched to your province's curriculum: fractions, percent, ratios and algebra. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-6/science": {
      title: "Grade 6 Science Tutor Online Canada | Free Trial",
      description: "Grade 6 science tutor online, matched to your province's curriculum: biodiversity, electricity, flight and space. Book a free trial class.",
    },
    "/subjects/grade-7": {
      title: "Grade 7 Tutor Online Canada | Math, English, Science",
      description: "Grade 7 tutoring online in math, English and science, matched to your province's curriculum. Live 1-on-1 or up to 4 students from C$92/month. Book a free trial.",
    },
    "/subjects/grade-7/english": {
      title: "Grade 7 English Tutor Online Canada | Free Trial",
      description: "Grade 7 English tutor online, matched to your province's curriculum: analysis, essays, grammar and spelling. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-7/math": {
      title: "Grade 7 Math Tutor Online Canada | Free Trial",
      description: "Grade 7 math tutor online, matched to your province's curriculum: integers, ratios, percent and algebra. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-7/science": {
      title: "Grade 7 Science Tutor Online Canada | Free Trial",
      description: "Grade 7 science tutor online, matched to your province's curriculum: ecosystems, mixtures, mechanisms and heat. Book a free trial class.",
    },
    "/subjects/grade-8": {
      title: "Grade 8 Tutor Online Canada | Math, English, Science",
      description: "Grade 8 tutoring online in math, English and science, matched to your province's curriculum. Live 1-on-1 or up to 4 students from C$92/month. Book a free trial.",
    },
    "/subjects/grade-8/english": {
      title: "Grade 8 English Tutor Online Canada | Free Trial",
      description: "Grade 8 English tutor online, matched to your province's curriculum: literary analysis, argument and writing. Book a free trial class.",
    },
    "/subjects/grade-8/math": {
      title: "Grade 8 Math Tutor Online Canada | Free Trial",
      description: "Grade 8 math tutor online, matched to your province's curriculum: linear relations, Pythagoras and probability. Book a free trial class.",
    },
    "/subjects/grade-8/science": {
      title: "Grade 8 Science Tutor Online Canada | Free Trial",
      description: "Grade 8 science tutor online, matched to your province's curriculum: cells, Earth science, energy and matter. Book a free trial class.",
    },
    "/subjects/grade-9": {
      title: "Grade 9 Tutor Online Canada | Math, English, Science",
      description: "Grade 9 tutoring online in math, English and science, matched to your province's curriculum. Live 1-on-1 or up to 4 students from C$92/month. Book a free trial.",
    },
    "/subjects/grade-9/english": {
      title: "Grade 9 English Tutor Online Canada | Free Trial",
      description: "Grade 9 English tutor online, matched to your province's curriculum: analysis, argument and essay writing. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-9/math": {
      title: "Grade 9 Math Tutor Online Canada | EQAO Prep, Free Trial",
      description: "Grade 9 math tutor online, matched to your province's curriculum: quadratics, trigonometry and probability. Live 1-on-1 or up to 4 students. Book a free trial.",
    },
    "/subjects/grade-9/science": {
      title: "Grade 9 Science Tutor Online Canada | Free Trial",
      description: "Grade 9 science tutor online, matched to your province's curriculum: body systems, carbon cycle, energy and atoms. Book a free trial class.",
    },
    "/subscription": {
      title: "Math and English Worksheets and eBooks, Grades 2 to 10",
      description: "Canadian curriculum math and English eBooks, worksheets and EQAO-style practice for self-paced study in Grades 2 to 10. Launching soon.",
    },
  },
  nz: {
    "/about": {
      title: "About Us: Online Tutors for New Zealand Students",
      description: "Meet the teachers behind our live online tutoring for New Zealand students in Years 2 to 10: NZ Curriculum lessons and monthly progress reports.",
    },
    "/blog": {
      title: "NZ Parent Guides: Maths, Tutoring and Study Tips | Blog",
      description: "Free guides for New Zealand parents: maths explained simply, tutoring costs, how to choose a tutor and PAT and e-asTTle tips for Years 2 to 10.",
    },
    "/careers": {
      title: "Online Tutor Jobs NZ | Teach Maths and English From Home",
      description: "Online tutoring jobs for New Zealand teachers: teach Years 2 to 10 maths, English or science live from home with flexible hours. See roles and apply.",
    },
    "/co-curricular": {
      title: "Online Music Lessons NZ | Piano and Guitar, Free Trial",
      description: "Online music lessons in NZ: live 1-on-1 piano and guitar for kids and adults on the Trinity College London syllabus, Initial to Grade 8. Book a free trial.",
    },
    "/co-curricular/guitar": {
      title: "Online Guitar Lessons NZ | Trinity Grades, Free Trial",
      description: "Live 1-on-1 online guitar lessons for New Zealand students aged 8+, Initial to Grade 8 on the Trinity College London syllabus. Book a free trial lesson.",
    },
    "/co-curricular/piano": {
      title: "Online Piano Lessons NZ | Trinity Grades, Free Trial",
      description: "Live 1-on-1 online piano lessons for New Zealand kids and adults, Initial to Grade 8 on the Trinity College London syllabus. Book a free trial lesson.",
    },
    "/contact": {
      title: "Contact Us | Book a Free Online Tutoring Trial, NZ",
      description: "Contact an online tutor in NZ about Years 2 to 10 maths, English or science by form, email or WhatsApp, and book a free 60-minute trial class.",
    },
    "/exam-prep": {
      title: "PAT, e-asTTle, ICAS and Scholarship Test Prep Online NZ",
      description: "Online test prep for New Zealand Years 2 to 10: PAT, e-asTTle, ICAS and NCEA literacy and numeracy readiness, with mock tests and live tutors.",
    },
    "/exam-prep/e-asttle": {
      title: "e-asTTle Test: Login, Levels and Practice Guide for NZ",
      description: "Looking for the e-asTTle student or teacher login? Find the official link, what e-asTTle levels and scores mean, and practice tips. Free trial class.",
    },
    "/exam-prep/icas": {
      title: "ICAS Preparation NZ | Practice Papers and Tutors, Years 2-10",
      description: "ICAS preparation for NZ students in Years 2 to 10: practice papers, mock tests and live maths, English and science tutors. Book a free assessment today.",
    },
    "/exam-prep/ncea": {
      title: "NCEA Literacy and Numeracy Prep Online | Years 9 and 10",
      description: "Get ready for the NCEA literacy and numeracy co-requisite tests in Years 9 and 10 with live online tutors, practice tasks and mock tests. Free assessment.",
    },
    "/exam-prep/pat": {
      title: "PAT Preparation Online NZ | Years 3 to 10, Free Trial",
      description: "Online PAT preparation for Years 3 to 10. Maths, reading and punctuation tutoring that builds real skills for school progress tests. Book a free assessment.",
    },
    "/free-assessment": {
      title: "Free Online Maths and English Assessment | NZ Years 2-10",
      description: "Find your child's learning gaps with a free online diagnostic assessment in maths and English, with a report mapped to the NZ Curriculum. Start free today.",
    },
    "/free-trial": {
      title: "Free Online Tutoring Trial Class NZ | 60 Minutes",
      description: "Book a free online tutoring trial in NZ: a 60-minute live class for Years 2 to 10 in maths, English or science with an NZ Curriculum tutor. No obligation.",
    },
    "/online-tutoring": {
      title: "Online Tutoring NZ by City | Auckland, Wellington and More",
      description: "Live online tutoring for Years 2 to 10 in Auckland, Wellington, Christchurch, Hamilton, Tauranga and Dunedin. Maths, English and science. Free trial class.",
    },
    "/online-tutoring/auckland": {
      title: "Tutoring Auckland: Online Maths Classes, Free Trial",
      description: "Online tutoring and maths classes for Auckland kids in Years 2-10 on the NZ Curriculum, with PAT and e-asTTle prep. From NZ$100/month. Free trial.",
    },
    "/online-tutoring/christchurch": {
      title: "Tutoring Christchurch: Online Maths Classes, Free Trial",
      description: "Online tutoring and maths classes for Christchurch kids in Years 2-10 on the NZ Curriculum, with PAT and e-asTTle prep. From NZ$100/month. Free trial.",
    },
    "/online-tutoring/dunedin": {
      title: "Tutoring Dunedin: Online Maths Classes, Free Trial",
      description: "Online tutoring and maths classes for Dunedin kids in Years 2-10 on the NZ Curriculum, with PAT and e-asTTle prep. From NZ$100/month. Free trial.",
    },
    "/online-tutoring/hamilton": {
      title: "Tutoring Hamilton NZ: Online Maths Classes, Free Trial",
      description: "Online tutoring and maths classes for Hamilton kids in Years 2-10 on the NZ Curriculum, with PAT and e-asTTle prep. From NZ$100/month. Free trial.",
    },
    "/online-tutoring/tauranga": {
      title: "Tutoring Tauranga: Online Maths Classes, Free Trial",
      description: "Online tutoring and maths classes for Tauranga kids in Years 2-10 on the NZ Curriculum, with PAT and e-asTTle prep. From NZ$100/month. Free trial.",
    },
    "/online-tutoring/wellington": {
      title: "Tutoring Wellington: Online Maths Classes, Free Trial",
      description: "Online tutoring and maths classes for Wellington kids in Years 2-10 on the NZ Curriculum, with PAT and e-asTTle prep. From NZ$100/month. Free trial.",
    },
    "/pricing": {
      title: "Online Tutoring Prices NZ | NZ$100/Month, 4 Live Lessons",
      description: "Tutoring prices in NZ from about NZ$25 an hour: NZ$100 a month per subject for 4 live 1-hour lessons, 1-on-1 or up to 4 students. No lock-in. Free trial.",
    },
    "/research": {
      title: "NZ Tutoring Research and Reports | Learning Trends",
      description: "Research and parent surveys on New Zealand schooling, tutoring costs and online learning outcomes from our education team. Read the latest findings.",
    },
    "/results": {
      title: "Online Tutoring Results | Student Progress in New Zealand",
      description: "See real student results and parent feedback from live online tutoring for Years 2-10 in New Zealand. Book a free trial and get monthly progress reports.",
    },
    "/subjects": {
      title: "Maths, English and Science Tutor Online NZ | Years 2-10",
      description: "Online maths, English and science tutoring for Years 2 to 10, aligned to the NZ Curriculum. 1-on-1 or up to 4 students from NZ$100/month. Free trial.",
    },
    "/subjects/year-10": {
      title: "Year 10 Tutor Online NZ | Maths, English and Science",
      description: "Year 10 tutoring online in maths, English and science, aligned to the NZ Curriculum. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial class.",
    },
    "/subjects/year-10/english": {
      title: "Year 10 English Tutor Online NZ | NCEA Ready, Free Trial",
      description: "Year 10 English tutor online for Kiwi students: analysis, argument and writing. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-10/maths": {
      title: "Year 10 Maths Tutor Online NZ | NCEA Ready, Free Trial",
      description: "Year 10 maths tutor online for Kiwi students: number, algebra, measurement and statistics. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-10/science": {
      title: "Year 10 Science Tutor Online NZ | NCEA Ready, Free Trial",
      description: "Year 10 science tutor online for Kiwi students: genetics, space, climate, forces and chemistry. Live 1-on-1 or up to 4 students from NZ$100/month. Free trial.",
    },
    "/subjects/year-2": {
      title: "Year 2 Tutor Online NZ | Maths, English and Science",
      description: "Year 2 tutoring online in maths, English and science, aligned to the NZ Curriculum. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial class.",
    },
    "/subjects/year-2/english": {
      title: "Year 2 English Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 2 English tutor online for Kiwi students: phonics, reading and writing. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-2/maths": {
      title: "Year 2 Maths Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 2 maths tutor online for Kiwi students: number, algebra, measurement and statistics. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-2/science": {
      title: "Year 2 Science Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 2 science tutor online for Kiwi students: animals, materials, water and machines. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-3": {
      title: "Year 3 Tutor Online NZ | Maths, English and Science",
      description: "Year 3 tutoring online in maths, English and science, aligned to the NZ Curriculum. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial class.",
    },
    "/subjects/year-3/english": {
      title: "Year 3 English Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 3 English tutor online for Kiwi students: reading, writing and grammar. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-3/maths": {
      title: "Year 3 Maths Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 3 maths tutor online for Kiwi students: number, algebra, measurement and statistics. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-3/science": {
      title: "Year 3 Science Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 3 science tutor online for Kiwi students: plants, structures, forces and soil. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-4": {
      title: "Year 4 Tutor Online NZ | Maths, English and Science",
      description: "Year 4 tutoring online in maths, English and science, aligned to the NZ Curriculum. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial class.",
    },
    "/subjects/year-4/english": {
      title: "Year 4 English Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 4 English tutor online for Kiwi students: reading, writing and grammar. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-4/maths": {
      title: "Year 4 Maths Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 4 maths tutor online for Kiwi students: number, algebra, measurement and statistics. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-4/science": {
      title: "Year 4 Science Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 4 science tutor online for Kiwi students: habitats, light, sound, gears and rocks. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-5": {
      title: "Year 5 Tutor Online NZ | Maths, English and Science",
      description: "Year 5 tutoring online in maths, English and science, aligned to the NZ Curriculum. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial class.",
    },
    "/subjects/year-5/english": {
      title: "Year 5 English Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 5 English tutor online for Kiwi students: reading, writing and grammar. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-5/maths": {
      title: "Year 5 Maths Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 5 maths tutor online for Kiwi students: number, algebra, measurement and statistics. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-5/science": {
      title: "Year 5 Science Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 5 science tutor online for Kiwi students: body systems, matter, forces and energy. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-6": {
      title: "Year 6 Tutor Online NZ | Maths, English and Science",
      description: "Year 6 tutoring online in maths, English and science, aligned to the NZ Curriculum. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial class.",
    },
    "/subjects/year-6/english": {
      title: "Year 6 English Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 6 English tutor online for Kiwi students: reading, writing and grammar. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-6/maths": {
      title: "Year 6 Maths Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 6 maths tutor online for Kiwi students: number, algebra, measurement and statistics. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-6/science": {
      title: "Year 6 Science Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 6 science tutor online for Kiwi students: biodiversity, electricity, flight and space. Live 1-on-1 or up to 4 students from NZ$100/month. Free trial.",
    },
    "/subjects/year-7": {
      title: "Year 7 Tutor Online NZ | Maths, English and Science",
      description: "Year 7 tutoring online in maths, English and science, aligned to the NZ Curriculum. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial class.",
    },
    "/subjects/year-7/english": {
      title: "Year 7 English Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 7 English tutor online for Kiwi students: reading, writing and grammar. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-7/maths": {
      title: "Year 7 Maths Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 7 maths tutor online for Kiwi students: number, algebra, measurement and statistics. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-7/science": {
      title: "Year 7 Science Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 7 science tutor online for Kiwi students: ecosystems, mixtures, machines and Earth. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-8": {
      title: "Year 8 Tutor Online NZ | Maths, English and Science",
      description: "Year 8 tutoring online in maths, English and science, aligned to the NZ Curriculum. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial class.",
    },
    "/subjects/year-8/english": {
      title: "Year 8 English Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 8 English tutor online for Kiwi students: analysis, argument and writing. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-8/maths": {
      title: "Year 8 Maths Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 8 maths tutor online for Kiwi students: number, algebra, measurement and statistics. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-8/science": {
      title: "Year 8 Science Tutor Online NZ | NZ Curriculum, Free Trial",
      description: "Year 8 science tutor online for Kiwi students: cells, Earth science, energy and matter. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-9": {
      title: "Year 9 Tutor Online NZ | Maths, English and Science",
      description: "Year 9 tutoring online in maths, English and science, aligned to the NZ Curriculum. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial class.",
    },
    "/subjects/year-9/english": {
      title: "Year 9 English Tutor Online NZ | NCEA Ready, Free Trial",
      description: "Year 9 English tutor online for Kiwi students: analysis, argument and writing. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-9/maths": {
      title: "Year 9 Maths Tutor Online NZ | NCEA Ready, Free Trial",
      description: "Year 9 maths tutor online for Kiwi students: number, algebra, measurement and statistics. Live 1-on-1 or up to 4 students from NZ$100/month. Book a free trial.",
    },
    "/subjects/year-9/science": {
      title: "Year 9 Science Tutor Online NZ | NCEA Ready, Free Trial",
      description: "Year 9 science tutor online for Kiwi students: body systems, carbon cycle, energy and atoms. Live 1-on-1 or up to 4 students from NZ$100/month. Free trial.",
    },
    "/subscription": {
      title: "Maths and English Worksheets and eBooks NZ, Years 2 to 10",
      description: "NZ Curriculum maths and English eBooks, worksheets and PAT-style practice for self-paced study in Years 2 to 10. Launching soon.",
    },
  },
};
