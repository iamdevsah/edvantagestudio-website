import type { CtaContent, FaqItem } from "../shared/types";

export interface ProgramLearningItem {
  title: string;
  description: string;
}

export interface ProgramHeroStat {
  label: string;
  value: string;
}

export type ProgramHeroVisualType = "highlights" | "stats" | "none";

export interface ProgramHeroVisual {
  type: ProgramHeroVisualType;
  highlights?: string[];
  stats?: ProgramHeroStat[];
}

export interface ProgramLandingContent {
  heroCta: {
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  heroVisual?: ProgramHeroVisual;
  whoItsFor: {
    title: string;
    description: string;
  };
  learningExperience: {
    title: string;
    description: string;
    items: ProgramLearningItem[];
  };
  curriculumHighlights: {
    title: string;
    description: string;
    items: string[];
  };
  whyChoose: {
    title: string;
    description: string;
    highlights: string[];
  };
  relatedExams: {
    title: string;
    description: string;
  };
  studentSuccess?: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export interface Program {
  slug: string;
  title: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  whoItsFor: string[];
  benefits: string[];
  learningMethod: string[];
  relatedExams: string[];
  faq: FaqItem[];
  cta: CtaContent;
  landing?: ProgramLandingContent;
}

export type ProgramSlug = "live" | "self-paced" | "one-on-one";

export function hasProgramLanding(
  program: Program,
): program is Program & { landing: ProgramLandingContent } {
  return program.landing !== undefined;
}
