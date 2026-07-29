import { defaultCta } from "../shared/defaults";
import type { Exam } from "./types";

export const ielts: Exam = {
  slug: "ielts",
  title: "IELTS",
  shortTitle: "IELTS",
  cardDescription:
    "The world's most widely accepted English proficiency test for study, work, and migration.",
  heroTitle: "IELTS Preparation Programs.",
  heroDescription:
    "Prepare for the International English Language Testing System with structured guidance, realistic practice, and expert instruction.",
  metaTitle: "IELTS Preparation",
  metaDescription:
    "Expert online IELTS preparation with personalized study plans, mock exams, and instructor support for Academic and General Training modules.",
  overview:
    "IELTS is one of the world's most widely accepted English language proficiency tests for study, work, and migration. Edvantage helps learners build the skills and confidence needed to achieve their target band score.",
  scoringSummary: "Band scores from 0 to 9 for each skill and overall performance",
  whoShouldTakeIt: [
    "Students applying to universities in English-speaking countries",
    "Professionals seeking skilled migration or work visas",
    "Learners who need an internationally recognized English proficiency credential",
  ],
  examFormat: [
    "Listening, Reading, Writing, and Speaking modules",
    "Academic and General Training test formats",
    "Band scores from 0 to 9 for each skill and overall performance",
  ],
  preparationHighlights: [
    "Personalized study plans aligned to your target band score",
    "Full-length mock tests with detailed performance feedback",
    "Live classes and writing/speaking practice with expert instructors",
  ],
  acceptedDestinations: [
    "canada",
    "australia",
    "united-kingdom",
    "new-zealand",
  ],
  relatedPrograms: ["live", "self-paced", "one-on-one"],
  compare: {
    purpose: "English Language Proficiency",
    acceptedFor: "Study, Migration & Work",
    difficulty: "Intermediate",
    bestFor: "University & immigration applicants",
  },
  faq: [
    {
      question: "Which IELTS module should I take?",
      answer:
        "Academic IELTS is typically required for university admission and professional registration, while General Training is often used for migration, work visas, and some training programs. Requirements vary by institution and visa category.",
    },
    {
      question: "How long does IELTS preparation take?",
      answer:
        "Preparation timelines depend on your current English level and target band score. Many learners follow a structured plan over several weeks of consistent study before sitting the exam.",
    },
    {
      question: "How is IELTS scored?",
      answer:
        "IELTS reports band scores from 0 to 9 for Listening, Reading, Writing, and Speaking, plus an overall band score. Each institution or immigration authority sets its own minimum requirements.",
    },
    {
      question: "Can I prepare for IELTS entirely online?",
      answer:
        "Yes. Edvantage delivers IELTS preparation online, including live instruction, self-paced materials, mock tests, and personalized feedback — accessible from anywhere in the world.",
    },
    {
      question: "How often can I take IELTS?",
      answer:
        "IELTS is offered frequently at test centres worldwide. You can retake the exam when you are ready, subject to availability and any policies set by your target institution or visa program.",
    },
  ],
  cta: {
    ...defaultCta,
    title: "Start Your IELTS Preparation Journey.",
    primaryLabel: "Explore IELTS Programs",
    primaryHref: "/programs",
    secondaryLabel: "Talk to an Advisor",
    secondaryHref: "/contact",
  },
  landing: {
    heroCta: {
      primaryLabel: "Explore IELTS Programs",
      primaryHref: "/programs",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "modules",
      modulesLabel: "Test Modules",
      modulesCaption: "Structured preparation across all required skills",
    },
    whatIs: {
      title: "What is IELTS?",
      description:
        "The International English Language Testing System (IELTS) measures English language proficiency for people who want to study, work, or migrate to countries where English is used. Recognized by universities, employers, and immigration authorities worldwide, IELTS assesses your ability to listen, read, write, and speak in English through tasks that reflect real-life academic and everyday contexts.",
    },
    moduleVariants: {
      title: "Academic vs General Training",
      description:
        "IELTS offers two test modules. Choosing the correct module is essential, as requirements differ by purpose and destination.",
      variants: [
        {
          name: "IELTS Academic",
          description:
            "Designed for people applying for higher education or professional registration. Tasks reflect academic language and contexts found in university study.",
          bestFor: "University admission & professional registration",
        },
        {
          name: "IELTS General Training",
          description:
            "Focuses on everyday English skills used in social and workplace environments. Often required for migration and some work or training programs.",
          bestFor: "Migration, work visas & training programs",
        },
      ],
    },
    whoShouldTake: {
      title: "Who Should Take IELTS?",
      description:
        "IELTS is suitable for anyone who needs to demonstrate English proficiency for international education, employment, or immigration purposes.",
      items: [
        "Students applying to undergraduate or postgraduate programs abroad",
        "Professionals seeking registration in English-speaking countries",
        "Skilled migration and work visa applicants",
        "Individuals who need a globally recognized English language credential",
      ],
    },
    testFormat: {
      title: "IELTS Test Format",
      description:
        "IELTS evaluates four language skills in a single test session. The total test time is approximately 2 hours and 45 minutes, with Speaking often scheduled separately.",
      sections: [
        {
          name: "Listening",
          description:
            "Four recorded monologues and conversations covering a range of accents and contexts.",
          detail: "Approx. 30 minutes · 40 questions",
        },
        {
          name: "Reading",
          description:
            "Three reading passages with tasks assessing comprehension, detail, and inference. Content differs between Academic and General Training modules.",
          detail: "60 minutes · 40 questions",
        },
        {
          name: "Writing",
          description:
            "Two writing tasks — Task 1 (report or letter) and Task 2 (essay) — evaluating coherence, vocabulary, and grammatical range.",
          detail: "60 minutes · 2 tasks",
        },
        {
          name: "Speaking",
          description:
            "Face-to-face interview with an examiner covering introduction, a short presentation, and a discussion on familiar topics.",
          detail: "11–14 minutes · 3 parts",
        },
      ],
    },
    whyPrepare: {
      title: "Why Prepare with Edvantage",
      description:
        "Achieving your target band score requires more than general English practice. Edvantage provides structured, exam-focused preparation aligned with IELTS assessment criteria.",
      highlights: [
        "Personalized study plans based on your current level and target score",
        "Expert instruction covering all four IELTS modules",
        "Full-length mock tests under realistic exam conditions",
        "Detailed feedback on writing and speaking performance",
        "Flexible online programs — live classes, self-paced, or one-on-one coaching",
        "Continuous progress tracking to identify and address weak areas",
      ],
    },
    preparationRoadmap: {
      title: "Suggested Preparation Roadmap",
      description:
        "A structured approach helps you build skills systematically and enter the exam with confidence.",
      steps: [
        {
          step: 1,
          title: "Assess Your Level",
          description:
            "Identify your current proficiency and target band score requirements for your institution or visa program.",
        },
        {
          step: 2,
          title: "Choose Your Module",
          description:
            "Confirm whether you need IELTS Academic or General Training based on your application purpose.",
        },
        {
          step: 3,
          title: "Build Your Study Plan",
          description:
            "Follow a personalized schedule covering all four skills with balanced daily and weekly practice.",
        },
        {
          step: 4,
          title: "Develop Core Skills",
          description:
            "Strengthen listening, reading, writing, and speaking through guided lessons and targeted exercises.",
        },
        {
          step: 5,
          title: "Practice Under Exam Conditions",
          description:
            "Complete timed mock tests and receive feedback to refine your strategy and time management.",
        },
        {
          step: 6,
          title: "Prepare for Test Day",
          description:
            "Review key strategies, address remaining weak areas, and approach the exam with confidence.",
        },
      ],
    },
    successStories: {
      title: "IELTS Success Stories",
      description:
        "Learners worldwide have achieved their target scores through structured preparation with Edvantage.",
      ctaLabel: "View All Success Stories",
      ctaHref: "/#success-stories",
    },
    relatedDestinations: {
      title: "Related Destinations",
      description:
        "IELTS is widely accepted for study, work, and migration pathways in leading destinations worldwide.",
    },
  },
};

export const toefl: Exam = {
  slug: "toefl",
  title: "TOEFL",
  shortTitle: "TOEFL",
  cardDescription:
    "Academic English proficiency test widely accepted by U.S. and international universities.",
  heroTitle: "TOEFL Preparation Programs.",
  heroDescription:
    "Build the academic English skills required for TOEFL iBT success with expert instruction and realistic mock testing.",
  metaTitle: "TOEFL Preparation",
  metaDescription:
    "Online TOEFL iBT preparation with structured practice, performance tracking, and expert guidance for university admission.",
  overview:
    "The TOEFL iBT measures English proficiency for academic settings and is widely accepted by universities in the United States and around the world.",
  scoringSummary: "Total score out of 120 points",
  whoShouldTakeIt: [
    "Students applying to U.S. and international universities",
    "Graduate applicants requiring academic English certification",
    "Learners targeting TOEFL scores for scholarship or admission requirements",
  ],
  examFormat: [
    "Reading, Listening, Speaking, and Writing sections",
    "Internet-based test (iBT) format",
    "Total score out of 120 points",
  ],
  preparationHighlights: [
    "Integrated skills practice mirroring the TOEFL iBT format",
    "Timed mock tests with section-wise analytics",
    "Speaking and writing feedback from experienced instructors",
  ],
  acceptedDestinations: ["united-states"],
  relatedPrograms: ["live", "self-paced"],
  compare: {
    purpose: "Academic English Proficiency",
    acceptedFor: "U.S. & Global Universities",
    difficulty: "Intermediate",
    bestFor: "U.S. university applicants",
  },
  faq: [
    {
      question: "Is TOEFL accepted worldwide?",
      answer:
        "TOEFL is widely accepted by universities globally, particularly in the United States. Confirm requirements with your target institutions before registering.",
    },
    {
      question: "What is the difference between TOEFL iBT and other English tests?",
      answer:
        "TOEFL iBT focuses specifically on academic English used in university settings. Requirements vary by institution — verify which tests your target programs accept.",
    },
    {
      question: "How long does TOEFL preparation take?",
      answer:
        "Preparation timelines depend on your current English level and target score. Many learners follow a structured plan over several weeks of consistent study.",
    },
    {
      question: "How is the TOEFL iBT scored?",
      answer:
        "Each of the four sections is scored from 0 to 30, for a total possible score of 120. Institutions set their own minimum score requirements.",
    },
    {
      question: "Can I prepare for TOEFL entirely online?",
      answer:
        "Yes. Edvantage delivers TOEFL preparation online, including live instruction, self-paced materials, mock tests, and personalized feedback.",
    },
  ],
  cta: {
    ...defaultCta,
    title: "Start Your TOEFL Preparation Journey.",
    primaryLabel: "Explore TOEFL Programs",
    primaryHref: "/programs",
    secondaryLabel: "Talk to an Advisor",
    secondaryHref: "/contact",
  },
  landing: {
    heroCta: {
      primaryLabel: "Explore TOEFL Programs",
      primaryHref: "/programs",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "modules",
      modulesLabel: "Test Sections",
      modulesCaption: "Integrated academic English skills for university success",
    },
    whatIs: {
      title: "What is TOEFL?",
      description:
        "The Test of English as a Foreign Language (TOEFL iBT) measures English proficiency in academic contexts. Recognized by thousands of universities worldwide, it assesses reading, listening, speaking, and writing through tasks that reflect real university classroom and campus situations.",
    },
    whoShouldTake: {
      title: "Who Should Take TOEFL?",
      description:
        "TOEFL is designed for learners who need to demonstrate academic English proficiency for university admission and related applications.",
      items: [
        "Students applying to undergraduate or graduate programs, especially in the United States",
        "Applicants to international universities that accept TOEFL iBT scores",
        "Scholarship and exchange program candidates requiring English certification",
        "Learners who prefer an internet-based test with global availability",
      ],
    },
    testFormat: {
      title: "TOEFL iBT Test Format",
      description:
        "The TOEFL iBT evaluates four academic English skills in a single test session. Total test time is approximately 2 hours, with each section measuring integrated language use.",
      sections: [
        {
          name: "Reading",
          description:
            "Academic passages with questions assessing comprehension, inference, and vocabulary in context.",
          detail: "35 minutes · 20 questions",
        },
        {
          name: "Listening",
          description:
            "Lectures and conversations covering campus and academic topics, testing understanding of main ideas and details.",
          detail: "36 minutes · 28 questions",
        },
        {
          name: "Speaking",
          description:
            "Integrated tasks requiring you to read, listen, and speak in response to academic scenarios.",
          detail: "16 minutes · 4 tasks",
        },
        {
          name: "Writing",
          description:
            "Integrated and independent writing tasks evaluating organization, development, and language use.",
          detail: "29 minutes · 2 tasks",
        },
      ],
    },
    whyPrepare: {
      title: "Why Prepare with Edvantage",
      description:
        "TOEFL success requires familiarity with academic task types and timed performance. Edvantage provides structured preparation aligned with TOEFL iBT scoring criteria.",
      highlights: [
        "Personalized study plans based on your target score and application deadlines",
        "Integrated skills practice mirroring the TOEFL iBT format",
        "Full-length timed mock tests with section-level performance feedback",
        "Expert feedback on speaking and writing responses",
        "Flexible online programs — live classes or self-paced study",
        "Progress tracking to identify and strengthen weak sections",
      ],
    },
    preparationRoadmap: {
      title: "Suggested Preparation Roadmap",
      description:
        "A structured approach helps you build academic English skills systematically before test day.",
      steps: [
        {
          step: 1,
          title: "Assess Your Level",
          description:
            "Identify your current proficiency and the TOEFL score requirements for your target universities.",
        },
        {
          step: 2,
          title: "Build Your Study Plan",
          description:
            "Follow a personalized schedule covering reading, listening, speaking, and writing with balanced practice.",
        },
        {
          step: 3,
          title: "Learn Test Strategies",
          description:
            "Understand TOEFL task types, timing, and scoring criteria for each section.",
        },
        {
          step: 4,
          title: "Develop Core Skills",
          description:
            "Strengthen academic vocabulary, note-taking, and integrated response skills through guided practice.",
        },
        {
          step: 5,
          title: "Practice Under Exam Conditions",
          description:
            "Complete timed mock tests and receive feedback to refine your approach and time management.",
        },
        {
          step: 6,
          title: "Prepare for Test Day",
          description:
            "Review key strategies, address remaining weak areas, and approach the exam with confidence.",
        },
      ],
    },
    successStories: {
      title: "TOEFL Success Stories",
      description:
        "Learners have achieved their target scores through structured TOEFL preparation with Edvantage.",
      ctaLabel: "View All Success Stories",
      ctaHref: "/#success-stories",
    },
    relatedDestinations: {
      title: "Related Destinations",
      description:
        "TOEFL is widely accepted for university admission, particularly at institutions in the United States and globally.",
    },
  },
};

export const gre: Exam = {
  slug: "gre",
  title: "GRE",
  shortTitle: "GRE",
  cardDescription:
    "Graduate-level admission test assessing readiness for master's and doctoral programs.",
  heroTitle: "GRE Preparation Programs.",
  heroDescription:
    "Comprehensive graduate admission test preparation covering verbal, quantitative, and analytical writing sections.",
  metaTitle: "GRE Preparation",
  metaDescription:
    "Structured GRE preparation with expert instruction, practice tests, and performance analytics for graduate school admission.",
  overview:
    "The GRE General Test is a graduate-level admission exam used by universities worldwide to assess readiness for advanced study.",
  scoringSummary: "Verbal & Quantitative: 130–170 each; Analytical Writing: 0–6",
  whoShouldTakeIt: [
    "Applicants to master's and doctoral programs",
    "Students pursuing STEM, humanities, or social science graduate degrees",
    "Professionals returning to academia for advanced qualifications",
  ],
  examFormat: [
    "Verbal Reasoning and Quantitative Reasoning sections",
    "Analytical Writing Assessment",
    "Computer-adaptive testing format",
  ],
  preparationHighlights: [
    "Concept review and strategy sessions for all GRE sections",
    "Full-length timed practice tests with score analysis",
    "Targeted drills for verbal, quant, and writing improvement",
  ],
  acceptedDestinations: ["united-states", "united-kingdom"],
  relatedPrograms: ["live", "self-paced", "one-on-one"],
  compare: {
    purpose: "Graduate Admission",
    acceptedFor: "Master's & PhD Programs",
    difficulty: "Advanced",
    bestFor: "Graduate school applicants",
  },
  faq: [
    {
      question: "How is the GRE scored?",
      answer:
        "Verbal and Quantitative sections are scored from 130–170 each. Analytical Writing is scored from 0–6 in half-point increments.",
    },
    {
      question: "Who should take the GRE?",
      answer:
        "The GRE General Test is typically required for master's and doctoral program applications. Confirm requirements with your target programs.",
    },
    {
      question: "How long does GRE preparation take?",
      answer:
        "Preparation timelines depend on your baseline skills and target scores. A structured study plan over several weeks is common for most applicants.",
    },
    {
      question: "Can I prepare for the GRE entirely online?",
      answer:
        "Yes. Edvantage offers online GRE preparation with live instruction, self-paced materials, practice tests, and performance analytics.",
    },
    {
      question: "Is the GRE computer-adaptive?",
      answer:
        "The GRE General Test uses section-level adaptive scoring. Performance in earlier sections influences the difficulty of subsequent sections.",
    },
  ],
  cta: {
    ...defaultCta,
    title: "Start Your GRE Preparation Journey.",
    primaryLabel: "Explore GRE Programs",
    primaryHref: "/programs",
    secondaryLabel: "Talk to an Advisor",
    secondaryHref: "/contact",
  },
  landing: {
    heroCta: {
      primaryLabel: "Explore GRE Programs",
      primaryHref: "/programs",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "stats",
      stats: [
        { label: "Duration", value: "Approx. 1h 58m" },
        { label: "Scoring", value: "130–170 per section" },
        { label: "Sections", value: "3 sections" },
        { label: "Format", value: "Computer-based" },
      ],
    },
    whatIs: {
      title: "What is the GRE?",
      description:
        "The Graduate Record Examinations (GRE) General Test measures verbal reasoning, quantitative reasoning, and analytical writing skills. Used by graduate and business schools worldwide, it helps admissions committees assess readiness for advanced academic study.",
    },
    whoShouldTake: {
      title: "Who Should Take the GRE?",
      description:
        "The GRE is suitable for applicants pursuing advanced degrees across a wide range of academic disciplines.",
      items: [
        "Applicants to master's and doctoral programs",
        "Students pursuing STEM, humanities, or social science graduate degrees",
        "Professionals returning to academia for advanced qualifications",
        "Candidates applying to programs that accept the GRE General Test",
      ],
    },
    testFormat: {
      title: "GRE General Test Format",
      description:
        "The GRE General Test consists of three scored sections. Total testing time is approximately 1 hour and 58 minutes, excluding breaks.",
      sections: [
        {
          name: "Analytical Writing",
          description:
            "One writing task requiring you to analyze an issue and construct a well-reasoned response.",
          detail: "30 minutes · 1 task",
        },
        {
          name: "Verbal Reasoning",
          description:
            "Reading comprehension, text completion, and sentence equivalence questions assessing vocabulary and reasoning.",
          detail: "41 minutes · 27 questions",
        },
        {
          name: "Quantitative Reasoning",
          description:
            "Problem-solving and quantitative comparison questions covering arithmetic, algebra, geometry, and data analysis.",
          detail: "47 minutes · 27 questions",
        },
      ],
    },
    whyPrepare: {
      title: "Why Prepare with Edvantage",
      description:
        "Strong GRE scores require both content mastery and test strategy. Edvantage provides structured preparation tailored to graduate admission requirements.",
      highlights: [
        "Personalized study plans based on your target scores and program deadlines",
        "Concept review and strategy sessions for verbal, quant, and writing",
        "Full-length timed practice tests with detailed score analysis",
        "Targeted drills to strengthen specific skill areas",
        "Flexible online programs — live classes, self-paced, or one-on-one coaching",
        "Performance tracking to measure progress over time",
      ],
    },
    preparationRoadmap: {
      title: "Suggested Preparation Roadmap",
      description:
        "A structured approach helps you build skills systematically and enter the exam with confidence.",
      steps: [
        {
          step: 1,
          title: "Assess Your Baseline",
          description:
            "Identify your current verbal, quantitative, and writing levels and the score requirements for your target programs.",
        },
        {
          step: 2,
          title: "Build Your Study Plan",
          description:
            "Follow a personalized schedule balancing content review, strategy, and timed practice.",
        },
        {
          step: 3,
          title: "Review Core Concepts",
          description:
            "Strengthen foundational skills in vocabulary, reading comprehension, math, and analytical writing.",
        },
        {
          step: 4,
          title: "Learn Test Strategies",
          description:
            "Develop approaches for each question type, pacing, and section management.",
        },
        {
          step: 5,
          title: "Practice Under Exam Conditions",
          description:
            "Complete timed mock tests and analyze results to refine your strategy.",
        },
        {
          step: 6,
          title: "Prepare for Test Day",
          description:
            "Review key concepts, address remaining weak areas, and approach the exam with confidence.",
        },
      ],
    },
    successStories: {
      title: "GRE Success Stories",
      description:
        "Learners have achieved competitive GRE scores through structured preparation with Edvantage.",
      ctaLabel: "View All Success Stories",
      ctaHref: "/#success-stories",
    },
    relatedDestinations: {
      title: "Related Destinations",
      description:
        "The GRE is widely accepted for graduate school admission at leading universities worldwide.",
    },
  },
};

export const gmat: Exam = {
  slug: "gmat",
  title: "GMAT",
  shortTitle: "GMAT",
  cardDescription:
    "Leading admission test for MBA and graduate business programs worldwide.",
  heroTitle: "GMAT Preparation Programs.",
  heroDescription:
    "Focused preparation for business school admission with strategic practice and performance analytics.",
  metaTitle: "GMAT Preparation",
  metaDescription:
    "Online GMAT preparation with expert instruction, realistic practice, and data-driven improvement strategies.",
  overview:
    "The GMAT is the leading admission test for graduate business and management programs at top business schools worldwide.",
  scoringSummary: "Total score up to 805; Analytical Writing scored separately (0–6)",
  whoShouldTakeIt: [
    "MBA and business master's applicants",
    "Professionals pursuing executive education programs",
    "Candidates targeting competitive business school admissions",
  ],
  examFormat: [
    "Quantitative, Verbal, and Data Insights sections",
    "Analytical Writing Assessment",
    "Computer-adaptive format with total score up to 805",
  ],
  preparationHighlights: [
    "Section-specific strategy and problem-solving frameworks",
    "Timed practice sets and full-length mock exams",
    "Performance tracking to identify and close skill gaps",
  ],
  acceptedDestinations: ["united-states", "united-kingdom"],
  relatedPrograms: ["live", "one-on-one"],
  compare: {
    purpose: "Business School Admission",
    acceptedFor: "MBA Programs Worldwide",
    difficulty: "Advanced",
    bestFor: "MBA & business master's applicants",
  },
  faq: [
    {
      question: "GMAT or GRE for business school?",
      answer:
        "Many business schools accept both exams. Our advisors can help you choose based on your strengths, target programs, and application timeline.",
    },
    {
      question: "How is the GMAT scored?",
      answer:
        "The GMAT Focus Edition reports a total score from 205 to 805 based on Quantitative, Verbal, and Data Insights sections. Analytical Writing is scored separately from 0 to 6.",
    },
    {
      question: "How long does GMAT preparation take?",
      answer:
        "Preparation timelines vary based on your baseline skills and target score. Most candidates benefit from several weeks of focused, structured study.",
    },
    {
      question: "Can I prepare for the GMAT entirely online?",
      answer:
        "Yes. Edvantage offers online GMAT preparation with live instruction, one-on-one coaching, and data-driven practice resources.",
    },
    {
      question: "What skills does the GMAT assess?",
      answer:
        "The GMAT evaluates quantitative reasoning, verbal reasoning, data insights, and analytical writing — skills relevant to graduate business study.",
    },
  ],
  cta: {
    ...defaultCta,
    title: "Start Your GMAT Preparation Journey.",
    primaryLabel: "Explore GMAT Programs",
    primaryHref: "/programs",
    secondaryLabel: "Talk to an Advisor",
    secondaryHref: "/contact",
  },
  landing: {
    heroCta: {
      primaryLabel: "Explore GMAT Programs",
      primaryHref: "/programs",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "stats",
      stats: [
        { label: "Duration", value: "Approx. 2h 15m" },
        { label: "Scoring", value: "205–805 total score" },
        { label: "Sections", value: "3 scored sections" },
        { label: "Format", value: "Computer-based" },
      ],
    },
    whatIs: {
      title: "What is the GMAT?",
      description:
        "The Graduate Management Admission Test (GMAT) assesses skills required for success in graduate business and management programs. Accepted by business schools worldwide, it evaluates quantitative, verbal, and data analysis abilities alongside analytical writing.",
    },
    whoShouldTake: {
      title: "Who Should Take the GMAT?",
      description:
        "The GMAT is designed for candidates applying to graduate business and management programs.",
      items: [
        "MBA and business master's applicants",
        "Professionals pursuing executive education programs",
        "Candidates targeting competitive business school admissions",
        "Applicants to programs that require or recommend the GMAT",
      ],
    },
    testFormat: {
      title: "GMAT Focus Edition Format",
      description:
        "The GMAT Focus Edition consists of three scored sections plus an Analytical Writing Assessment. Total testing time is approximately 2 hours and 15 minutes.",
      sections: [
        {
          name: "Quantitative Reasoning",
          description:
            "Problem-solving questions assessing mathematical reasoning and data sufficiency in a business context.",
          detail: "45 minutes · 21 questions",
        },
        {
          name: "Verbal Reasoning",
          description:
            "Reading comprehension and critical reasoning questions evaluating argument analysis and written material.",
          detail: "45 minutes · 23 questions",
        },
        {
          name: "Data Insights",
          description:
            "Multi-source reasoning, graphics interpretation, and two-part analysis questions assessing data-driven decision making.",
          detail: "45 minutes · 20 questions",
        },
        {
          name: "Analytical Writing",
          description:
            "One writing task requiring analysis of an argument and construction of a critical response.",
          detail: "30 minutes · 1 task",
        },
      ],
    },
    whyPrepare: {
      title: "Why Prepare with Edvantage",
      description:
        "Competitive GMAT scores require strategic preparation across multiple skill areas. Edvantage provides focused coaching aligned with business school admission standards.",
      highlights: [
        "Personalized study plans based on your target score and application timeline",
        "Section-specific strategy and problem-solving frameworks",
        "Timed practice sets and full-length mock exams",
        "Performance tracking to identify and close skill gaps",
        "Flexible online programs — live classes or one-on-one coaching",
        "Expert guidance on pacing and section management",
      ],
    },
    preparationRoadmap: {
      title: "Suggested Preparation Roadmap",
      description:
        "A structured approach helps you build skills systematically before your business school application deadline.",
      steps: [
        {
          step: 1,
          title: "Assess Your Baseline",
          description:
            "Identify your current performance across quant, verbal, and data sections and your target program requirements.",
        },
        {
          step: 2,
          title: "Build Your Study Plan",
          description:
            "Follow a personalized schedule balancing content review, strategy, and timed practice.",
        },
        {
          step: 3,
          title: "Strengthen Fundamentals",
          description:
            "Review core concepts in arithmetic, algebra, reading comprehension, and data analysis.",
        },
        {
          step: 4,
          title: "Learn Test Strategies",
          description:
            "Develop approaches for each question type, pacing, and efficient problem-solving techniques.",
        },
        {
          step: 5,
          title: "Practice Under Exam Conditions",
          description:
            "Complete timed mock tests and analyze results to refine your strategy.",
        },
        {
          step: 6,
          title: "Prepare for Test Day",
          description:
            "Review key strategies, address remaining weak areas, and approach the exam with confidence.",
        },
      ],
    },
    relatedDestinations: {
      title: "Related Destinations",
      description:
        "The GMAT is accepted by leading business schools in major study destinations worldwide.",
    },
  },
};

export const pte: Exam = {
  slug: "pte",
  title: "PTE",
  shortTitle: "PTE",
  cardDescription:
    "Computer-based English test with fast results for study, work, and migration.",
  heroTitle: "PTE Preparation Programs.",
  heroDescription:
    "Computer-based English proficiency preparation with timed practice and score-focused strategies.",
  metaTitle: "PTE Preparation",
  metaDescription:
    "Online PTE Academic preparation with realistic computer-based practice, mock tests, and expert guidance.",
  overview:
    "PTE Academic is a computer-based English language test accepted for study, work, and migration applications globally.",
  scoringSummary: "Global Scale of English (GSE) scores from 10 to 90",
  whoShouldTakeIt: [
    "Students applying to universities in Australia, the U.K., and other destinations",
    "Migration applicants requiring fast, computer-based English certification",
    "Learners who prefer fully digital testing and quick results",
  ],
  examFormat: [
    "Speaking & Writing, Reading, and Listening parts",
    "Fully computer-based with AI-assisted scoring",
    "Scores reported on the Global Scale of English (10–90)",
  ],
  preparationHighlights: [
    "Computer-based mock tests matching real exam conditions",
    "Templates and strategies for speaking and writing tasks",
    "Rapid feedback cycles to accelerate score improvement",
  ],
  acceptedDestinations: [
    "australia",
    "united-kingdom",
    "new-zealand",
  ],
  relatedPrograms: ["live", "self-paced"],
  compare: {
    purpose: "English Language Proficiency",
    acceptedFor: "Study & Migration (Fast Results)",
    difficulty: "Intermediate",
    bestFor: "Digital-first test takers",
  },
  faq: [
    {
      question: "How quickly are PTE results available?",
      answer:
        "PTE Academic results are typically available within 48 hours, making it a popular choice for time-sensitive applications.",
    },
    {
      question: "How is PTE Academic scored?",
      answer:
        "PTE reports scores on the Global Scale of English from 10 to 90, covering communicative skills and enabling skills. Institutions set their own minimum requirements.",
    },
    {
      question: "Who should take PTE Academic?",
      answer:
        "PTE Academic is suitable for students, professionals, and migration applicants who need a computer-based English proficiency credential with fast results.",
    },
    {
      question: "How long does PTE preparation take?",
      answer:
        "Preparation timelines depend on your current English level and target score. Familiarity with the computer-based format is an important part of effective preparation.",
    },
    {
      question: "Can I prepare for PTE entirely online?",
      answer:
        "Yes. Edvantage delivers PTE preparation online, including computer-based mock tests, live instruction, and self-paced practice materials.",
    },
  ],
  cta: {
    ...defaultCta,
    title: "Start Your PTE Preparation Journey.",
    primaryLabel: "Explore PTE Programs",
    primaryHref: "/programs",
    secondaryLabel: "Talk to an Advisor",
    secondaryHref: "/contact",
  },
  landing: {
    heroCta: {
      primaryLabel: "Explore PTE Programs",
      primaryHref: "/programs",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "modules",
      modulesLabel: "Test Parts",
      modulesCaption: "Fully computer-based assessment with fast results",
    },
    whatIs: {
      title: "What is PTE Academic?",
      description:
        "Pearson Test of English (PTE) Academic is a computer-based English language test that assesses reading, writing, listening, and speaking through integrated tasks. Recognized by universities, employers, and immigration authorities, it delivers results quickly through AI-assisted scoring.",
    },
    whoShouldTake: {
      title: "Who Should Take PTE?",
      description:
        "PTE Academic is suitable for anyone who needs a fast, computer-based English proficiency credential for international applications.",
      items: [
        "Students applying to universities in Australia, the U.K., and other destinations",
        "Migration applicants requiring timely English certification",
        "Learners who prefer fully digital testing and quick score reporting",
        "Professionals seeking an internationally recognized English credential",
      ],
    },
    testFormat: {
      title: "PTE Academic Test Format",
      description:
        "PTE Academic evaluates English skills through three parts in a single computer-based session. Total test time is approximately 2 hours.",
      sections: [
        {
          name: "Speaking & Writing",
          description:
            "Integrated tasks including personal introduction, read aloud, repeat sentence, describe image, and essay writing.",
          detail: "Approx. 54–67 minutes",
        },
        {
          name: "Reading",
          description:
            "Multiple-choice, re-order paragraphs, and fill-in-the-blank tasks assessing reading comprehension.",
          detail: "Approx. 29–30 minutes",
        },
        {
          name: "Listening",
          description:
            "Summarize spoken text, multiple-choice, and fill-in-the-blank tasks based on audio recordings.",
          detail: "Approx. 30–43 minutes",
        },
      ],
    },
    whyPrepare: {
      title: "Why Prepare with Edvantage",
      description:
        "PTE success requires familiarity with computer-based task types and timed performance. Edvantage provides preparation aligned with PTE scoring criteria.",
      highlights: [
        "Personalized study plans based on your target score and application deadlines",
        "Computer-based mock tests matching real exam conditions",
        "Templates and strategies for speaking and writing tasks",
        "Rapid feedback cycles to accelerate score improvement",
        "Flexible online programs — live classes or self-paced study",
        "Progress tracking across all communicative skills",
      ],
    },
    preparationRoadmap: {
      title: "Suggested Preparation Roadmap",
      description:
        "A structured approach helps you master the computer-based format and achieve your target score.",
      steps: [
        {
          step: 1,
          title: "Assess Your Level",
          description:
            "Identify your current proficiency and the PTE score requirements for your institution or visa program.",
        },
        {
          step: 2,
          title: "Build Your Study Plan",
          description:
            "Follow a personalized schedule covering speaking, writing, reading, and listening with daily practice.",
        },
        {
          step: 3,
          title: "Learn the Test Format",
          description:
            "Familiarize yourself with PTE task types, timing, and computer-based response methods.",
        },
        {
          step: 4,
          title: "Develop Core Skills",
          description:
            "Strengthen pronunciation, fluency, reading speed, and listening comprehension through targeted exercises.",
        },
        {
          step: 5,
          title: "Practice Under Exam Conditions",
          description:
            "Complete timed computer-based mock tests and receive feedback on performance.",
        },
        {
          step: 6,
          title: "Prepare for Test Day",
          description:
            "Review key strategies, address remaining weak areas, and approach the exam with confidence.",
        },
      ],
    },
    successStories: {
      title: "PTE Success Stories",
      description:
        "Learners have achieved their target scores through structured PTE preparation with Edvantage.",
      ctaLabel: "View All Success Stories",
      ctaHref: "/#success-stories",
    },
    relatedDestinations: {
      title: "Related Destinations",
      description:
        "PTE Academic is widely accepted for study, work, and migration pathways in leading destinations worldwide.",
    },
  },
};

export const naatiCcl: Exam = {
  slug: "naati-ccl",
  title: "NAATI CCL",
  shortTitle: "NAATI CCL",
  cardDescription:
    "Community language credential for Australian skilled migration pathways.",
  heroTitle: "NAATI CCL Preparation Programs.",
  heroDescription:
    "Targeted preparation for the NAATI Credentialed Community Language test for Australian migration pathways.",
  metaTitle: "NAATI CCL Preparation",
  metaDescription:
    "Structured NAATI CCL preparation with dialogue practice, vocabulary building, and expert coaching for Australian migration points.",
  overview:
    "The NAATI CCL test assesses community language skills and can contribute points toward certain Australian skilled migration visas.",
  scoringSummary: "Pass/Fail result with credential upon successful completion",
  whoShouldTakeIt: [
    "Migration applicants seeking community language credential points",
    "Bilingual speakers targeting Australian permanent residency pathways",
    "Community language professionals validating interpreting skills",
  ],
  examFormat: [
    "Two dialogue-based interpreting tasks",
    "Each dialogue represents a conversation between an English speaker and a LOTE speaker",
    "Pass/Fail result with credential upon successful completion",
  ],
  preparationHighlights: [
    "Dialogue practice reflecting real NAATI CCL scenarios",
    "Note-taking and consecutive interpreting techniques",
    "Vocabulary and register training for community settings",
  ],
  acceptedDestinations: ["australia"],
  relatedPrograms: ["live", "one-on-one"],
  compare: {
    purpose: "Community Language Credential",
    acceptedFor: "Australian Migration Points",
    difficulty: "Intermediate",
    bestFor: "Bilingual migration applicants",
  },
  faq: [
    {
      question: "Which languages are available for NAATI CCL?",
      answer:
        "NAATI CCL is offered for many community languages. Contact our team to confirm availability for your language pair.",
    },
    {
      question: "What is the NAATI CCL test?",
      answer:
        "The Credentialed Community Language (CCL) test assesses your ability to interpret dialogues between English and a Language Other Than English (LOTE) in community settings.",
    },
    {
      question: "How does NAATI CCL affect Australian migration?",
      answer:
        "A successful NAATI CCL result can contribute credential points toward certain Australian skilled migration visa applications. Requirements vary by visa subclass.",
    },
    {
      question: "How long does NAATI CCL preparation take?",
      answer:
        "Preparation timelines depend on your language proficiency and familiarity with interpreting techniques. Structured dialogue practice is essential before sitting the test.",
    },
    {
      question: "Can I prepare for NAATI CCL entirely online?",
      answer:
        "Yes. Edvantage offers online NAATI CCL preparation with live instruction, dialogue practice, and one-on-one coaching.",
    },
  ],
  cta: {
    ...defaultCta,
    title: "Start Your NAATI CCL Preparation Journey.",
    primaryLabel: "Explore NAATI CCL Programs",
    primaryHref: "/programs",
    secondaryLabel: "Talk to an Advisor",
    secondaryHref: "/contact",
  },
  landing: {
    heroCta: {
      primaryLabel: "Explore NAATI CCL Programs",
      primaryHref: "/programs",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "none",
    },
    whatIs: {
      title: "What is NAATI CCL?",
      description:
        "The NAATI Credentialed Community Language (CCL) test assesses interpreting ability between English and a community language. A successful result can contribute credential points toward certain Australian skilled migration visa applications.",
    },
    whoShouldTake: {
      title: "Who Should Take NAATI CCL?",
      description:
        "NAATI CCL is designed for bilingual speakers pursuing Australian migration pathways that recognize community language credentials.",
      items: [
        "Skilled migration applicants seeking community language credential points",
        "Bilingual speakers with strong proficiency in English and a community language",
        "Migration candidates targeting Australian permanent residency pathways",
        "Community language professionals validating interpreting skills",
      ],
    },
    testFormat: {
      title: "NAATI CCL Test Format",
      description:
        "The NAATI CCL test consists of two dialogue-based interpreting tasks. Each dialogue represents a conversation between an English speaker and a speaker of your chosen Language Other Than English (LOTE).",
      sections: [
        {
          name: "Dialogue Task 1",
          description:
            "A conversation between an English speaker and a LOTE speaker on a community-related topic, requiring consecutive interpreting in both directions.",
          detail: "Approx. 15 minutes · 300 marks",
        },
        {
          name: "Dialogue Task 2",
          description:
            "A second dialogue on a different community topic, assessing your ability to interpret accurately and fluently in both languages.",
          detail: "Approx. 15 minutes · 300 marks",
        },
      ],
    },
    whyPrepare: {
      title: "Why Prepare with Edvantage",
      description:
        "NAATI CCL requires accurate consecutive interpreting under exam conditions. Edvantage provides targeted preparation aligned with NAATI assessment standards.",
      highlights: [
        "Personalized preparation plans based on your language pair and migration timeline",
        "Dialogue practice reflecting real NAATI CCL scenarios",
        "Note-taking and consecutive interpreting techniques",
        "Vocabulary and register training for community settings",
        "Flexible online programs — live classes or one-on-one coaching",
        "Expert feedback on accuracy, fluency, and interpreting technique",
      ],
    },
    preparationRoadmap: {
      title: "Suggested Preparation Roadmap",
      description:
        "A structured approach helps you build interpreting skills systematically before test day.",
      steps: [
        {
          step: 1,
          title: "Confirm Your Language Pair",
          description:
            "Verify that your community language is available for NAATI CCL and aligns with your migration pathway requirements.",
        },
        {
          step: 2,
          title: "Assess Your Proficiency",
          description:
            "Evaluate your fluency and interpreting ability in both English and your community language.",
        },
        {
          step: 3,
          title: "Build Your Study Plan",
          description:
            "Follow a personalized schedule focused on dialogue practice, note-taking, and vocabulary development.",
        },
        {
          step: 4,
          title: "Develop Interpreting Skills",
          description:
            "Practice consecutive interpreting, memory techniques, and accurate transfer of meaning between languages.",
        },
        {
          step: 5,
          title: "Practice Under Test Conditions",
          description:
            "Complete timed dialogue simulations and receive feedback on accuracy and fluency.",
        },
        {
          step: 6,
          title: "Prepare for Test Day",
          description:
            "Review key strategies, address remaining weak areas, and approach the test with confidence.",
        },
      ],
    },
    relatedDestinations: {
      title: "Related Destinations",
      description:
        "NAATI CCL credentials are recognized for Australian skilled migration pathways.",
    },
  },
};
