"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  BookOpenCheck,
  Clock,
  Target,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { HeroVisual } from "@/components/hero-visual";
import { easeOut } from "@/lib/motion";
import { cn } from "@/lib/utils";

const trustIndicators = [
  { icon: Target, label: "Personalized Learning" },
  { icon: Users, label: "Expert Guidance" },
  { icon: BookOpenCheck, label: "Mock Exams" },
  { icon: Clock, label: "Flexible Online Classes" },
];

const entrance = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: easeOut },
});

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.12)_0%,transparent_70%)]" />
        <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(183,217,215,0.35)_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-[1200px] flex-col items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:gap-16 lg:py-20">
        <div className="flex w-full flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div {...entrance(0.1)}>
            <Badge
              variant="outline"
              className="text-[0.65rem] uppercase tracking-[0.2em]"
            >
              Trusted Online Test Preparation for Global Examinations
            </Badge>
          </motion.div>

          <motion.h1
            {...entrance(0.2)}
            className="mt-6 max-w-xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          >
            Prepare Today.{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Achieve Tomorrow.
            </span>
          </motion.h1>

          <motion.p
            {...entrance(0.3)}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Expert-led online preparation and educational support for
            internationally recognized exams including IELTS, TOEFL, GRE, GMAT,
            PTE, NAATI CCL, and more.
          </motion.p>

          <motion.div
            {...entrance(0.4)}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center lg:justify-start"
          >
            <Link
              href="/programs"
              className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
            >
              Explore Programs
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "w-full sm:w-auto",
              )}
            >
              Talk to an Advisor
            </Link>
          </motion.div>

          <motion.div
            {...entrance(0.5)}
            className="mt-10 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2 lg:max-w-none"
          >
            {trustIndicators.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-gray-100/80 bg-white/50 px-4 py-3 text-left backdrop-blur-sm"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: easeOut }}
          className="w-full flex-1 lg:max-w-[520px]"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
