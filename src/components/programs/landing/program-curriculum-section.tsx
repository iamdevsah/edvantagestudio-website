"use client";

import type { ProgramLandingContent } from "@/content/programs";
import { ProgramSectionHeader } from "@/components/programs/landing/program-section-header";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface ProgramCurriculumSectionProps {
  content: ProgramLandingContent["curriculumHighlights"];
}

export function ProgramCurriculumSection({ content }: ProgramCurriculumSectionProps) {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <motion.div {...fadeUpInView(0)}>
            <ProgramSectionHeader
              title={content.title}
              description={content.description}
            />
          </motion.div>

          <ul className="space-y-3">
            {content.items.map((item, index) => (
              <motion.li
                key={item}
                {...fadeUpInView(0.06 + index * 0.04)}
                className="flex items-start gap-3 rounded-2xl border border-gray-100/80 bg-white/80 p-4 shadow-sm backdrop-blur-sm"
              >
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p className="text-sm leading-relaxed text-foreground">{item}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
