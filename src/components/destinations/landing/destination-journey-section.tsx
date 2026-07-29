"use client";

import { DestinationSectionHeader } from "@/components/destinations/landing/destination-section-header";
import { TimelineStep } from "@/components/timeline-step";
import type { DestinationLandingContent } from "@/content/destinations";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  Plane,
  Send,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const stepIcons: LucideIcon[] = [
  Compass,
  FileText,
  Send,
  GraduationCap,
  ClipboardCheck,
  Plane,
];

interface DestinationJourneySectionProps {
  content: DestinationLandingContent["applicationJourney"];
}

export function DestinationJourneySection({ content }: DestinationJourneySectionProps) {
  return (
    <section className="relative overflow-hidden bg-path py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-px w-full max-w-4xl -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div {...fadeUpInView(0)}>
          <DestinationSectionHeader
            badge="JOURNEY"
            title={content.title}
            description={content.description}
            align="center"
            className="mx-auto"
          />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {content.steps.map((step, index) => (
            <motion.div key={step.step} {...fadeUpInView(0.08 + index * 0.06)}>
              <TimelineStep
                step={step.step}
                title={step.title}
                description={step.description}
                icon={stepIcons[index] ?? Compass}
                variant="compact"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
