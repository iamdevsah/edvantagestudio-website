"use client";

import type { Program } from "@/content/programs";
import type { Exam } from "@/content/exams";
import type { CompactStoryContent } from "@/content/shared/success-stories";
import { ProgramCurriculumSection } from "@/components/programs/landing/program-curriculum-section";
import { ProgramExamsSection } from "@/components/programs/landing/program-exams-section";
import { ProgramLandingHero } from "@/components/programs/landing/program-landing-hero";
import { ProgramLearningSection } from "@/components/programs/landing/program-learning-section";
import { ProgramSectionHeader } from "@/components/programs/landing/program-section-header";
import { ProgramWhoForSection } from "@/components/programs/landing/program-who-for-section";
import { ProgramWhyChooseSection } from "@/components/programs/landing/program-why-choose-section";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageCta } from "@/components/page/page-cta";
import { CompactStoryCard } from "@/components/success-story-card";
import { buttonVariants } from "@/components/ui/button";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ProgramLandingPageViewProps {
  program: Program & { landing: NonNullable<Program["landing"]> };
  exams: Exam[];
  stories: CompactStoryContent[];
}

export function ProgramLandingPageView({
  program,
  exams,
  stories,
}: ProgramLandingPageViewProps) {
  const { landing } = program;
  const showStudentSuccess = stories.length > 0 && landing.studentSuccess;

  return (
    <>
      <ProgramLandingHero program={program} />

      <ProgramWhoForSection program={program} />

      <ProgramLearningSection content={landing.learningExperience} />

      <ProgramCurriculumSection content={landing.curriculumHighlights} />

      <ProgramWhyChooseSection content={landing.whyChoose} />

      <ProgramExamsSection content={landing.relatedExams} exams={exams} />

      {showStudentSuccess && (
        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
            <motion.div {...fadeUpInView(0)}>
              <ProgramSectionHeader
                badge="SUCCESS STORIES"
                title={landing.studentSuccess!.title}
                description={landing.studentSuccess!.description}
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
                href={landing.studentSuccess!.ctaHref}
                className={cn(buttonVariants({ variant: "secondary" }))}
              >
                {landing.studentSuccess!.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)}>
            <ProgramSectionHeader
              badge="SUPPORT"
              title="Frequently Asked Questions"
              description={`Common questions about ${program.title} and how to get started.`}
              align="center"
            />
          </motion.div>
          <motion.div {...fadeUpInView(0.12)} className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion items={program.faq} />
          </motion.div>
        </div>
      </section>

      <PageCta {...program.cta} />
    </>
  );
}
