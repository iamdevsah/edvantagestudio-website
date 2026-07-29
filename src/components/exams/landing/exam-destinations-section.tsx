"use client";

import {
  DestinationCard,
  destinationIllustrations,
} from "@/components/destination-card";
import { ExamSectionHeader } from "@/components/exams/landing/exam-section-header";
import type { ExamLandingContent } from "@/content/exams";
import { examMap } from "@/content/exams";
import type { Destination, DestinationSlug } from "@/content/destinations";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";

const destinationVisualConfig: Record<
  DestinationSlug,
  {
    tags: string[];
    accent: {
      gradient: string;
      glow: string;
      border: string;
      tag: string;
      illustration: string;
    };
  }
> = {
  canada: {
    tags: ["Study Abroad", "Skilled Migration", "Work Permits"],
    accent: {
      gradient: "from-red-500/[0.06] via-white to-red-400/[0.04]",
      glow: "bg-red-400/15",
      border: "hover:border-red-200/80",
      tag: "border-red-100/80 bg-red-50/60 text-red-900/70",
      illustration: "text-red-400/50",
    },
  },
  australia: {
    tags: ["Higher Education", "Permanent Residency", "Professional Growth"],
    accent: {
      gradient: "from-emerald-500/[0.07] via-white to-amber-400/[0.05]",
      glow: "bg-emerald-400/15",
      border: "hover:border-emerald-200/80",
      tag: "border-emerald-100/80 bg-emerald-50/60 text-emerald-900/70",
      illustration: "text-emerald-500/45",
    },
  },
  "united-states": {
    tags: ["Graduate Programs", "Research Careers", "Global Mobility"],
    accent: {
      gradient: "from-blue-600/[0.07] via-white to-indigo-400/[0.04]",
      glow: "bg-blue-500/15",
      border: "hover:border-blue-200/80",
      tag: "border-blue-100/80 bg-blue-50/60 text-blue-900/70",
      illustration: "text-blue-500/45",
    },
  },
  "united-kingdom": {
    tags: ["World-Class Universities", "Career Advancement", "Global Networks"],
    accent: {
      gradient: "from-indigo-700/[0.06] via-white to-red-400/[0.04]",
      glow: "bg-indigo-500/12",
      border: "hover:border-indigo-200/80",
      tag: "border-indigo-100/80 bg-indigo-50/60 text-indigo-900/70",
      illustration: "text-indigo-500/45",
    },
  },
  "new-zealand": {
    tags: ["Quality Education", "Immigration Pathways", "Lifestyle"],
    accent: {
      gradient: "from-slate-600/[0.06] via-white to-teal-400/[0.05]",
      glow: "bg-teal-400/12",
      border: "hover:border-teal-200/80",
      tag: "border-teal-100/80 bg-teal-50/60 text-teal-900/70",
      illustration: "text-teal-600/45",
    },
  },
};

interface ExamDestinationsSectionProps {
  content: NonNullable<ExamLandingContent["relatedDestinations"]>;
  destinations: Destination[];
}

export function ExamDestinationsSection({
  content,
  destinations,
}: ExamDestinationsSectionProps) {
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

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {destinations.map((destination, index) => {
            const config = destinationVisualConfig[destination.slug as DestinationSlug];
            const Illustration =
              destinationIllustrations[
                destination.country as keyof typeof destinationIllustrations
              ];
            const exams = destination.acceptedExams.map(
              (slug) => examMap[slug as keyof typeof examMap]?.shortTitle ?? slug,
            );

            return (
              <motion.div
                key={destination.slug}
                {...fadeUpInView(0.08 + index * 0.06)}
                className="h-full"
              >
                <DestinationCard
                  country={destination.country}
                  tags={config?.tags ?? destination.whyStudyHere.slice(0, 3)}
                  exams={exams}
                  href={`/destinations/${destination.slug}`}
                  accent={
                    config?.accent ?? {
                      gradient: "from-primary/[0.04] via-white to-accent/[0.03]",
                      glow: "bg-accent/10",
                      border: "hover:border-primary/20",
                      tag: "border-gray-100/80 bg-surface text-foreground/70",
                      illustration: "text-primary/40",
                    }
                  }
                  illustration={
                    Illustration ? (
                      <Illustration className={config?.accent.illustration} />
                    ) : null
                  }
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
