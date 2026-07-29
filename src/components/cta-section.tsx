"use client";

import { buttonVariants } from "@/components/ui/button";
import { easeOut, fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const trustChips = [
  "Expert Guidance",
  "Flexible Online Learning",
  "Global Exam Preparation",
];

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-background px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.08)_0%,transparent_65%)]" />
      </div>

      <motion.div
        {...fadeUpInView(0)}
        className="relative mx-auto max-w-[1200px]"
      >
        <div className="relative overflow-hidden rounded-[32px] border border-white/60 bg-gradient-to-br from-white via-white to-primary/[0.03] px-6 py-14 shadow-xl shadow-primary/[0.06] sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.12)_0%,transparent_70%)]" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(183,217,215,0.15)_0%,transparent_70%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />

          <div className="relative mx-auto max-w-2xl text-center">
            <motion.h2
              {...fadeUpInView(0.08)}
              className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
            >
              Your Next Achievement Starts Today.
            </motion.h2>

            <motion.p
              {...fadeUpInView(0.14)}
              className="mt-5 text-sm leading-relaxed text-muted sm:text-base lg:text-lg"
            >
              Whether you&apos;re preparing for university admissions, language
              proficiency, professional certification, or global opportunities,
              Edvantage is here to help you prepare with confidence.
            </motion.p>

            <motion.div
              {...fadeUpInView(0.2)}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            >
              <Link
                href="/programs"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto",
                )}
              >
                Explore Programs
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "w-full transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto",
                )}
              >
                Talk to an Advisor
              </Link>
            </motion.div>

            <motion.div
              {...fadeUpInView(0.28)}
              className="mt-10 flex flex-col items-center gap-3 sm:mt-12 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4"
            >
              {trustChips.map((chip, index) => (
                <motion.span
                  key={chip}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.35 + index * 0.08,
                    ease: easeOut,
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border border-gray-100/80 bg-white/70 px-4 py-2 text-sm font-medium text-foreground/90 shadow-sm backdrop-blur-sm",
                  )}
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10">
                    <Check className="h-3 w-3 text-accent" strokeWidth={2.5} />
                  </span>
                  {chip}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
