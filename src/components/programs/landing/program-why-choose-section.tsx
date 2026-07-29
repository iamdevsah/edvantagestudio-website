"use client";

import type { ProgramLandingContent } from "@/content/programs";
import { ProgramSectionHeader } from "@/components/programs/landing/program-section-header";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface ProgramWhyChooseSectionProps {
  content: ProgramLandingContent["whyChoose"];
}

export function ProgramWhyChooseSection({ content }: ProgramWhyChooseSectionProps) {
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
          {content.highlights.map((highlight, index) => (
            <motion.div
              key={highlight}
              {...fadeUpInView(0.08 + index * 0.06)}
              className="flex items-start gap-4 rounded-2xl border border-gray-100/80 bg-white/85 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-primary/15 hover:shadow-md sm:p-6"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <p className="pt-1.5 text-sm leading-relaxed text-foreground">{highlight}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
