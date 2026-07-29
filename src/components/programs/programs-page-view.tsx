"use client";

import { ProgramListingCard } from "@/components/exams/program-listing-card";
import { ProgramSectionHeader } from "@/components/programs/landing/program-section-header";
import { ProgramWhyChooseSection } from "@/components/programs/landing/program-why-choose-section";
import type { ProgramsListingPage } from "@/content/programs/listing";
import type { Program } from "@/content/programs";
import { buttonVariants } from "@/components/ui/button";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface ProgramsPageViewProps {
  listing: ProgramsListingPage;
  programs: Program[];
}

export function ProgramsPageView({ listing, programs }: ProgramsPageViewProps) {
  const programBySlug = Object.fromEntries(programs.map((p) => [p.slug, p]));

  return (
    <>
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)}>
            <ProgramSectionHeader
              badge={listing.learningOptions.badge}
              title={listing.learningOptions.title}
              description={listing.learningOptions.description}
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

      <ProgramWhyChooseSection content={listing.whyChoose} />

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)}>
            <ProgramSectionHeader
              badge={listing.whichProgram.badge}
              title={listing.whichProgram.title}
              description={listing.whichProgram.description}
              align="center"
              className="mx-auto"
            />
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
            {listing.whichProgram.recommendations.map((rec, index) => {
              const program = programBySlug[rec.programSlug];
              return (
                <motion.article
                  key={rec.programSlug}
                  {...fadeUpInView(0.08 + index * 0.08)}
                  className="flex h-full flex-col rounded-3xl border border-gray-100/80 bg-white/85 p-6 shadow-sm backdrop-blur-xl sm:p-7"
                >
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {rec.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {rec.description}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {rec.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-sm leading-relaxed text-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  {program && (
                    <Link
                      href={`/programs/${program.slug}`}
                      className={cn(
                        buttonVariants({ variant: "secondary" }),
                        "mt-auto pt-8",
                      )}
                    >
                      Explore {program.title}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
