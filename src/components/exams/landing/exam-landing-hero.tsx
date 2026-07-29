"use client";

import type { Exam, ExamHeroStat } from "@/content/exams";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Headphones, Mic, PenLine } from "lucide-react";
import Link from "next/link";

const moduleIcons = [Headphones, BookOpen, PenLine, Mic];

interface ExamLandingHeroProps {
  exam: Exam & { landing: NonNullable<Exam["landing"]> };
}

function ExamHeroModulesVisual({
  sections,
  label,
  caption,
}: {
  sections: string[];
  label: string;
  caption?: string;
}) {
  return (
    <div className="rounded-3xl border border-gray-100/80 bg-white/70 p-6 shadow-sm backdrop-blur-xl sm:p-8">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
        {label}
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {sections.slice(0, 4).map((section, index) => {
          const Icon = moduleIcons[index] ?? BookOpen;
          return (
            <div
              key={section}
              className="flex items-center gap-3 rounded-2xl border border-gray-100/80 bg-surface/80 p-3.5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary">
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium text-foreground">{section}</span>
            </div>
          );
        })}
      </div>
      {caption && (
        <div className="mt-5 rounded-2xl border border-dashed border-primary/15 bg-primary/[0.02] px-4 py-3 text-center">
          <p className="text-xs text-muted">{caption}</p>
        </div>
      )}
    </div>
  );
}

function ExamHeroStatsVisual({ stats }: { stats: ExamHeroStat[] }) {
  return (
    <div className="rounded-3xl border border-gray-100/80 bg-white/70 p-6 shadow-sm backdrop-blur-xl sm:p-8">
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-gray-100/80 bg-surface/80 p-4"
          >
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
              {stat.label}
            </p>
            <p className="mt-1 text-sm font-medium text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExamLandingHero({ exam }: ExamLandingHeroProps) {
  const { landing } = exam;
  const visualType = landing.heroVisual?.type ?? "modules";
  const formatSections =
    landing.testFormat.sections.map((section) => section.name) ?? exam.examFormat;
  const showVisual = visualType !== "none";

  return (
    <section className="relative overflow-hidden bg-background pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.12)_0%,transparent_70%)]" />
        <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(183,217,215,0.28)_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.nav
          {...fadeUpInView(0)}
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted"
        >
          <Link href="/exams" className="transition-colors hover:text-foreground">
            Exams
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground">{exam.title}</span>
        </motion.nav>

        <div
          className={cn(
            "grid items-center gap-12",
            showVisual && "lg:grid-cols-2 lg:gap-16",
          )}
        >
          <motion.div
            {...fadeUpInView(0.06)}
            className={cn("max-w-xl", !showVisual && "mx-auto text-center")}
          >
            <Badge variant="outline" className="text-[0.65rem] uppercase tracking-[0.2em]">
              {exam.title} Preparation
            </Badge>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              {exam.heroTitle}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {exam.heroDescription}
            </p>
            <div
              className={cn(
                "mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4",
                !showVisual && "sm:justify-center",
              )}
            >
              <Link
                href={landing.heroCta.primaryHref}
                className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
              >
                {landing.heroCta.primaryLabel}
              </Link>
              <Link
                href={landing.heroCta.secondaryHref}
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "w-full sm:w-auto",
                )}
              >
                {landing.heroCta.secondaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {showVisual && (
            <motion.div {...fadeUpInView(0.12)} className="relative">
              {visualType === "stats" && landing.heroVisual?.stats?.length ? (
                <ExamHeroStatsVisual stats={landing.heroVisual.stats} />
              ) : (
                <ExamHeroModulesVisual
                  sections={formatSections}
                  label={landing.heroVisual?.modulesLabel ?? "Test Modules"}
                  caption={landing.heroVisual?.modulesCaption}
                />
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
