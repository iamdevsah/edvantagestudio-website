"use client";

import type { Destination } from "@/content/destinations";
import { DestinationSectionHeader } from "@/components/destinations/landing/destination-section-header";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface DestinationWhyStudySectionProps {
  destination: Destination & { landing: NonNullable<Destination["landing"]> };
}

export function DestinationWhyStudySection({ destination }: DestinationWhyStudySectionProps) {
  const { landing } = destination;

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <motion.div {...fadeUpInView(0)}>
            <DestinationSectionHeader
              title={landing.whyStudyHere.title}
              description={landing.whyStudyHere.description}
            />
          </motion.div>

          <ul className="space-y-4">
            {destination.whyStudyHere.map((item, index) => (
              <motion.li
                key={item}
                {...fadeUpInView(0.08 + index * 0.06)}
                className="flex items-start gap-4 rounded-2xl border border-gray-100/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-primary/15 hover:shadow-md"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <p className="pt-1.5 text-sm leading-relaxed text-foreground">{item}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
