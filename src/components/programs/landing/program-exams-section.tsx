"use client";

import { ExamListingCard } from "@/components/exams/exam-listing-card";
import { ProgramSectionHeader } from "@/components/programs/landing/program-section-header";
import type { ProgramLandingContent } from "@/content/programs";
import type { Exam } from "@/content/exams";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";

interface ProgramExamsSectionProps {
  content: ProgramLandingContent["relatedExams"];
  exams: Exam[];
}

export function ProgramExamsSection({ content, exams }: ProgramExamsSectionProps) {
  if (exams.length === 0) return null;

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div {...fadeUpInView(0)}>
          <ProgramSectionHeader
            title={content.title}
            description={content.description}
            align="center"
            className="mx-auto"
          />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {exams.map((exam, index) => (
            <motion.div key={exam.slug} {...fadeUpInView(0.08 + index * 0.06)}>
              <ExamListingCard exam={exam} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
