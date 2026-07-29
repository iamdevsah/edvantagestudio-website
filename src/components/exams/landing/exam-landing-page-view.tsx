"use client";

import type { Exam } from "@/content/exams";
import type { Destination } from "@/content/destinations";
import type { Program } from "@/content/programs";
import type { CompactStoryContent } from "@/content/shared/success-stories";
import { ExamLandingHero } from "@/components/exams/landing/exam-landing-hero";
import { ExamModuleVariantsSection } from "@/components/exams/landing/exam-module-variants-section";
import { ExamFormatSection } from "@/components/exams/landing/exam-format-section";
import { ExamRoadmapSection } from "@/components/exams/landing/exam-roadmap-section";
import { ExamSectionHeader } from "@/components/exams/landing/exam-section-header";
import { ExamWhoShouldSection } from "@/components/exams/landing/exam-who-should-section";
import { ExamWhyPrepareSection } from "@/components/exams/landing/exam-why-prepare-section";
import { ExamDestinationsSection } from "@/components/exams/landing/exam-destinations-section";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageCta } from "@/components/page/page-cta";
import { CompactStoryCard } from "@/components/success-story-card";
import { buttonVariants } from "@/components/ui/button";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ExamLandingPageViewProps {
  exam: Exam & { landing: NonNullable<Exam["landing"]> };
  programs: Program[];
  destinations: Destination[];
  stories: CompactStoryContent[];
}

function getScoringSummary(exam: Exam): string | undefined {
  return exam.scoringSummary ?? exam.examFormat.at(-1);
}

export function ExamLandingPageView({
  exam,
  programs,
  destinations,
  stories,
}: ExamLandingPageViewProps) {
  const { landing } = exam;
  const scoringSummary = getScoringSummary(exam);
  const showSuccessStories = stories.length > 0 && landing.successStories;
  const showDestinations =
    destinations.length > 0 && landing.relatedDestinations;

  return (
    <>
      <ExamLandingHero exam={exam} />

      {/* What is */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)} className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <ExamSectionHeader
              title={landing.whatIs.title}
              description={landing.whatIs.description}
            />
            <div className="rounded-3xl border border-gray-100/80 bg-surface/80 p-8 backdrop-blur-sm sm:p-10">
              <p className="text-sm leading-relaxed text-muted">{exam.overview}</p>
              {exam.compare && (
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-gray-100/80 bg-white p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                      Purpose
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {exam.compare.purpose}
                    </p>
                  </div>
                  {scoringSummary && (
                    <div className="rounded-2xl border border-gray-100/80 bg-white p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                        Scoring
                      </p>
                      <p className="mt-1 text-sm font-medium text-foreground">
                        {scoringSummary}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {landing.moduleVariants && (
        <ExamModuleVariantsSection content={landing.moduleVariants} />
      )}

      <ExamWhoShouldSection content={landing.whoShouldTake} />

      <ExamFormatSection content={landing.testFormat} />

      <ExamWhyPrepareSection
        content={landing.whyPrepare}
        programs={programs}
      />

      <ExamRoadmapSection content={landing.preparationRoadmap} />

      {showSuccessStories && (
        <section className="bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
            <motion.div {...fadeUpInView(0)}>
              <ExamSectionHeader
                badge="SUCCESS STORIES"
                title={landing.successStories!.title}
                description={landing.successStories!.description}
                align="center"
              />
            </motion.div>
            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
              {stories.map((story, index) => (
                <motion.div key={story.name} {...fadeUpInView(0.1 + index * 0.08)}>
                  <CompactStoryCard {...story} />
                </motion.div>
              ))}
            </div>
            <motion.div {...fadeUpInView(0.35)} className="mt-10 text-center">
              <Link
                href={landing.successStories!.ctaHref}
                className={cn(buttonVariants({ variant: "secondary" }))}
              >
                {landing.successStories!.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)}>
            <ExamSectionHeader
              badge="SUPPORT"
              title="Frequently Asked Questions"
              description={`Common questions about ${exam.title} preparation and the examination process.`}
              align="center"
            />
          </motion.div>
          <motion.div {...fadeUpInView(0.12)} className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion items={exam.faq} />
          </motion.div>
        </div>
      </section>

      {showDestinations && (
        <ExamDestinationsSection
          content={landing.relatedDestinations!}
          destinations={destinations}
        />
      )}

      <PageCta {...exam.cta} />
    </>
  );
}
