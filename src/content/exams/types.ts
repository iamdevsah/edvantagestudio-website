import type { CtaContent, FaqItem } from "../shared/types";

export interface ExamCompare {
  purpose: string;
  acceptedFor: string;
  difficulty: string;
  bestFor: string;
}

export interface ExamModuleVariant {
  name: string;
  description: string;
  bestFor: string;
}

export interface ExamFormatSection {
  name: string;
  description: string;
  detail?: string;
}

export interface ExamRoadmapStep {
  step: number;
  title: string;
  description: string;
}

export interface ExamHeroStat {
  label: string;
  value: string;
}

export type ExamHeroVisualType = "modules" | "stats" | "none";

export interface ExamHeroVisual {
  type: ExamHeroVisualType;
  modulesLabel?: string;
  modulesCaption?: string;
  stats?: ExamHeroStat[];
}

export interface ExamLandingContent {
  heroCta: {
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  heroVisual?: ExamHeroVisual;
  whatIs: {
    title: string;
    description: string;
  };
  moduleVariants?: {
    title: string;
    description: string;
    variants: ExamModuleVariant[];
  };
  whoShouldTake: {
    title: string;
    description: string;
    items: string[];
  };
  testFormat: {
    title: string;
    description: string;
    sections: ExamFormatSection[];
  };
  whyPrepare: {
    title: string;
    description: string;
    highlights: string[];
  };
  preparationRoadmap: {
    title: string;
    description: string;
    steps: ExamRoadmapStep[];
  };
  successStories?: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  relatedDestinations?: {
    title: string;
    description: string;
  };
}

export interface Exam {
  slug: string;
  title: string;
  shortTitle: string;
  cardDescription: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  overview: string;
  scoringSummary?: string;
  whoShouldTakeIt: string[];
  examFormat: string[];
  preparationHighlights: string[];
  acceptedDestinations: string[];
  relatedPrograms: string[];
  compare: ExamCompare;
  faq: FaqItem[];
  cta: CtaContent;
  landing?: ExamLandingContent;
}

export type ExamSlug =
  | "ielts"
  | "toefl"
  | "gre"
  | "gmat"
  | "pte"
  | "naati-ccl";

export function hasExamLanding(exam: Exam): exam is Exam & { landing: ExamLandingContent } {
  return exam.landing !== undefined;
}
