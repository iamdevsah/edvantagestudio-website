"use client";

import type { DestinationLandingContent } from "@/content/destinations";
import { DestinationSectionHeader } from "@/components/destinations/landing/destination-section-header";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

interface DestinationUniversitiesSectionProps {
  content: DestinationLandingContent["popularUniversities"];
}

export function DestinationUniversitiesSection({
  content,
}: DestinationUniversitiesSectionProps) {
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

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {content.universities.map((university, index) => (
            <motion.article
              key={university.name}
              {...fadeUpInView(0.08 + index * 0.06)}
              className="group relative overflow-hidden rounded-3xl border border-gray-100/80 bg-white/85 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/15 hover:shadow-md sm:p-7"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/90 to-transparent" />
              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-100/80 bg-gradient-to-br from-white to-gray-50/80 shadow-sm transition-colors group-hover:border-primary/15 group-hover:from-primary/5 group-hover:to-accent/5">
                  <GraduationCap className="h-5 w-5 text-primary transition-colors group-hover:text-accent" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                  {university.name}
                </h3>
                {university.location && (
                  <p className="mt-1 text-xs font-medium text-muted">{university.location}</p>
                )}
                {university.description && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {university.description}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
