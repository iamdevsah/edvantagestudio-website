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
import { Badge } from "@/components/ui/badge";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";

export function StudentSuccessSection() {
  return (
    <section id="why-edvantage" className="relative overflow-hidden bg-surface py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.06)_0%,transparent_70%)]" />
        <div className="absolute -bottom-32 -left-32 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(183,217,215,0.2)_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div
          {...fadeUpInView(0)}
          className="mx-auto max-w-[700px] text-center"
        >
          <Badge variant="outline" className="text-[0.65rem] uppercase tracking-[0.2em]">
            WHY EDVANTAGE
          </Badge>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Built Around Student Success,
            <br className="hidden sm:block" />
            {" "}Designed for Real Results.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Every learner is different. Our programs combine expert instruction,
            structured preparation, realistic practice, and continuous support to
            help students achieve internationally recognized examination success
            with confidence.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12 lg:gap-5">
          <motion.div
            {...fadeUpInView(0.08)}
            className="lg:col-span-7"
          >
            <BentoCard
              title="Personalized Study Plans"
              description="Follow a structured preparation roadmap tailored to your current level, learning pace, timeline, and target examination score."
              visual={<StudyPlanVisual />}
            />
          </motion.div>

          <motion.div
            {...fadeUpInView(0.12)}
            className="lg:col-span-5"
          >
            <BentoCard
              title="Experienced Instructors"
              description="Learn from qualified educators with expertise in internationally recognized examinations."
              visual={<InstructorsVisual />}
            />
          </motion.div>

          <motion.div
            {...fadeUpInView(0.16)}
            className="sm:col-span-2 lg:col-span-12"
          >
            <BentoCard
              title="Mock Exams & Performance Analytics"
              description="Practice under realistic examination conditions while tracking your improvement through detailed performance insights."
              visual={<AnalyticsVisual />}
              className="lg:min-h-[280px]"
            />
          </motion.div>

          <motion.div
            {...fadeUpInView(0.2)}
            className="lg:col-span-6"
          >
            <BentoCard
              title="Flexible Online Learning"
              description="Attend live classes or study independently from desktop, tablet, or mobile."
              visual={<FlexibleLearningVisual />}
            />
          </motion.div>

          <motion.div
            {...fadeUpInView(0.24)}
            className="lg:col-span-6"
          >
            <BentoCard
              title="Continuous Academic Support"
              description="Receive guidance throughout every stage of your preparation journey."
              visual={<SupportVisual />}
            />
          </motion.div>

          <motion.div
            {...fadeUpInView(0.28)}
            className="sm:col-span-2 lg:col-span-12"
          >
            <BentoCard
              title="Progress Tracking"
              description="Monitor milestones, identify improvement areas, and stay motivated with measurable learning progress."
              visual={<ProgressVisual />}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
