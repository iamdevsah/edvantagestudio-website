import { defaultCta } from "../shared/defaults";
import type { CtaContent } from "../shared/types";

export interface ResourceCategory {
  title: string;
  description: string;
}

export interface FeaturedGuide {
  title: string;
  description: string;
  category: string;
}

export interface ResourcesPageContent {
  slug: string;
  badge: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  categories: {
    badge: string;
    title: string;
    description: string;
    items: ResourceCategory[];
  };
  featuredGuides: {
    badge: string;
    title: string;
    description: string;
    guides: FeaturedGuide[];
  };
  newsletter: {
    badge: string;
    title: string;
    description: string;
    note: string;
  };
  cta: CtaContent;
}

export const resourcesPageContent: ResourcesPageContent = {
  slug: "resources",
  badge: "RESOURCES",
  heroTitle: "Guides, Insights, and Preparation Resources.",
  heroDescription:
    "Explore expert articles, study tips, and examination guidance to support your preparation journey.",
  metaTitle: "Resources",
  metaDescription:
    "Guides, articles, and preparation resources from the Edvantage team.",
  categories: {
    badge: "RESOURCE LIBRARY",
    title: "Resource Categories",
    description:
      "Browse preparation resources organized by topic to support every stage of your examination journey.",
    items: [
      {
        title: "Exam Preparation Guides",
        description:
          "Overviews of IELTS, TOEFL, GRE, GMAT, PTE, and other examinations — including format, scoring, and study strategies.",
      },
      {
        title: "Study Planning & Time Management",
        description:
          "Frameworks for building realistic study schedules, setting milestones, and maintaining consistency before your exam date.",
      },
      {
        title: "Section-Specific Strategies",
        description:
          "Targeted tips for reading, writing, listening, speaking, quantitative, and verbal sections across major examinations.",
      },
      {
        title: "Study Abroad & Immigration",
        description:
          "Guidance on examination requirements for popular destinations including Canada, Australia, the United States, the United Kingdom, and New Zealand.",
      },
      {
        title: "Score Improvement",
        description:
          "Approaches for retakers and advanced candidates aiming to raise their scores within a defined timeline.",
      },
      {
        title: "Test Day Readiness",
        description:
          "Practical advice on examination-day logistics, time management, stress reduction, and performing under timed conditions.",
      },
    ],
  },
  featuredGuides: {
    badge: "FEATURED",
    title: "Featured Guides",
    description:
      "Start with these popular resources from the Edvantage team — written for learners at every preparation stage.",
    guides: [
      {
        title: "Choosing the Right Examination for Your Goals",
        description:
          "Compare language proficiency and admission tests to identify the examination that aligns with your academic, career, or immigration pathway.",
        category: "Exam Preparation",
      },
      {
        title: "Building a 12-Week Study Plan",
        description:
          "A structured framework for organizing your preparation across all exam sections, with weekly milestones and review checkpoints.",
        category: "Study Planning",
      },
      {
        title: "Live Classes vs. Self-Paced vs. One-on-One Coaching",
        description:
          "Understand the strengths of each Edvantage program format and how to select the option that fits your schedule and learning style.",
        category: "Program Selection",
      },
      {
        title: "Understanding IELTS Band Scores",
        description:
          "Break down IELTS scoring criteria and learn what each band level means for university admission and immigration applications.",
        category: "IELTS",
      },
      {
        title: "GRE & GMAT: Which Test Should You Take?",
        description:
          "Compare graduate admission examinations to determine which test your target programs require and how to prepare effectively.",
        category: "Graduate Admission",
      },
      {
        title: "Examination Requirements by Destination",
        description:
          "A practical overview of commonly accepted tests for study and immigration pathways in major destination countries.",
        category: "Study Abroad",
      },
    ],
  },
  newsletter: {
    badge: "STAY INFORMED",
    title: "Get Preparation Tips Delivered to Your Inbox",
    description:
      "Subscribe for examination updates, study strategies, and new resources from the Edvantage team. We share practical guidance — not spam.",
    note: "Newsletter signup coming soon. In the meantime, contact our team for personalized preparation guidance.",
  },
  cta: {
    ...defaultCta,
  },
};
