"use client";

import { buttonVariants } from "@/components/ui/button";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export interface PageCtaProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function PageCta({
  title = "Your Next Achievement Starts Today.",
  description = "Whether you're preparing for university admissions, language proficiency, professional certification, or global opportunities, Edvantage is here to help you prepare with confidence.",
  primaryLabel = "Explore Programs",
  primaryHref = "/programs",
  secondaryLabel = "Talk to an Advisor",
  secondaryHref = "/contact",
}: PageCtaProps) {
  return (
    <section className="relative overflow-hidden bg-background px-4 py-16 sm:px-6 sm:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.07)_0%,transparent_65%)]" />
      </div>

      <motion.div
        {...fadeUpInView(0)}
        className="relative mx-auto max-w-[1200px]"
      >
        <div className="relative overflow-hidden rounded-[32px] border border-white/60 bg-gradient-to-br from-white via-white to-primary/[0.03] px-6 py-12 shadow-xl shadow-primary/[0.06] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.1)_0%,transparent_70%)]" />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {description}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href={primaryHref}
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "w-full transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto",
                )}
              >
                {primaryLabel}
              </Link>
              <Link
                href={secondaryHref}
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "w-full transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto",
                )}
              >
                {secondaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
