"use client";

import type { Destination } from "@/content/destinations";
import type { Exam } from "@/content/exams";
import type { Program } from "@/content/programs";
import type { CompactStoryContent } from "@/content/shared/success-stories";
import { DestinationAdmissionSection } from "@/components/destinations/landing/destination-admission-section";
import { DestinationExamsSection } from "@/components/destinations/landing/destination-exams-section";
import { DestinationJourneySection } from "@/components/destinations/landing/destination-journey-section";
import { DestinationLandingHero } from "@/components/destinations/landing/destination-landing-hero";
import { DestinationProgramsSection } from "@/components/destinations/landing/destination-programs-section";
import { DestinationSectionHeader } from "@/components/destinations/landing/destination-section-header";
import { DestinationUniversitiesSection } from "@/components/destinations/landing/destination-universities-section";
import { DestinationWhyStudySection } from "@/components/destinations/landing/destination-why-study-section";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageCta } from "@/components/page/page-cta";
import { CompactStoryCard } from "@/components/success-story-card";
import { buttonVariants } from "@/components/ui/button";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface DestinationLandingPageViewProps {
  destination: Destination & { landing: NonNullable<Destination["landing"]> };
  exams: Exam[];
  programs: Program[];
  stories: CompactStoryContent[];
}

export function DestinationLandingPageView({
  destination,
  exams,
  programs,
  stories,
}: DestinationLandingPageViewProps) {
  const { landing } = destination;
  const showStudentSuccess = stories.length > 0 && landing.studentSuccess;

  return (
    <>
      <DestinationLandingHero destination={destination} />

      <DestinationWhyStudySection destination={destination} />

      <DestinationAdmissionSection
        content={landing.admissionOverview}
        overview={destination.overview}
      />

      <DestinationUniversitiesSection content={landing.popularUniversities} />

      <DestinationExamsSection content={landing.acceptedExams} exams={exams} />

      <DestinationProgramsSection
        content={landing.recommendedPrograms}
        programs={programs}
      />

      <DestinationJourneySection content={landing.applicationJourney} />

      {showStudentSuccess && (
        <section className="bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
            <motion.div {...fadeUpInView(0)}>
              <DestinationSectionHeader
                badge="SUCCESS STORIES"
                title={landing.studentSuccess!.title}
                description={landing.studentSuccess!.description}
                align="center"
              />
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
                href={landing.studentSuccess!.ctaHref}
                className={cn(buttonVariants({ variant: "secondary" }))}
              >
                {landing.studentSuccess!.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)}>
            <DestinationSectionHeader
              badge="SUPPORT"
              title="Frequently Asked Questions"
              description={`Common questions about studying in ${destination.country} and examination requirements.`}
              align="center"
            />
          </motion.div>
          <motion.div {...fadeUpInView(0.12)} className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion items={destination.faq} />
          </motion.div>
        </div>
      </section>

      <PageCta {...destination.cta} />
    </>
  );
}
