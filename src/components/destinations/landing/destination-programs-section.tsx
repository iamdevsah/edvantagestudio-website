"use client";

import { ProgramListingCard } from "@/components/exams/program-listing-card";
import { DestinationSectionHeader } from "@/components/destinations/landing/destination-section-header";
import type { DestinationLandingContent } from "@/content/destinations";
import type { Program } from "@/content/programs";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";

interface DestinationProgramsSectionProps {
  content: DestinationLandingContent["recommendedPrograms"];
  programs: Program[];
}

export function DestinationProgramsSection({
  content,
  programs,
}: DestinationProgramsSectionProps) {
  if (programs.length === 0) return null;

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div {...fadeUpInView(0)}>
          <DestinationSectionHeader
            title={content.title}
            description={content.description}
            align="center"
            className="mx-auto"
          />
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
  );
}
