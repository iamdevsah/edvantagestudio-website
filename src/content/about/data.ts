import { defaultCta } from "../shared/defaults";
import type { CtaContent } from "../shared/types";

export interface AboutPageContent {
  slug: string;
  badge: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  mission: {
    badge: string;
    title: string;
    description: string;
    points: string[];
  };
  vision: {
    badge: string;
    title: string;
    description: string;
  };
  coreValues: {
    badge: string;
    title: string;
    description: string;
    values: { title: string; description: string }[];
  };
  whatWeOffer: {
    badge: string;
    title: string;
    description: string;
  };
  whyStudentsChoose: {
    title: string;
    description: string;
    highlights: string[];
  };
  cta: CtaContent;
}

export const aboutPageContent: AboutPageContent = {
  slug: "about",
  badge: "ABOUT",
  heroTitle: "Empowering Learners to Achieve Global Ambitions.",
  heroDescription:
    "Edvantage provides expert-led online preparation for internationally recognized examinations, combining structured programs with personalized support.",
  metaTitle: "About",
  metaDescription:
    "Learn about Edvantage and our mission to help learners achieve examination success worldwide.",
  mission: {
    badge: "OUR MISSION",
    title: "Making World-Class Exam Preparation Accessible to Every Learner.",
    description:
      "Edvantage exists to deliver high-quality online test preparation and educational support for internationally recognized examinations — helping students, professionals, and migrants achieve the scores required for their global ambitions.",
    points: [
      "Deliver structured, expert-led preparation for language proficiency and admission examinations",
      "Support learners at every stage, from first-time candidates to score improvers",
      "Provide flexible online programs that fit diverse schedules, time zones, and learning preferences",
      "Combine instruction, practice, and progress tracking into one cohesive preparation experience",
    ],
  },
  vision: {
    badge: "OUR VISION",
    title: "A World Where Every Learner Can Prepare with Confidence.",
    description:
      "We envision a future where geographic boundaries never limit access to quality examination preparation. Through online delivery, expert instruction, and personalized support, Edvantage aims to be the trusted partner for learners pursuing education, career advancement, and immigration opportunities worldwide.",
  },
  coreValues: {
    badge: "CORE VALUES",
    title: "The Principles That Guide Everything We Do",
    description:
      "Our values shape how we design programs, support learners, and measure success.",
    values: [
      {
        title: "Excellence in Instruction",
        description:
          "We hold ourselves to the highest standards in curriculum design, teaching quality, and examination alignment.",
      },
      {
        title: "Learner-Centered Support",
        description:
          "Every program is built around the individual — their goals, timeline, strengths, and areas for improvement.",
      },
      {
        title: "Integrity and Transparency",
        description:
          "We provide honest guidance on examination requirements, realistic timelines, and achievable score targets.",
      },
      {
        title: "Accessibility and Flexibility",
        description:
          "Quality preparation should be available to learners everywhere, regardless of location or schedule constraints.",
      },
      {
        title: "Continuous Improvement",
        description:
          "We refine our materials, methods, and support based on examination updates and learner outcomes.",
      },
      {
        title: "Global Perspective",
        description:
          "We understand the diverse pathways — study abroad, skilled migration, graduate admission — that drive examination success.",
      },
    ],
  },
  whatWeOffer: {
    badge: "WHAT WE OFFER",
    title: "Comprehensive Preparation for Global Examinations",
    description:
      "From enrollment to examination day, Edvantage provides the resources, instruction, and support learners need to perform at their best.",
  },
  whyStudentsChoose: {
    title: "Why Students Choose Edvantage",
    description:
      "Learners worldwide trust Edvantage for structured preparation that combines expertise, flexibility, and measurable results.",
    highlights: [
      "Programs for IELTS, TOEFL, GRE, GMAT, PTE, NAATI CCL, and other recognized exams",
      "Live classes, self-paced learning, and one-on-one coaching options",
      "Experienced instructors with deep examination knowledge",
      "Structured study plans with clear milestones and progress checkpoints",
      "Realistic mock tests and section-specific practice materials",
      "Dedicated advisor support from program selection through enrollment",
    ],
  },
  cta: {
    ...defaultCta,
  },
};
