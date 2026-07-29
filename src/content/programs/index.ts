import type { Program, ProgramSlug } from "./types";
import { live, oneOnOne, selfPaced } from "./data";

export type {
  Program,
  ProgramHeroStat,
  ProgramHeroVisual,
  ProgramHeroVisualType,
  ProgramLandingContent,
  ProgramLearningItem,
  ProgramSlug,
} from "./types";
export { hasProgramLanding } from "./types";
export type { ProgramsListingPage, ProgramRecommendation } from "./listing";
export { programsListing } from "./listing";
export { live, oneOnOne, selfPaced } from "./data";

export const programs: Program[] = [live, selfPaced, oneOnOne];

export const programMap: Record<ProgramSlug, Program> = {
  live,
  "self-paced": selfPaced,
  "one-on-one": oneOnOne,
};

export function getProgramBySlug(slug: string): Program | undefined {
  return programMap[slug as ProgramSlug];
}

export function getAllProgramSlugs(): ProgramSlug[] {
  return programs.map((p) => p.slug as ProgramSlug);
}
