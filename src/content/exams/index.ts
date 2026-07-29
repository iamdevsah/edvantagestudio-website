import type { Exam, ExamSlug } from "./types";
import {
  gmat,
  gre,
  ielts,
  naatiCcl,
  pte,
  toefl,
} from "./data";

export type {
  Exam,
  ExamCompare,
  ExamFormatSection,
  ExamHeroStat,
  ExamHeroVisual,
  ExamHeroVisualType,
  ExamLandingContent,
  ExamModuleVariant,
  ExamRoadmapStep,
  ExamSlug,
} from "./types";
export { hasExamLanding } from "./types";
export type { ExamsListingPage, GoalRecommendation } from "./listing";
export { examsListing } from "./listing";
export {
  gmat,
  gre,
  ielts,
  naatiCcl,
  pte,
  toefl,
} from "./data";

export const exams: Exam[] = [ielts, toefl, gre, gmat, pte, naatiCcl];

export const examMap: Record<ExamSlug, Exam> = {
  ielts,
  toefl,
  gre,
  gmat,
  pte,
  "naati-ccl": naatiCcl,
};

export function getExamBySlug(slug: string): Exam | undefined {
  return examMap[slug as ExamSlug];
}

export function getAllExamSlugs(): ExamSlug[] {
  return exams.map((exam) => exam.slug as ExamSlug);
}
