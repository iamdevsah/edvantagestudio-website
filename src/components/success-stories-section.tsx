"use client";

import {
  CompactStoryCard,
  FeaturedStoryCard,
} from "@/components/success-story-card";
import { Badge } from "@/components/ui/badge";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";

const featuredStory = {
  name: "Sarah K.",
  country: "India",
  exam: "IELTS Academic",
  result: "Band 8.0",
  story:
    "Before joining Edvantage, I struggled to stay consistent with my preparation. The personalized study plan, realistic mock exams, and continuous instructor support helped me achieve the score required for my master's application.",
  tags: ["IELTS", "Canada", "Master's Admission"],
};

const compactStories = [
  {
    name: "Ahmed R.",
    country: "Egypt",
    exam: "GRE",
    result: "326",
    quote: "Excellent structured preparation.",
  },
  {
    name: "Emily L.",
    country: "Australia",
    exam: "PTE",
    result: "79",
    quote: "The mock exams made all the difference.",
  },
  {
    name: "Lucas M.",
    country: "Brazil",
    exam: "TOEFL",
    result: "108",
    quote: "I felt fully prepared on exam day.",
  },
];

/** Placeholder stats — update values before launch */
export const successStats = [
  { value: "500+", label: "Students Supported" },
  { value: "30+", label: "Countries" },
  { value: "2,000+", label: "Practice Tests" },
  { value: "10,000+", label: "Learning Hours" },
] as const;

export function SuccessStoriesSection() {
  return (
    <section id="success-stories" className="relative overflow-hidden bg-background py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 top-1/4 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.06)_0%,transparent_70%)]" />
        <div className="absolute -left-32 bottom-1/4 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(183,217,215,0.2)_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div
          {...fadeUpInView(0)}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge variant="outline" className="text-[0.65rem] uppercase tracking-[0.2em]">
            SUCCESS STORIES
          </Badge>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Real Learners. Real Results.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Every learner has a unique journey. Explore how students achieved
            their target scores through structured preparation, expert guidance,
            and consistent practice with Edvantage.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] lg:gap-6">
          <motion.div {...fadeUpInView(0.1)}>
            <FeaturedStoryCard {...featuredStory} />
          </motion.div>

          <div className="flex flex-col gap-4 sm:gap-5">
            {compactStories.map((story, index) => (
              <motion.div
                key={story.name}
                {...fadeUpInView(0.15 + index * 0.08)}
                className="flex-1"
              >
                <CompactStoryCard {...story} />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          {...fadeUpInView(0.35)}
          className="relative mt-12 overflow-hidden rounded-3xl border border-gray-100/80 bg-white/80 p-6 shadow-sm shadow-primary/[0.04] backdrop-blur-xl sm:mt-14 sm:p-8"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/[0.02] via-transparent to-accent/[0.03]" />

          <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
            {successStats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
