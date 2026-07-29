"use client";

import { ProgramSectionHeader } from "@/components/programs/landing/program-section-header";
import type { ResourcesPageContent } from "@/content/resources/data";
import { Button } from "@/components/ui/button";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import { BookOpen, FileText } from "lucide-react";

interface ResourcesPageViewProps {
  content: ResourcesPageContent;
}

export function ResourcesPageView({ content }: ResourcesPageViewProps) {
  return (
    <>
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)}>
            <ProgramSectionHeader
              badge={content.categories.badge}
              title={content.categories.title}
              description={content.categories.description}
              align="center"
              className="mx-auto"
            />
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {content.categories.items.map((item, index) => (
              <motion.article
                key={item.title}
                {...fadeUpInView(0.08 + index * 0.06)}
                className="group flex h-full flex-col rounded-3xl border border-gray-100/80 bg-white/85 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/15 hover:shadow-md sm:p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/5 text-primary transition-colors group-hover:bg-accent/10 group-hover:text-accent">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)}>
            <ProgramSectionHeader
              badge={content.featuredGuides.badge}
              title={content.featuredGuides.title}
              description={content.featuredGuides.description}
              align="center"
              className="mx-auto"
            />
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
            {content.featuredGuides.guides.map((guide, index) => (
              <motion.article
                key={guide.title}
                {...fadeUpInView(0.08 + index * 0.06)}
                className="flex gap-4 rounded-3xl border border-gray-100/80 bg-white/85 p-6 shadow-sm backdrop-blur-xl sm:p-7"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                    {guide.category}
                  </p>
                  <h3 className="mt-1 text-base font-semibold tracking-tight text-foreground sm:text-lg">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {guide.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div
            {...fadeUpInView(0)}
            className="relative mx-auto max-w-[720px] overflow-hidden rounded-[32px] border border-white/60 bg-gradient-to-br from-white via-white to-primary/[0.03] px-6 py-12 shadow-xl shadow-primary/[0.06] sm:px-10 sm:py-14"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.1)_0%,transparent_70%)]" />
            <div className="relative text-center">
              <ProgramSectionHeader
                badge={content.newsletter.badge}
                title={content.newsletter.title}
                description={content.newsletter.description}
                align="center"
                className="mx-auto"
              />
              <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  disabled
                  aria-label="Email address for newsletter"
                  className="h-12 flex-1 rounded-full border border-gray-200 bg-white/80 px-5 text-sm text-muted shadow-sm"
                />
                <Button type="button" disabled className="shrink-0">
                  Subscribe
                </Button>
              </div>
              <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-muted">
                {content.newsletter.note}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
