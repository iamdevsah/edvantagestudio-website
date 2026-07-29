"use client";

import { TimelineStep } from "@/components/timeline-step";
import { Badge } from "@/components/ui/badge";
import { easeOut, fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import {
  Calendar,
  ClipboardCheck,
  Compass,
  GraduationCap,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { useRef } from "react";

const steps = [
  {
    title: "Choose Your Exam",
    description:
      "Select the examination that aligns with your academic, immigration, or professional goals.",
    icon: Compass,
  },
  {
    title: "Personalized Study Plan",
    description:
      "Receive a structured roadmap designed around your timeline, current level, and target score.",
    icon: Calendar,
  },
  {
    title: "Learn With Experts",
    description:
      "Join live sessions or study independently with professionally designed learning materials.",
    icon: GraduationCap,
  },
  {
    title: "Practice & Mock Tests",
    description:
      "Build confidence through realistic practice exams and targeted improvement exercises.",
    icon: ClipboardCheck,
  },
  {
    title: "Performance Tracking",
    description:
      "Monitor progress, identify weak areas, and continuously improve with measurable insights.",
    icon: TrendingUp,
  },
  {
    title: "Achieve Your Goal",
    description:
      "Take your examination with confidence and move one step closer to your global ambitions.",
    icon: Trophy,
  },
];

function TimelineNode({ delay }: { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay, ease: easeOut }}
      className="relative z-10 flex h-3 w-3 shrink-0 items-center justify-center"
    >
      <div className="absolute h-6 w-6 rounded-full bg-accent/10 blur-md" />
      <div className="relative h-3 w-3 rounded-full border-2 border-white bg-gradient-to-br from-primary to-accent shadow-md shadow-accent/30" />
    </motion.div>
  );
}

function DesktopTimeline() {
  const lineRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(lineRef, { once: true, margin: "-100px" });

  return (
    <div ref={lineRef} className="relative hidden lg:block">
      <div className="grid grid-cols-6 gap-x-3 xl:gap-x-4">
        {steps.map((step, index) => {
          const isTop = index % 2 === 0;
          const delay = 0.15 + index * 0.08;

          return (
            <div
              key={`top-${step.title}`}
              className="flex flex-col items-center justify-end"
            >
              {isTop && (
                <motion.div
                  {...fadeUpInView(delay)}
                  className="flex w-full flex-col items-center"
                >
                  <TimelineStep
                    variant="compact"
                    step={index + 1}
                    title={step.title}
                    description={step.description}
                    icon={step.icon}
                  />
                  <div
                    className="mt-2 h-3 w-px shrink-0 bg-gradient-to-b from-accent/30 to-accent"
                    aria-hidden
                  />
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      <div className="relative grid grid-cols-6 gap-x-3 py-1.5 xl:gap-x-4">
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={
            lineInView ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }
          }
          transition={{ duration: 1.2, ease: easeOut }}
          style={{ originX: 0 }}
          className="pointer-events-none absolute left-[8.33%] right-[8.33%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-primary/20 via-accent to-primary/20 shadow-[0_0_20px_rgba(108,99,255,0.35)]"
        />

        {steps.map((step, index) => (
          <div
            key={`node-${step.title}`}
            className="relative z-10 flex items-center justify-center"
          >
            <TimelineNode delay={0.15 + index * 0.08} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-6 gap-x-3 xl:gap-x-4">
        {steps.map((step, index) => {
          const isBottom = index % 2 === 1;
          const delay = 0.15 + index * 0.08;

          return (
            <div
              key={`bottom-${step.title}`}
              className="flex flex-col items-center justify-start"
            >
              {isBottom && (
                <motion.div
                  {...fadeUpInView(delay)}
                  className="flex w-full flex-col items-center"
                >
                  <div
                    className="mb-2 h-3 w-px shrink-0 bg-gradient-to-b from-accent to-accent/30"
                    aria-hidden
                  />
                  <TimelineStep
                    variant="compact"
                    step={index + 1}
                    title={step.title}
                    description={step.description}
                    icon={step.icon}
                  />
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MobileTimeline() {
  const lineRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(lineRef, { once: true, margin: "-60px" });

  return (
    <div ref={lineRef} className="relative lg:hidden">
      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        animate={
          lineInView ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0 }
        }
        transition={{ duration: 1, ease: easeOut }}
        style={{ originY: 0 }}
        className="pointer-events-none absolute bottom-6 left-[1.125rem] top-6 w-px bg-gradient-to-b from-primary/20 via-accent to-primary/20 shadow-[0_0_20px_rgba(108,99,255,0.3)]"
      />

      <div className="flex flex-col gap-8 sm:gap-10">
        {steps.map((step, index) => {
          const isOffset = index % 2 === 1;
          const delay = 0.1 + index * 0.08;

          return (
            <motion.div
              key={step.title}
              {...fadeUpInView(delay)}
              className={cn("relative pl-10 sm:pl-12", isOffset && "sm:pl-16")}
            >
              <div className="absolute left-[0.6875rem] top-7 sm:left-[0.8125rem]">
                <TimelineNode delay={delay} />
              </div>

              <TimelineStep
                step={index + 1}
                title={step.title}
                description={step.description}
                icon={step.icon}
                className={cn(isOffset && "sm:ml-4")}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function LearningPathSection() {
  return (
    <section className="bg-path py-16 sm:py-20">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 sm:px-6 lg:gap-12">
        <motion.div
          {...fadeUpInView(0)}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge
            variant="outline"
            className="text-[0.65rem] uppercase tracking-[0.2em]"
          >
            OUR LEARNING APPROACH
          </Badge>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            A Structured Path to Exam Success
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Every learner follows a carefully designed preparation journey
            combining expert instruction, guided practice, continuous
            assessment, and personalized support to maximize exam readiness.
          </p>
        </motion.div>

        <DesktopTimeline />
        <MobileTimeline />

        <motion.blockquote
          {...fadeUpInView(0.5)}
          className="mx-auto max-w-xl text-center"
        >
          <p className="text-base font-medium leading-relaxed text-foreground/85 sm:text-lg">
            &ldquo;Success isn&apos;t achieved overnight. It&apos;s built
            through consistent preparation.&rdquo;
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
}
