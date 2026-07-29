import type { CtaContent, FaqItem } from "../shared/types";
import { defaultCta } from "../shared/defaults";
import { successStoriesPreview } from "../shared/success-stories";
import type { ExamSlug } from "./types";

export interface GoalRecommendation {
  title: string;
  description: string;
  examSlugs: ExamSlug[];
}

export interface ExamsListingPage {
  slug: string;
  badge: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  overview: string;
  heroCta: {
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  whyGlobalExams: {
    badge: string;
    title: string;
    description: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  exploreExams: {
    title: string;
    description: string;
  };
  compareExams: {
    title: string;
    description: string;
  };
  goalRecommendations: {
    title: string;
    description: string;
    goals: GoalRecommendation[];
  };
  preparationOptions: {
    title: string;
    description: string;
  };
  successStories: typeof successStoriesPreview;
  faq: FaqItem[];
  cta: CtaContent;
}

export const examsListing: ExamsListingPage = {
  slug: "exams",
  badge: "EXAMS",
  heroTitle: "Prepare for Globally Recognized Examinations.",
  heroDescription:
    "Expert-led preparation for language proficiency, graduate admission, business school, and professional certification exams.",
  metaTitle: "Exams",
  metaDescription:
    "Prepare for IELTS, TOEFL, GRE, GMAT, PTE, NAATI CCL, and other internationally recognized examinations with Edvantage.",
  overview:
    "Browse all supported examinations and find the preparation program aligned with your academic, career, or immigration goals.",
  heroCta: {
    primaryLabel: "Explore Programs",
    primaryHref: "/programs",
    secondaryLabel: "Talk to an Advisor",
    secondaryHref: "/contact",
  },
  whyGlobalExams: {
    badge: "WHY IT MATTERS",
    title: "Why Global Exams Matter",
    description:
      "Internationally recognized examinations open doors to education, migration, and career opportunities worldwide. The right score validates your readiness and unlocks your next chapter.",
    pillars: [
      {
        title: "Study Abroad",
        description:
          "Universities worldwide require proof of language proficiency and academic readiness. Exams like IELTS, TOEFL, GRE, and GMAT are essential gateways to admission at leading institutions.",
      },
      {
        title: "Immigration",
        description:
          "Skilled migration and visa pathways often depend on standardized language and credential assessments. Achieving the required score is a critical step toward permanent residency and work authorization.",
      },
      {
        title: "Professional Certification",
        description:
          "Many regulated professions and global employers recognize standardized examinations as evidence of communication ability, analytical skills, and professional competence.",
      },
    ],
  },
  exploreExams: {
    title: "Explore Exams",
    description:
      "Find the examination that aligns with your destination, academic goals, and career ambitions.",
  },
  compareExams: {
    title: "Compare Exams",
    description:
      "Review key differences across our supported examinations to identify the best fit for your goals.",
  },
  goalRecommendations: {
    title: "Which Exam Fits Your Goal?",
    description:
      "Select the pathway that best describes your ambition and discover the examinations most relevant to your journey.",
    goals: [
      {
        title: "Study Abroad",
        description:
          "Language and admission tests for international university applications.",
        examSlugs: ["ielts", "toefl", "pte"],
      },
      {
        title: "Immigration",
        description:
          "English proficiency and community language credentials for visa pathways.",
        examSlugs: ["ielts", "pte", "naati-ccl"],
      },
      {
        title: "Graduate School",
        description:
          "Graduate admission tests for master's and doctoral programs.",
        examSlugs: ["gre", "toefl"],
      },
      {
        title: "MBA",
        description:
          "Business school admission tests for competitive MBA programs.",
        examSlugs: ["gmat", "gre"],
      },
      {
        title: "Professional Growth",
        description:
          "Certifications that strengthen global mobility and career advancement.",
        examSlugs: ["ielts", "pte", "toefl"],
      },
    ],
  },
  preparationOptions: {
    title: "Preparation Options",
    description:
      "Choose the learning format that matches your schedule, learning style, and examination timeline.",
  },
  successStories: successStoriesPreview,
  faq: [
    {
      question: "Which examinations do you prepare students for?",
      answer:
        "We currently prepare students for IELTS, TOEFL, GRE, GMAT, PTE, NAATI CCL, and additional internationally recognized examinations.",
    },
    {
      question: "How do I choose the right examination?",
      answer:
        "Our advisors help you identify the examination based on your academic, career, or immigration goals and target destination requirements.",
    },
    {
      question: "Can beginners enroll?",
      answer:
        "Absolutely. We support learners at different proficiency levels with structured pathways from foundation to advanced preparation.",
    },
    {
      question: "Are all classes conducted online?",
      answer:
        "Yes. Our programs are delivered online, allowing learners worldwide to study from anywhere with expert instructor support.",
    },
    {
      question: "How do I get started?",
      answer:
        "Explore our programs or contact our team to receive personalized guidance based on your goals and timeline.",
    },
  ],
  cta: defaultCta,
};
