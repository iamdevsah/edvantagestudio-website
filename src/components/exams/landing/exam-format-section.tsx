"use client";

import type { ExamLandingContent } from "@/content/exams";
import { ExamSectionHeader } from "@/components/exams/landing/exam-section-header";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import { BookOpen, Headphones, Mic, PenLine } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const sectionIcons: Record<string, LucideIcon> = {
  Listening: Headphones,
  Reading: BookOpen,
  Writing: PenLine,
  Speaking: Mic,
};

interface ExamFormatSectionProps {
  content: ExamLandingContent["testFormat"];
}

export function ExamFormatSection({ content }: ExamFormatSectionProps) {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div {...fadeUpInView(0)}>
          <ExamSectionHeader
            title={content.title}
            description={content.description}
            align="center"
            className="mx-auto"
          />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
          {content.sections.map((section, index) => {
            const Icon = sectionIcons[section.name] ?? BookOpen;
            return (
              <motion.article
                key={section.name}
                {...fadeUpInView(0.08 + index * 0.06)}
                className="group relative overflow-hidden rounded-3xl border border-gray-100/80 bg-white/85 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/15 hover:shadow-md sm:p-7"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/90 to-transparent" />
                <div className="relative flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gray-100/80 bg-gradient-to-br from-white to-gray-50/80 shadow-sm transition-colors group-hover:border-primary/15 group-hover:from-primary/5 group-hover:to-accent/5">
                    <Icon className="h-5 w-5 text-primary transition-colors group-hover:text-accent" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {section.name}
                      </h3>
                      {section.detail && (
                        <span className="shrink-0 rounded-full bg-primary/5 px-2.5 py-1 text-[10px] font-medium text-primary">
                          {section.detail}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {section.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
