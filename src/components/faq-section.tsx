"use client";

import { FaqAccordion } from "@/components/faq-accordion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const faqItems = [
  {
    question: "Which examinations do you prepare students for?",
    answer:
      "We currently prepare students for IELTS, TOEFL, GRE, GMAT, PTE, NAATI CCL, and additional internationally recognized examinations.",
  },
  {
    question: "Are all classes conducted online?",
    answer:
      "Yes. Our programs are delivered online, allowing learners worldwide to study from anywhere.",
  },
  {
    question: "How do I choose the right examination?",
    answer:
      "Our advisors help you identify the examination based on your academic, career, or immigration goals.",
  },
  {
    question: "Do you offer personalized coaching?",
    answer:
      "Yes. Depending on the program, students can choose live classes, self-paced learning, or one-on-one coaching.",
  },
  {
    question: "Can beginners enroll?",
    answer:
      "Absolutely. We support learners at different proficiency levels.",
  },
  {
    question: "How do I get started?",
    answer:
      "Explore our programs or contact our team to receive personalized guidance.",
  },
];

export function FaqSection() {
  return (
    <section id="resources" className="relative overflow-hidden bg-surface py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/3 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(183,217,215,0.22)_0%,transparent_70%)]" />
        <div className="absolute -right-32 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.05)_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] lg:gap-14 xl:gap-16">
          <motion.div
            {...fadeUpInView(0)}
            className="lg:max-w-sm lg:pt-2"
          >
            <Badge variant="outline" className="text-[0.65rem] uppercase tracking-[0.2em]">
              SUPPORT
            </Badge>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Questions? We&apos;ve Got Answers.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Learn more about our programs, preparation process, and how
              Edvantage helps learners achieve success in globally recognized
              examinations.
            </p>
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "secondary" }), "mt-8")}
            >
              Talk to an Advisor
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div {...fadeUpInView(0.12)}>
            <FaqAccordion items={faqItems} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
