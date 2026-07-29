import type { CtaContent, FaqItem } from "../shared/types";

export interface DestinationUniversity {
  name: string;
  location?: string;
  description?: string;
}

export interface DestinationJourneyStep {
  step: number;
  title: string;
  description: string;
}

export interface DestinationAdmissionHighlight {
  label: string;
  value: string;
}

export interface DestinationHeroStat {
  label: string;
  value: string;
}

export type DestinationHeroVisualType = "tags" | "stats" | "none";

export interface DestinationHeroVisual {
  type: DestinationHeroVisualType;
  tags?: string[];
  stats?: DestinationHeroStat[];
}

export interface DestinationLandingContent {
  heroCta: {
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  heroVisual?: DestinationHeroVisual;
  whyStudyHere: {
    title: string;
    description: string;
  };
  admissionOverview: {
    title: string;
    description: string;
    highlights: DestinationAdmissionHighlight[];
  };
  popularUniversities: {
    title: string;
    description: string;
    universities: DestinationUniversity[];
  };
  acceptedExams: {
    title: string;
    description: string;
  };
  recommendedPrograms: {
    title: string;
    description: string;
  };
  applicationJourney: {
    title: string;
    description: string;
    steps: DestinationJourneyStep[];
  };
  studentSuccess?: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export interface Destination {
  slug: string;
  country: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  overview: string;
  whyStudyHere: string[];
  acceptedExams: string[];
  recommendedPrograms: string[];
  faq: FaqItem[];
  cta: CtaContent;
  landing?: DestinationLandingContent;
}

export type DestinationSlug =
  | "canada"
  | "australia"
  | "united-states"
  | "united-kingdom"
  | "new-zealand";

export function hasDestinationLanding(
  destination: Destination,
): destination is Destination & { landing: DestinationLandingContent } {
  return destination.landing !== undefined;
}
