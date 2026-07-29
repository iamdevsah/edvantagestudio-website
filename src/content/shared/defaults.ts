import type { CtaContent, FaqItem } from "./types";

export const defaultCta: CtaContent = {
  title: "Your Next Achievement Starts Today.",
  description:
    "Whether you're preparing for university admissions, language proficiency, professional certification, or global opportunities, Edvantage is here to help you prepare with confidence.",
  primaryLabel: "Explore Programs",
  primaryHref: "/programs",
  secondaryLabel: "Talk to an Advisor",
  secondaryHref: "/contact",
};

export const defaultFaq: FaqItem[] = [
  {
    question: "How do I get started?",
    answer:
      "Explore our programs or contact our team to receive personalized guidance based on your goals and timeline.",
  },
  {
    question: "Can beginners enroll?",
    answer:
      "Absolutely. We support learners at different proficiency levels with structured pathways from foundation to advanced preparation.",
  },
];
