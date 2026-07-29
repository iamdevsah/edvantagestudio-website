"use client";

import {
  AnalyticsVisual,
  BentoCard,
  FlexibleLearningVisual,
  InstructorsVisual,
  ProgressVisual,
  StudyPlanVisual,
  SupportVisual,
} from "@/components/bento-card";
import { ProgramSectionHeader } from "@/components/programs/landing/program-section-header";
import { ProgramWhyChooseSection } from "@/components/programs/landing/program-why-choose-section";
import type { AboutPageContent } from "@/content/about/data";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface AboutPageViewProps {
  content: AboutPageContent;
}

export function AboutPageView({ content }: AboutPageViewProps) {
  return (
    <>
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
            <motion.div {...fadeUpInView(0)}>
              <ProgramSectionHeader
                badge={content.mission.badge}
                title={content.mission.title}
                description={content.mission.description}
              />
            </motion.div>
            <ul className="space-y-4">
              {content.mission.points.map((point, index) => (
                <motion.li
                  key={point}
                  {...fadeUpInView(0.08 + index * 0.06)}
                  className="flex items-start gap-4 rounded-2xl border border-gray-100/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <p className="pt-1.5 text-sm leading-relaxed text-foreground">{point}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)} className="mx-auto max-w-3xl text-center">
            <ProgramSectionHeader
              badge={content.vision.badge}
              title={content.vision.title}
              description={content.vision.description}
              align="center"
              className="mx-auto"
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)}>
            <ProgramSectionHeader
              badge={content.coreValues.badge}
              title={content.coreValues.title}
              description={content.coreValues.description}
              align="center"
              className="mx-auto"
            />
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {content.coreValues.values.map((value, index) => (
              <motion.div
                key={value.title}
                {...fadeUpInView(0.08 + index * 0.06)}
                className="rounded-2xl border border-gray-100/80 bg-white/85 p-5 shadow-sm backdrop-blur-xl sm:p-6"
              >
                <h3 className="font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)} className="mx-auto max-w-2xl text-center">
            <ProgramSectionHeader
              badge={content.whatWeOffer.badge}
              title={content.whatWeOffer.title}
              description={content.whatWeOffer.description}
              align="center"
              className="mx-auto"
            />
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12 lg:gap-5">
            <motion.div {...fadeUpInView(0.08)} className="lg:col-span-7">
              <BentoCard
                title="Personalized Study Plans"
                description="Structured preparation roadmaps tailored to your current level, timeline, and target examination score."
                visual={<StudyPlanVisual />}
              />
            </motion.div>
            <motion.div {...fadeUpInView(0.12)} className="lg:col-span-5">
              <BentoCard
                title="Experienced Instructors"
                description="Learn from qualified educators with expertise in internationally recognized examinations."
                visual={<InstructorsVisual />}
              />
            </motion.div>
            <motion.div {...fadeUpInView(0.16)} className="sm:col-span-2 lg:col-span-12">
              <BentoCard
                title="Mock Exams & Performance Analytics"
                description="Practice under realistic conditions while tracking improvement through detailed performance insights."
                visual={<AnalyticsVisual />}
                className="lg:min-h-[280px]"
              />
            </motion.div>
            <motion.div {...fadeUpInView(0.2)} className="lg:col-span-4">
              <BentoCard
                title="Flexible Online Learning"
                description="Attend live classes or study independently from desktop, tablet, or mobile."
                visual={<FlexibleLearningVisual />}
              />
            </motion.div>
            <motion.div {...fadeUpInView(0.24)} className="lg:col-span-4">
              <BentoCard
                title="Progress Tracking"
                description="Monitor your improvement across sections with checkpoints, feedback, and measurable milestones."
                visual={<ProgressVisual />}
              />
            </motion.div>
            <motion.div {...fadeUpInView(0.28)} className="lg:col-span-4">
              <BentoCard
                title="Dedicated Support"
                description="Receive guidance from enrollment through examination day from our advisory and academic support teams."
                visual={<SupportVisual />}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <ProgramWhyChooseSection content={content.whyStudentsChoose} />
    </>
  );
}
