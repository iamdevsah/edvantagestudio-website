import { defaultCta } from "../shared/defaults";
import type { Program } from "./types";

const programCta = {
  ...defaultCta,
  title: "Start Your Preparation Journey.",
};

export const live: Program = {
  slug: "live",
  title: "Live Classes",
  heroTitle: "Live Classes for Examination Success.",
  heroDescription:
    "Join expert-led live sessions with structured schedules, interactive instruction, and real-time feedback.",
  metaTitle: "Live Classes",
  metaDescription:
    "Join expert-led live examination preparation with structured schedules, interactive instruction, and real-time feedback from Edvantage.",
  whoItsFor: [
    "Learners who benefit from scheduled sessions and accountability",
    "Students who prefer interactive, instructor-led instruction",
    "Candidates preparing within a fixed timeline before their exam date",
    "Learners who value peer collaboration and live Q&A with experts",
  ],
  benefits: [
    "Real-time Q&A and clarification with expert instructors",
    "Structured weekly schedules with clear milestones",
    "Collaborative learning with peers preparing for the same exams",
  ],
  learningMethod: [
    "Live virtual classroom sessions via video conferencing",
    "Recorded session replays for revision",
    "Assigned homework, quizzes, and progress checkpoints",
  ],
  relatedExams: ["ielts", "toefl", "gre", "gmat", "pte"],
  faq: [
    {
      question: "What if I miss a live class?",
      answer:
        "Session recordings are available so you can catch up on missed content at your convenience.",
    },
    {
      question: "Which exams are covered in live classes?",
      answer:
        "Live classes are available for IELTS, TOEFL, GRE, GMAT, PTE, and other globally recognized examinations. Contact our team to confirm availability for your target exam.",
    },
    {
      question: "How are live classes scheduled?",
      answer:
        "Classes follow structured weekly schedules with set session times. Schedules are shared at enrollment so you can plan your preparation accordingly.",
    },
    {
      question: "Can I interact with instructors during live sessions?",
      answer:
        "Yes. Live classes include real-time Q&A, discussion, and instructor feedback during sessions.",
    },
    {
      question: "Can I combine live classes with other program formats?",
      answer:
        "Yes. Many learners supplement live classes with self-paced materials or one-on-one coaching for targeted improvement.",
    },
  ],
  cta: {
    ...programCta,
    title: "Start Your Live Class Journey.",
  },
  landing: {
    heroCta: {
      primaryLabel: "Enroll in Live Classes",
      primaryHref: "/contact",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "highlights",
      highlights: [
        "Expert Instructors",
        "Live Q&A",
        "Structured Schedule",
        "Session Replays",
      ],
    },
    whoItsFor: {
      title: "Who This Program Is For",
      description:
        "Live Classes are designed for learners who thrive with scheduled instruction, real-time feedback, and collaborative preparation.",
    },
    learningExperience: {
      title: "Learning Experience",
      description:
        "Our live program combines interactive instruction with structured practice to keep you on track toward your target score.",
      items: [
        {
          title: "Live Virtual Sessions",
          description:
            "Attend scheduled classes via video conferencing with expert instructors covering exam strategies, concepts, and practice.",
        },
        {
          title: "Recorded Replays",
          description:
            "Access session recordings to review content, catch up on missed classes, and reinforce key concepts at your own pace.",
        },
        {
          title: "Practice & Checkpoints",
          description:
            "Complete assigned homework, quizzes, and progress checkpoints to measure improvement between sessions.",
        },
      ],
    },
    curriculumHighlights: {
      title: "Curriculum Highlights",
      description:
        "Live Classes cover the skills and strategies required for success across major globally recognized examinations.",
      items: [
        "Exam format overview and scoring criteria",
        "Section-specific strategies and time management",
        "Guided practice with instructor feedback",
        "Full-length mock tests under timed conditions",
        "Writing and speaking review with expert input",
        "Progress tracking across all exam modules",
      ],
    },
    whyChoose: {
      title: "Why Choose Live Classes",
      description:
        "Live instruction provides structure, accountability, and expert guidance throughout your preparation journey.",
      highlights: [
        "Real-time Q&A and clarification with expert instructors",
        "Structured weekly schedules with clear milestones",
        "Collaborative learning with peers preparing for the same exams",
        "Flexible access to session recordings for revision",
        "Progress checkpoints to identify and address weak areas",
        "Preparation aligned with official exam formats and requirements",
      ],
    },
    relatedExams: {
      title: "Related Exams",
      description:
        "Live Classes are available for the globally recognized examinations below. Select your exam to learn more about preparation options.",
    },
    studentSuccess: {
      title: "Student Success",
      description:
        "Learners have achieved their target scores through structured live preparation with Edvantage.",
      ctaLabel: "View All Success Stories",
      ctaHref: "/#success-stories",
    },
  },
};

export const selfPaced: Program = {
  slug: "self-paced",
  title: "Self-Paced Learning",
  heroTitle: "Self-Paced Learning on Your Schedule.",
  heroDescription:
    "Study on your own schedule with comprehensive materials, practice resources, and progress tracking.",
  metaTitle: "Self-Paced Learning",
  metaDescription:
    "Study on your own schedule with comprehensive materials, practice resources, and progress tracking from Edvantage.",
  whoItsFor: [
    "Working professionals with variable schedules",
    "Self-motivated learners who prefer independent study",
    "Students in different time zones seeking flexible access",
  ],
  benefits: [
    "Learn anytime, anywhere at your own pace",
    "Comprehensive digital materials and practice libraries",
    "Progress dashboards to track improvement over time",
  ],
  learningMethod: [
    "On-demand video lessons and study modules",
    "Practice exercises with automated feedback",
    "Optional check-ins with academic support staff",
  ],
  relatedExams: ["ielts", "toefl", "gre", "gmat", "pte"],
  faq: [
    {
      question: "How long do I have access to materials?",
      answer:
        "Access duration depends on your enrollment plan. Contact our team for program-specific details.",
    },
  ],
  cta: programCta,
};

export const oneOnOne: Program = {
  slug: "one-on-one",
  title: "One-on-One Coaching",
  heroTitle: "One-on-One Coaching for Targeted Results.",
  heroDescription:
    "Receive personalized instruction tailored to your strengths, weaknesses, and target examination score.",
  metaTitle: "One-on-One Coaching",
  metaDescription:
    "Receive personalized examination preparation coaching tailored to your strengths, weaknesses, and target score from Edvantage.",
  whoItsFor: [
    "Learners targeting specific score improvements in a short timeframe",
    "Candidates who need intensive support in particular exam sections",
    "Students who prefer private, personalized instruction",
  ],
  benefits: [
    "Fully customized lesson plans and practice schedules",
    "Direct feedback on speaking, writing, and problem-solving",
    "Flexible session scheduling with your dedicated coach",
  ],
  learningMethod: [
    "Private live sessions with an assigned instructor",
    "Personalized assignments based on performance analysis",
    "Regular progress reviews and strategy adjustments",
  ],
  relatedExams: ["ielts", "toefl", "gre", "gmat", "pte"],
  faq: [
    {
      question: "Can I combine one-on-one coaching with group classes?",
      answer:
        "Yes. Many learners use one-on-one sessions to supplement live or self-paced programs for targeted improvement.",
    },
  ],
  cta: programCta,
};
