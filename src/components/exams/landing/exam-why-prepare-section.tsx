"use client";

import { ProgramListingCard } from "@/components/exams/program-listing-card";
import { ExamSectionHeader } from "@/components/exams/landing/exam-section-header";
import type { ExamLandingContent } from "@/content/exams";
import type { Program } from "@/content/programs";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface ExamWhyPrepareSectionProps {
  content: ExamLandingContent["whyPrepare"];
  programs: Program[];
}

export function ExamWhyPrepareSection({
  content,
  programs,
}: ExamWhyPrepareSectionProps) {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div {...fadeUpInView(0)}>
            <ExamSectionHeader title={content.title} description={content.description} />
            <ul className="mt-8 space-y-3">
              {content.highlights.map((highlight, index) => (
                <motion.li
                  key={highlight}
                  {...fadeUpInView(0.06 + index * 0.04)}
                  className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {highlight}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {programs.length > 0 && (
            <div className="space-y-5">
              <motion.p
                {...fadeUpInView(0.08)}
                className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted"
              >
                Preparation Programs
              </motion.p>
              {programs.map((program, index) => (
                <motion.div key={program.slug} {...fadeUpInView(0.1 + index * 0.08)}>
                  <ProgramListingCard program={program} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
