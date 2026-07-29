"use client";

import type { DestinationLandingContent } from "@/content/destinations";
import { DestinationSectionHeader } from "@/components/destinations/landing/destination-section-header";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";

interface DestinationAdmissionSectionProps {
  content: DestinationLandingContent["admissionOverview"];
  overview: string;
}

export function DestinationAdmissionSection({
  content,
  overview,
}: DestinationAdmissionSectionProps) {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div {...fadeUpInView(0)} className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <DestinationSectionHeader
            title={content.title}
            description={content.description}
          />
          <div className="rounded-3xl border border-gray-100/80 bg-white/80 p-8 backdrop-blur-sm sm:p-10">
            <p className="text-sm leading-relaxed text-muted">{overview}</p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {content.highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.label}
                  {...fadeUpInView(0.08 + index * 0.06)}
                  className="rounded-2xl border border-gray-100/80 bg-surface/80 p-4"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                    {highlight.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {highlight.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
