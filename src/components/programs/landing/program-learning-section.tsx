"use client";

import type { ProgramLandingContent } from "@/content/programs";
import { ProgramSectionHeader } from "@/components/programs/landing/program-section-header";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import { BookOpen, ClipboardCheck, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const itemIcons: LucideIcon[] = [Video, BookOpen, ClipboardCheck];

interface ProgramLearningSectionProps {
  content: ProgramLandingContent["learningExperience"];
}

export function ProgramLearningSection({ content }: ProgramLearningSectionProps) {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div {...fadeUpInView(0)}>
          <ProgramSectionHeader
            title={content.title}
            description={content.description}
            align="center"
            className="mx-auto"
          />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {content.items.map((item, index) => {
            const Icon = itemIcons[index] ?? BookOpen;
            return (
              <motion.article
                key={item.title}
                {...fadeUpInView(0.08 + index * 0.06)}
                className="group relative overflow-hidden rounded-3xl border border-gray-100/80 bg-white/85 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/15 hover:shadow-md sm:p-7"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/90 to-transparent" />
                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-100/80 bg-gradient-to-br from-white to-gray-50/80 shadow-sm transition-colors group-hover:border-primary/15 group-hover:from-primary/5 group-hover:to-accent/5">
                    <Icon className="h-5 w-5 text-primary transition-colors group-hover:text-accent" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
