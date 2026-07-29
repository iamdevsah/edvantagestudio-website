"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  DestinationCard,
  destinationIllustrations,
} from "@/components/destination-card";
import { buttonVariants } from "@/components/ui/button";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";

const destinations = [
  {
    country: "Canada",
    slug: "canada",
    tags: ["Study Abroad", "Skilled Migration", "Work Permits"],
    exams: ["IELTS", "CELPIP", "PTE"],
    accent: {
      gradient: "from-red-500/[0.06] via-white to-red-400/[0.04]",
      glow: "bg-red-400/15",
      border: "hover:border-red-200/80",
      tag: "border-red-100/80 bg-red-50/60 text-red-900/70",
      illustration: "text-red-400/50",
    },
  },
  {
    country: "Australia",
    slug: "australia",
    tags: ["Higher Education", "Permanent Residency", "Professional Growth"],
    exams: ["IELTS", "PTE", "NAATI CCL"],
    accent: {
      gradient: "from-emerald-500/[0.07] via-white to-amber-400/[0.05]",
      glow: "bg-emerald-400/15",
      border: "hover:border-emerald-200/80",
      tag: "border-emerald-100/80 bg-emerald-50/60 text-emerald-900/70",
      illustration: "text-emerald-500/45",
    },
  },
  {
    country: "United States",
    slug: "united-states",
    tags: ["Graduate Programs", "Research Careers", "Global Mobility"],
    exams: ["TOEFL", "GRE", "GMAT"],
    accent: {
      gradient: "from-blue-600/[0.07] via-white to-indigo-400/[0.04]",
      glow: "bg-blue-500/15",
      border: "hover:border-blue-200/80",
      tag: "border-blue-100/80 bg-blue-50/60 text-blue-900/70",
      illustration: "text-blue-500/45",
    },
  },
  {
    country: "United Kingdom",
    slug: "united-kingdom",
    tags: ["World-Class Universities", "Career Advancement", "Global Networks"],
    exams: ["IELTS", "PTE", "LanguageCert"],
    accent: {
      gradient: "from-indigo-700/[0.06] via-white to-red-400/[0.04]",
      glow: "bg-indigo-500/12",
      border: "hover:border-indigo-200/80",
      tag: "border-indigo-100/80 bg-indigo-50/60 text-indigo-900/70",
      illustration: "text-indigo-500/45",
    },
  },
  {
    country: "New Zealand",
    slug: "new-zealand",
    tags: ["Quality Education", "Immigration Pathways", "Lifestyle"],
    exams: ["IELTS", "PTE", "TOEFL"],
    accent: {
      gradient: "from-slate-600/[0.06] via-white to-teal-400/[0.05]",
      glow: "bg-teal-400/12",
      border: "hover:border-teal-200/80",
      tag: "border-teal-100/80 bg-teal-50/60 text-teal-900/70",
      illustration: "text-teal-600/45",
    },
  },
];

export function DestinationSection() {
  return (
    <section id="destinations" className="bg-background pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div
          {...fadeUpInView(0)}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted">
            Your Destination Starts Here
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Your Future Starts With the Right Destination.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Whether you&apos;re planning to study abroad, build an international
            career, or pursue immigration opportunities, Edvantage helps you
            prepare for the examinations required by leading destinations
            worldwide.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-5 xl:grid-cols-5">
          {destinations.map((destination, index) => {
            const Illustration =
              destinationIllustrations[
                destination.country as keyof typeof destinationIllustrations
              ];

            return (
              <motion.div
                key={destination.country}
                {...fadeUpInView(0.08 + index * 0.07)}
                className="h-full"
              >
                <DestinationCard
                  {...destination}
                  href={`/destinations/${destination.slug}`}
                  illustration={
                    <Illustration className={destination.accent.illustration} />
                  }
                />
              </motion.div>
            );
          })}
        </div>

        <motion.div
          {...fadeUpInView(0.5)}
          className="mt-12 flex flex-col items-center gap-4 text-center sm:mt-14"
        >
          <p className="max-w-md text-sm text-muted sm:text-base">
            Not sure which examination fits your destination?
          </p>
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
          >
            Talk to an Advisor
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
