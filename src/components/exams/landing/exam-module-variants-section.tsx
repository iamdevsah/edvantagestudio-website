"use client";

import type { ExamLandingContent } from "@/content/exams";
import { ExamSectionHeader } from "@/components/exams/landing/exam-section-header";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import { GraduationCap, Plane } from "lucide-react";

const variantIcons = [GraduationCap, Plane];

interface ExamModuleVariantsSectionProps {
  content: NonNullable<ExamLandingContent["moduleVariants"]>;
}

export function ExamModuleVariantsSection({ content }: ExamModuleVariantsSectionProps) {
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

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {content.variants.map((variant, index) => {
            const Icon = variantIcons[index] ?? GraduationCap;
            return (
              <motion.article
                key={variant.name}
                {...fadeUpInView(0.08 + index * 0.08)}
                className="group relative overflow-hidden rounded-3xl border border-gray-100/80 bg-white/85 p-6 shadow-sm shadow-primary/[0.04] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/15 hover:shadow-lg hover:shadow-primary/10 sm:p-8"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-white to-accent/[0.04]" />
                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-100/80 bg-gradient-to-br from-white to-gray-50/80 shadow-sm transition-colors group-hover:border-primary/15 group-hover:from-primary/5 group-hover:to-accent/5">
                    <Icon className="h-5 w-5 text-primary transition-colors group-hover:text-accent" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                    {variant.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {variant.description}
                  </p>
                  <div className="mt-5 rounded-2xl border border-gray-100/80 bg-surface/80 px-4 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                      Best For
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {variant.bestFor}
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
