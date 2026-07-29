"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

const examCards = [
  { name: "TOEFL", score: "105", color: "from-blue-500/10 to-blue-600/5" },
  { name: "GRE", score: "328", color: "from-violet-500/10 to-violet-600/5" },
  { name: "GMAT", score: "710", color: "from-amber-500/10 to-amber-600/5" },
  { name: "PTE", score: "79", color: "from-emerald-500/10 to-emerald-600/5" },
];

const floatTransition = {
  duration: 5,
  repeat: Infinity,
  repeatType: "reverse" as const,
  ease: "easeInOut" as const,
};

function GlassCard({
  className,
  children,
  delay = 0,
  floatY = 8,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: number;
  floatY?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{
        opacity: 1,
        y: [0, -floatY, 0],
      }}
      transition={{
        opacity: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
        y: { ...floatTransition, delay: delay + 0.7 },
      }}
      className={cn(
        "rounded-2xl border border-white/70 bg-white/70 p-4 shadow-lg shadow-primary/5 backdrop-blur-xl sm:p-5",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-mint/30 blur-3xl" />

      <div className="relative grid gap-4 sm:gap-5">
        <GlassCard className="bg-gradient-to-br from-primary/5 via-white/80 to-accent/5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  IELTS Preparation
                </p>
                <p className="text-xs text-muted">Academic Module</p>
              </div>
            </div>
            <span className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
              Active
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted">Overall Progress</span>
              <span className="font-semibold text-primary">82%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "82%" }}
                transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
              />
            </div>
          </div>
        </GlassCard>

        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          <GlassCard delay={0.15} floatY={6}>
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-mint/30 text-primary">
              <CalendarDays className="h-4 w-4" />
            </div>
            <p className="text-xs font-medium text-muted">Weekly Study Plan</p>
            <p className="mt-1 text-lg font-semibold text-foreground">18 hrs</p>
            <p className="mt-2 text-xs text-muted">4 sessions scheduled</p>
          </GlassCard>

          <GlassCard delay={0.25} floatY={10}>
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <TrendingUp className="h-4 w-4" />
            </div>
            <p className="text-xs font-medium text-muted">Mock Test Score</p>
            <p className="mt-1 text-lg font-semibold text-foreground">Band 7.5</p>
            <p className="mt-2 flex items-center gap-1 text-xs text-emerald-600">
              <Sparkles className="h-3 w-3" />
              +0.5 this week
            </p>
          </GlassCard>
        </div>

        <GlassCard delay={0.35} floatY={7}>
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold text-foreground">Exam Programs</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {examCards.map((exam) => (
              <div
                key={exam.name}
                className={cn(
                  "rounded-xl border border-white/80 bg-gradient-to-br p-3 text-center",
                  exam.color
                )}
              >
                <p className="text-xs font-medium text-muted">{exam.name}</p>
                <p className="mt-1 text-base font-bold text-foreground">
                  {exam.score}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
