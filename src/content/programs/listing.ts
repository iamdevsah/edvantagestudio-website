import type { CtaContent } from "../shared/types";
import { defaultCta } from "../shared/defaults";
import type { ProgramSlug } from "./types";

export interface ProgramRecommendation {
  title: string;
  description: string;
  programSlug: ProgramSlug;
  highlights: string[];
}

export interface ProgramsListingPage {
  slug: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  overview: string;
  learningOptions: {
    badge: string;
    title: string;
    description: string;
  };
  whyChoose: {
    title: string;
    description: string;
    highlights: string[];
  };
  whichProgram: {
    badge: string;
    title: string;
    description: string;
    recommendations: ProgramRecommendation[];
  };
  cta: CtaContent;
}

export const programsListing: ProgramsListingPage = {
  slug: "programs",
  heroTitle: "Preparation Programs Built for Every Learner.",
  heroDescription:
    "Choose the learning format that fits your schedule, goals, and examination timeline — from live instruction to fully self-paced study.",
  metaTitle: "Programs",
  metaDescription:
    "Explore live classes, self-paced learning, and one-on-one coaching for globally recognized examinations.",
  overview:
    "Edvantage offers flexible program formats designed to match your learning style, timeline, and target examination score.",
  learningOptions: {
    badge: "LEARNING OPTIONS",
    title: "Three Ways to Prepare. One Standard of Excellence.",
    description:
      "Every Edvantage program delivers structured content, expert guidance, and measurable progress — whether you learn in a live classroom, at your own pace, or with a dedicated coach.",
  },
  whyChoose: {
    title: "Why Choose Edvantage",
    description:
      "We combine examination expertise with flexible delivery to help learners worldwide achieve the scores they need for study, work, and immigration.",
    highlights: [
      "Expert-led instruction across IELTS, TOEFL, GRE, GMAT, PTE, and more",
      "Structured curricula aligned with official exam formats and scoring criteria",
      "Flexible online delivery accessible from anywhere in the world",
      "Realistic practice materials, mock tests, and performance tracking",
      "Personalized guidance from enrollment through examination day",
      "Programs designed for beginners through advanced candidates",
    ],
  },
  whichProgram: {
    badge: "FIND YOUR FIT",
    title: "Which Program Is Right For You?",
    description:
      "Not sure where to start? Match your learning style and timeline to the program format that will keep you on track toward your target score.",
    recommendations: [
      {
        title: "Choose Live Classes if…",
        description:
          "You benefit from scheduled sessions, real-time feedback, and learning alongside peers preparing for the same examination.",
        programSlug: "live",
        highlights: [
          "You prefer instructor-led, interactive sessions",
          "You want a fixed weekly schedule and accountability",
          "You value live Q&A and collaborative preparation",
        ],
      },
      {
        title: "Choose Self-Paced Learning if…",
        description:
          "You need maximum flexibility to study around work, travel, or other commitments while following a structured curriculum.",
        programSlug: "self-paced",
        highlights: [
          "Your schedule varies week to week",
          "You are a motivated, independent learner",
          "You want on-demand access to lessons and practice",
        ],
      },
      {
        title: "Choose One-on-One Coaching if…",
        description:
          "You need targeted support in specific sections, a compressed timeline, or fully personalized instruction from a dedicated coach.",
        programSlug: "one-on-one",
        highlights: [
          "You are targeting a specific score improvement quickly",
          "You want private, customized lesson plans",
          "You need intensive support in particular exam areas",
        ],
      },
    ],
  },
  cta: {
    ...defaultCta,
  },
};
