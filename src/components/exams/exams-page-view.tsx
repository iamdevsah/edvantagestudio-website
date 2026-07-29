"use client";

import { ExamListingCard } from "@/components/exams/exam-listing-card";
import { ProgramListingCard } from "@/components/exams/program-listing-card";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageCta } from "@/components/page/page-cta";
import { CompactStoryCard } from "@/components/success-story-card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import type { Exam } from "@/content/exams";
import type { ExamsListingPage } from "@/content/exams/listing";
import type { Program } from "@/content/programs";
import type { CompactStoryContent } from "@/content/shared/success-stories";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Globe,
  GraduationCap,
  Plane,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

const goalIcons: Record<string, LucideIcon> = {
  "Study Abroad": GraduationCap,
  Immigration: Plane,
  "Graduate School": Globe,
  MBA: Briefcase,
  "Professional Growth": TrendingUp,
};

interface ExamsPageViewProps {
  listing: ExamsListingPage;
  exams: Exam[];
  programs: Program[];
  stories: CompactStoryContent[];
}

function GlobalExamsIllustration() {
  return (
    <svg
      viewBox="0 0 320 280"
      fill="none"
      className="mx-auto h-auto w-full max-w-sm text-primary/40"
      aria-hidden
    >
      <circle cx="160" cy="130" r="80" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <ellipse cx="160" cy="130" rx="80" ry="28" stroke="currentColor" strokeWidth="0.8" opacity="0.25" />
      <ellipse cx="160" cy="130" rx="28" ry="80" stroke="currentColor" strokeWidth="0.8" opacity="0.25" />
      <path
        d="M80 130 Q120 90 160 130 T240 130"
        stroke="url(#globeGrad)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="120" cy="110" r="4" fill="#6C63FF" opacity="0.6" />
      <circle cx="200" cy="150" r="3" fill="#2D0975" opacity="0.5" />
      <circle cx="160" cy="90" r="3" fill="#6C63FF" opacity="0.4" />
      <defs>
        <linearGradient id="globeGrad" x1="80" y1="130" x2="240" y2="130">
          <stop stopColor="#2D0975" />
          <stop offset="1" stopColor="#6C63FF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ExamsPageView({
  listing,
  exams,
  programs,
  stories,
}: ExamsPageViewProps) {
  const examBySlug = Object.fromEntries(exams.map((e) => [e.slug, e]));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-background pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.14)_0%,transparent_70%)]" />
          <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(183,217,215,0.3)_0%,transparent_70%)]" />
        </div>
        <div className="relative mx-auto max-w-[1280px] px-4 text-center sm:px-6">
          <motion.div {...fadeUpInView(0)} className="mx-auto max-w-3xl">
            <Badge variant="outline" className="text-[0.65rem] uppercase tracking-[0.2em]">
              {listing.badge}
            </Badge>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              {listing.heroTitle}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {listing.heroDescription}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href={listing.heroCta.primaryHref}
                className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
              >
                {listing.heroCta.primaryLabel}
              </Link>
              <Link
                href={listing.heroCta.secondaryHref}
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full sm:w-auto")}
              >
                {listing.heroCta.secondaryLabel}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Global Exams Matter */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div {...fadeUpInView(0)}>
              <Badge variant="outline" className="text-[0.65rem] uppercase tracking-[0.2em]">
                {listing.whyGlobalExams.badge}
              </Badge>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {listing.whyGlobalExams.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {listing.whyGlobalExams.description}
              </p>
              <div className="mt-8 space-y-6">
                {listing.whyGlobalExams.pillars.map((pillar, index) => (
                  <motion.div
                    key={pillar.title}
                    {...fadeUpInView(0.1 + index * 0.08)}
                    className="rounded-2xl border border-gray-100/80 bg-white/70 p-5 backdrop-blur-sm"
                  >
                    <h3 className="font-semibold text-foreground">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div {...fadeUpInView(0.15)} className="relative">
              <div className="rounded-3xl border border-gray-100/80 bg-white/60 p-8 shadow-sm backdrop-blur-xl sm:p-10">
                <GlobalExamsIllustration />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Explore Exams */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {listing.exploreExams.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {listing.exploreExams.description}
            </p>
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {exams.map((exam, index) => (
              <motion.div key={exam.slug} {...fadeUpInView(0.08 + index * 0.06)}>
                <ExamListingCard exam={exam} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compare Exams */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {listing.compareExams.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {listing.compareExams.description}
            </p>
          </motion.div>
          <motion.div
            {...fadeUpInView(0.12)}
            className="mt-10 overflow-hidden rounded-3xl border border-gray-100/80 bg-white shadow-sm"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/80">
                    {["Exam", "Purpose", "Accepted For", "Difficulty", "Best For"].map(
                      (col) => (
                        <th
                          key={col}
                          className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-muted"
                        >
                          {col}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {exams.map((exam) => (
                    <tr
                      key={exam.slug}
                      className="border-b border-gray-50 transition-colors last:border-0 hover:bg-primary/[0.02]"
                    >
                      <td className="px-5 py-4 font-semibold text-foreground">
                        <Link
                          href={`/exams/${exam.slug}`}
                          className="transition-colors hover:text-accent"
                        >
                          {exam.title}
                        </Link>
                      </td>
                      <td className="px-5 py-4 text-muted">{exam.compare.purpose}</td>
                      <td className="px-5 py-4 text-muted">{exam.compare.acceptedFor}</td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-primary">
                          {exam.compare.difficulty}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-muted">{exam.compare.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Goal Recommendations */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {listing.goalRecommendations.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {listing.goalRecommendations.description}
            </p>
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {listing.goalRecommendations.goals.map((goal, index) => {
              const Icon = goalIcons[goal.title] ?? Globe;
              return (
                <motion.div
                  key={goal.title}
                  {...fadeUpInView(0.08 + index * 0.06)}
                  className="group flex flex-col rounded-3xl border border-gray-100/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/15 hover:shadow-md sm:p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/5 text-primary transition-colors group-hover:bg-accent/10 group-hover:text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{goal.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {goal.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {goal.examSlugs.map((slug) => (
                      <Link
                        key={slug}
                        href={`/exams/${slug}`}
                        className="rounded-full border border-gray-100 bg-surface px-2.5 py-1 text-[10px] font-medium text-primary transition-colors hover:border-primary/20 hover:bg-accent/5"
                      >
                        {examBySlug[slug]?.shortTitle ?? slug}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Preparation Options */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {listing.preparationOptions.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {listing.preparationOptions.description}
            </p>
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {programs.map((program, index) => (
              <motion.div key={program.slug} {...fadeUpInView(0.08 + index * 0.08)}>
                <ProgramListingCard program={program} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Preview */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)} className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="text-[0.65rem] uppercase tracking-[0.2em]">
              {listing.successStories.badge}
            </Badge>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {listing.successStories.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {listing.successStories.description}
            </p>
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {stories.map((story, index) => (
              <motion.div key={story.name} {...fadeUpInView(0.1 + index * 0.08)}>
                <CompactStoryCard {...story} />
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeUpInView(0.35)} className="mt-10 text-center">
            <Link
              href={listing.successStories.ctaHref}
              className={cn(buttonVariants({ variant: "secondary" }))}
            >
              {listing.successStories.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)} className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="text-[0.65rem] uppercase tracking-[0.2em]">
              SUPPORT
            </Badge>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </motion.div>
          <motion.div {...fadeUpInView(0.12)} className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion items={listing.faq} />
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <PageCta {...listing.cta} />
    </>
  );
}
